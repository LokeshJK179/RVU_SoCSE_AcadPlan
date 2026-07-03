import { generateTimeSlots } from "./timetableUtils";
import { isDisplaySlotBlocked } from "./timetableBlockedSlots";
import * as sectionAlloc from "../services/sectionAllocation";

function getClassSlotTimes(config) {
  return generateTimeSlots(config).filter((s) => !s.isLunch && !s.isBreak);
}

function countWeeklyTeachableCells(config) {
  const classSlots = getClassSlotTimes(config);
  const days = config.days || [];
  let blocked = 0;
  for (const day of days) {
    for (const slot of classSlots) {
      if (isDisplaySlotBlocked(day, slot, config)) blocked += 1;
    }
  }
  return {
    classSlotsPerDay: classSlots.length,
    days: days.length,
    totalCells: classSlots.length * days.length,
    blockedCells: blocked,
    availableCells: classSlots.length * days.length - blocked,
  };
}

function sectionStatsForSlots(sectionKey, slots, config) {
  const [course, semester, section] = sectionKey.split("_");
  const classSlots = getClassSlotTimes(config);
  const days = config.days || [];
  const scheduledKeys = new Set(
    slots.map((s) => `${s.day}|${s.time}`)
  );

  let scheduledCells = 0;
  let blockedCells = 0;
  let freeCells = 0;

  for (const day of days) {
    for (const slot of classSlots) {
      const key = `${day}|${slot.time}`;
      if (isDisplaySlotBlocked(day, slot, config)) {
        blockedCells += 1;
        continue;
      }
      if (scheduledKeys.has(key)) scheduledCells += 1;
      else freeCells += 1;
    }
  }

  const subjects = [...new Set(slots.map((s) => s.subject))];
  const faculty = [...new Set(slots.map((s) => s.facultyName))];

  return {
    course,
    semester: Number(semester),
    section,
    scheduledCells,
    blockedCells,
    freeCells,
    totalTeachable: scheduledCells + freeCells,
    utilizationPct:
      scheduledCells + freeCells > 0
        ? Math.round((scheduledCells / (scheduledCells + freeCells)) * 100)
        : 0,
    classCount: slots.length,
    subjects,
    faculty,
  };
}

/**
 * Build human-readable report after timetable generation.
 */
export function buildTimetableGenerationReport({
  slots = [],
  filters = {},
  config = {},
  semesterDetails = {},
  approvedCourseCount = 0,
}) {
  const generatedAt = new Date().toISOString();
  const grid = countWeeklyTeachableCells(config);

  const scopes = [];
  const courseSemSet = new Set(slots.map((s) => `${s.course}|${s.semester}`));

  if (filters.course !== "all" && filters.semester !== "all") {
    scopes.push({
      course: filters.course,
      semester: parseInt(filters.semester, 10),
    });
  } else {
    for (const key of courseSemSet) {
      const [course, semester] = key.split("|");
      scopes.push({ course, semester: parseInt(semester, 10) });
    }
  }

  if (scopes.length === 0) {
    scopes.push({ course: "BTech", semester: 4 });
  }

  const directorByScope = scopes.map(({ course, semester }) => {
    const names =
      sectionAlloc.getDirectorConfiguredSectionNames(semesterDetails, course, semester) ||
      sectionAlloc.getSectionNames(semesterDetails, course, semester);
    const cfg = sectionAlloc.getSemesterConfig(semesterDetails, course, semester);
    return {
      course,
      semester,
      sections: names,
      numberOfSections: cfg.numberOfSections || names.length,
      mappingStatus: cfg.sectionMappingStatus || "unknown",
      subjectListStatus: cfg.subjectListStatus || "unknown",
    };
  });

  const generatedSectionsByScope = scopes.map(({ course, semester }) => {
    const inSlots = [
      ...new Set(
        slots
          .filter((s) => s.course === course && Number(s.semester) === semester)
          .map((s) => String(s.section))
      ),
    ].sort();
    return { course, semester, sections: inSlots };
  });

  const sectionDetails = [];
  const groups = {};
  for (const slot of slots) {
    const key = `${slot.course}_${slot.semester}_${slot.section}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(slot);
  }
  for (const [key, groupSlots] of Object.entries(groups)) {
    sectionDetails.push(sectionStatsForSlots(key, groupSlots, config));
  }
  sectionDetails.sort((a, b) =>
    `${a.course}_${a.semester}_${a.section}`.localeCompare(`${b.course}_${b.semester}_${b.section}`)
  );

  const mismatches = directorByScope.map((dir) => {
    const gen = generatedSectionsByScope.find(
      (g) => g.course === dir.course && g.semester === dir.semester
    );
    const generated = gen?.sections || [];
    const missing = dir.sections.filter((s) => !generated.includes(s));
    const extra = generated.filter((s) => !dir.sections.includes(s));
    return {
      ...dir,
      generated,
      missing,
      extra,
      aligned: missing.length === 0 && extra.length === 0,
    };
  });

  const freeSlotReasons = [
    "The weekly grid has more teaching periods than are needed to place all assigned subject hours (block scheduling leaves intentional gaps).",
    "Minor/elective blocked windows reserve periods and appear empty in the grid.",
    "Short breaks and lunch are not used for regular classes.",
    "If a section is missing entirely, generate again with Course + Semester selected and Section = All, after Director saves section names in Semester Details.",
  ];

  const summaryLines = [];
  summaryLines.push(
    `Generated ${slots.length} class sessions across ${sectionDetails.length} section timetable(s).`
  );
  summaryLines.push(
    `Director configured ${directorByScope.map((d) => `${d.course} Sem ${d.semester}: ${d.sections.join(", ")}`).join(" · ")}`
  );
  const anyMissing = mismatches.some((m) => m.missing.length > 0);
  if (anyMissing) {
    summaryLines.push(
      `Warning: ${mismatches.flatMap((m) => m.missing).length} director section(s) have no timetable — run full regeneration (All / All / All).`
    );
  } else {
    summaryLines.push("All director-configured sections are present in this timetable.");
  }

  return {
    generatedAt,
    filters,
    approvedCourseCount,
    grid,
    directorByScope,
    generatedSectionsByScope,
    mismatches,
    sectionDetails,
    freeSlotReasons,
    summaryLines,
  };
}
