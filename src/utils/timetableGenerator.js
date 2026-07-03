// src/utils/timetableGenerator.js
import { uiError } from "./uiNotify";
import { isSlotBlocked, shouldInsertShortBreak } from "./timetableBlockedSlots";
import * as sectionAlloc from "../services/sectionAllocation";

function generateDailySlots(config) {
  const { startTime, endTime, classDuration, breakDuration, lunchBreak } = config;
  const slots = [];
  let current = new Date(`1970-01-01T${startTime}:00`);
  const end = new Date(`1970-01-01T${endTime}:00`);
  const lunchStart = new Date(`1970-01-01T${lunchBreak.start}:00`);
  const lunchEnd = new Date(lunchStart.getTime() + lunchBreak.duration * 60000);
  let periodNum = 1;
  let classesSinceBreak = 0;
  let afterLunch = false;

  while (current < end) {
    const slotEnd = new Date(current.getTime() + classDuration * 60000);
    const overlapsLunch = !afterLunch && slotEnd > lunchStart && current < lunchEnd;
    if (overlapsLunch) {
      current = lunchEnd;
      afterLunch = true;
      classesSinceBreak = 0;
      continue;
    }

    if (slotEnd > end) break;

    slots.push({
      time: current.toTimeString().substring(0, 5),
      endTime: slotEnd.toTimeString().substring(0, 5),
      period: `P${periodNum++}`,
      index: slots.length,
    });

    current = slotEnd;
    classesSinceBreak += 1;
    if (classesSinceBreak === 2 && shouldInsertShortBreak(current, config, { lunchAdded: afterLunch })) {
      current = new Date(current.getTime() + breakDuration * 60000);
      classesSinceBreak = 0;
    } else if (classesSinceBreak === 2) {
      classesSinceBreak = 0;
    }
  }

  return slots;
}

function splitLabPeriodsIntoBlocks(periods) {
  if (periods === 0) return [];
  if (periods < 2) return null;

  const blocks = [];
  let remaining = periods;

  while (remaining > 0) {
    if (remaining === 2 || remaining === 3) {
      blocks.push(remaining);
      break;
    }
    if (remaining === 4) {
      blocks.push(2, 2);
      break;
    }
    if (remaining >= 5) {
      blocks.push(2);
      remaining -= 2;
      continue;
    }
    return null;
  }

  return blocks;
}

/** Prefer one period per theory class; CSP escalates to 2h blocks only if scheduling fails. */
function splitTheoryPeriodsIntoBlocks(periods) {
  if (periods <= 0) return [];
  return Array.from({ length: periods }, () => 1);
}

function cloneBlocks(blocks) {
  return blocks.map((b) => ({ ...b }));
}

function mergeOneTheoryPair(blocks) {
  const list = [...blocks];
  for (let i = 0; i < list.length; i += 1) {
    const a = list[i];
    if (a.type !== "theory" || a.length !== 1) continue;
    for (let j = i + 1; j < list.length; j += 1) {
      const b = list[j];
      if (b.type !== "theory" || b.length !== 1) continue;
      if (a.subjectId !== b.subjectId || a.facultyId !== b.facultyId) continue;
      const merged = {
        ...a,
        id: `${a.id}__pair__${b.id}`,
        length: 2,
      };
      const next = [];
      const first = Math.min(i, j);
      for (let k = 0; k < list.length; k += 1) {
        if (k === i || k === j) {
          if (k === first) next.push(merged);
          continue;
        }
        next.push(list[k]);
      }
      return next;
    }
  }
  return null;
}

function scheduleSectionWithTheoryEscalation(
  sectionKey,
  initialBlocks,
  orderedSlots,
  dailySlotCount,
  rooms,
  facultyOccupancy,
  roomOccupancy,
  config,
  timeoutMs
) {
  let blocks = cloneBlocks(initialBlocks);
  const maxMerges = 80;
  for (let attempt = 0; attempt <= maxMerges; attempt += 1) {
    const assignment = scheduleSectionCsp(
      sectionKey,
      blocks,
      orderedSlots,
      dailySlotCount,
      rooms,
      facultyOccupancy,
      roomOccupancy,
      config,
      timeoutMs
    );
    if (assignment) return assignment;
    const merged = mergeOneTheoryPair(blocks);
    if (!merged) return null;
    blocks = merged;
  }
  return null;
}

function buildSectionBlocks(sectionKey, approvedCourses, facultyList) {
  const [courseName, semesterRaw, section] = sectionKey.split("_");
  const semester = parseInt(semesterRaw, 10);
  const blocks = [];
  const invalidLabs = [];
  const scheduledSubjects = new Set();

  const rowsForSection = approvedCourses.filter((course) => {
    if (course.course !== courseName || course.semester !== semester) return false;
    const secs = course.sections || ["A", "B", "C"];
    return secs.includes(section);
  });

  const semCfg = window.AppState?.semesterDetails?.[courseName]?.[semester];

  for (const course of rowsForSection) {
    if (scheduledSubjects.has(course.subjectId)) continue;

    if (semCfg?.sectionMappingStatus === "approved" && semCfg?.sectionSubjects) {
      const allowed = semCfg.sectionSubjects[section] || [];
      if (allowed.length > 0 && !allowed.includes(course.subjectId)) continue;
    }

    const subject = window.AppState?.subjects?.find((s) => s.id === course.subjectId);
    const faculty = facultyList.find((f) => f.id === course.facultyId);
    if (!subject || !faculty) continue;

    const coRows = rowsForSection.filter((c) => c.subjectId === course.subjectId);
    const coFacultyNames = coRows
      .map((c) => facultyList.find((f) => f.id === c.facultyId)?.name)
      .filter(Boolean);

    const theoryPeriods = Number(course.theoryClassesPerWeek ?? subject.theoryClassesPerWeek ?? 0);
    const labPeriods = Number(course.labPeriodsPerWeek ?? subject.labPeriodsPerWeek ?? 0);
    const subjectCode = subject.code || "";

    const theoryBlocks = splitTheoryPeriodsIntoBlocks(theoryPeriods);
    const labBlocks = splitLabPeriodsIntoBlocks(labPeriods);
    if (labBlocks === null) {
      invalidLabs.push({
        subjectName: subject.name,
        subjectCode,
        facultyName: faculty.name,
        labPeriods,
      });
      continue;
    }

    scheduledSubjects.add(course.subjectId);

    theoryBlocks.forEach((length, idx) => {
      blocks.push({
        id: `${course.subjectId}_${section}_theory_block_${idx}`,
        type: "theory",
        length,
        subjectId: subject.id,
        subjectName: subject.name,
        subjectCode,
        facultyId: faculty.id,
        facultyName: faculty.name,
        coFacultyNames,
        facultyAvatar: faculty.avatar || "",
        color: faculty.color,
        course: courseName,
        semester,
        section,
      });
    });

    labBlocks.forEach((length, idx) => {
      blocks.push({
        id: `${course.subjectId}_${section}_lab_block_${idx}`,
        type: "lab",
        length,
        subjectId: subject.id,
        subjectName: `${subject.name} Lab`,
        subjectCode,
        facultyId: faculty.id,
        facultyName: faculty.name,
        coFacultyNames,
        facultyAvatar: faculty.avatar || "",
        color: faculty.color,
        course: courseName,
        semester,
        section,
      });
    });
  }

  return { blocks, invalidLabs };
}

function createOrderedSlots(days, dailySlots) {
  const ordered = [];
  for (const day of days) {
    for (let slotIndex = 0; slotIndex < dailySlots.length; slotIndex += 1) {
      ordered.push({ day, slotIndex, slot: dailySlots[slotIndex] });
    }
  }
  return ordered;
}

/**
 * One timetable row per locked (faculty, subject, section) so each section has a single owner.
 */
export function buildTimetableCourseRowsFromAllocations(courseDetails, allocations) {
  const approved = (courseDetails || []).filter((c) => c.deanStatus === "approved");
  const locked = (allocations || []).filter((a) => a.status === "locked" && a.section);
  const rows = [];
  const seenFacultySlot = new Set();
  const slotOwners = new Map();

  for (const alloc of locked) {
    const slotKey = `${alloc.subjectId}|${alloc.section}`;
    if (!slotOwners.has(slotKey)) slotOwners.set(slotKey, []);
    const list = slotOwners.get(slotKey);
    if (!list.some((a) => a.facultyId === alloc.facultyId)) list.push(alloc);
  }

  for (const allocs of slotOwners.values()) {
    for (const alloc of allocs) {
      const key = `${alloc.facultyId}|${alloc.subjectId}|${alloc.section}`;
      if (seenFacultySlot.has(key)) continue;
      seenFacultySlot.add(key);

      const base = approved.find(
        (c) => c.facultyId === alloc.facultyId && c.subjectId === alloc.subjectId
      );
      if (!base) continue;
      rows.push({ ...base, sections: [alloc.section] });
    }
  }

  if (rows.length > 0) return rows;

  const ownerBySlot = new Map();
  for (const course of approved) {
    for (const sec of course.sections || ["A"]) {
      const slotKey = `${course.course}|${course.semester}|${sec}|${course.subjectId}`;
      if (!ownerBySlot.has(slotKey)) {
        ownerBySlot.set(slotKey, { ...course, sections: [sec] });
      }
    }
  }
  return [...ownerBySlot.values()];
}

function buildSectionCourseOwners(sectionKey, approvedCourses, facultyList) {
  const [courseName, semesterRaw, section] = sectionKey.split("_");
  const semester = parseInt(semesterRaw, 10);
  const ownerMap = new Map();
  const duplicates = [];
  const allocations = window.AppState?.subjectAllocations || [];
  const lockedForSection = allocations.filter(
    (a) => a.status === "locked" && a.section === section
  );

  if (lockedForSection.length > 0) {
    for (const alloc of lockedForSection) {
      const course = approvedCourses.find(
        (c) =>
          c.facultyId === alloc.facultyId &&
          c.subjectId === alloc.subjectId &&
          c.course === courseName &&
          c.semester === semester
      );
      if (!course) continue;

      const subject = window.AppState?.subjects?.find((s) => s.id === alloc.subjectId);
      const faculty = facultyList.find((f) => f.id === alloc.facultyId);
      if (!subject || !faculty) continue;

      const key = `${subject.id}`;
      if (!ownerMap.has(key)) {
        ownerMap.set(key, {
          subjectId: subject.id,
          subjectCode: subject.code || subject.name,
          subjectName: subject.name,
          facultyIds: new Set([faculty.id]),
          facultyNames: new Set([faculty.name]),
        });
        continue;
      }

      const owner = ownerMap.get(key);
      owner.facultyIds.add(faculty.id);
      owner.facultyNames.add(faculty.name);
    }
  } else {
    for (const course of approvedCourses) {
      if (course.course !== courseName || course.semester !== semester) continue;
      const sections = course.sections || ["A", "B", "C"];
      if (!sections.includes(section)) continue;

      const subject = window.AppState?.subjects?.find((s) => s.id === course.subjectId);
      const faculty = facultyList.find((f) => f.id === course.facultyId);
      if (!subject || !faculty) continue;

      const key = `${subject.id}`;
      if (!ownerMap.has(key)) {
        ownerMap.set(key, {
          subjectId: subject.id,
          subjectCode: subject.code || subject.name,
          subjectName: subject.name,
          facultyIds: new Set([faculty.id]),
          facultyNames: new Set([faculty.name]),
        });
        continue;
      }

      const owner = ownerMap.get(key);
      owner.facultyIds.add(faculty.id);
      owner.facultyNames.add(faculty.name);
    }
  }

  ownerMap.forEach((owner) => {
    if (owner.facultyIds.size > 2) {
      duplicates.push({
        subjectCode: owner.subjectCode,
        subjectName: owner.subjectName,
        facultyNames: Array.from(owner.facultyNames),
      });
    }
  });

  return duplicates;
}

function scheduleSectionCsp(sectionKey, blocks, orderedSlots, dailySlotCount, rooms, facultyOccupancy, roomOccupancy, config, timeoutMs = 15000) {
  const startTime = Date.now();
  const totalSlots = orderedSlots.length;
  const sectionAssignments = Array(totalSlots).fill(null);
  const unplaced = new Set(blocks.map((b) => b.id));
  const blockById = new Map(blocks.map((b) => [b.id, b]));
  const theoryRooms = rooms.filter((r) => r.type === "Theory");
  const labRooms = rooms.filter((r) => r.type === "Lab");

  const remainingPeriods = () => Array.from(unplaced).reduce((sum, id) => sum + (blockById.get(id)?.length || 0), 0);

  function slotKey(slotAbsIndex, suffix) {
    const slotMeta = orderedSlots[slotAbsIndex];
    return `${slotMeta.day}_${slotMeta.slot.time}_${suffix}`;
  }

  function canFitOnDay(startIdx, length) {
    const dayLocalIdx = orderedSlots[startIdx].slotIndex;
    return dayLocalIdx + length <= dailySlotCount;
  }

  function createsInvalidTheoryRun(block, startIdx) {
    if (block.type !== "theory") return false;
    const id = block.subjectId;
    const prev = startIdx - 1 >= 0 ? sectionAssignments[startIdx - 1] : null;
    const prev2 = startIdx - 2 >= 0 ? sectionAssignments[startIdx - 2] : null;
    const next = startIdx + block.length < totalSlots ? sectionAssignments[startIdx + block.length] : null;
    if (prev && prev.subjectId === id && prev.type === "theory" && prev2 && prev2.subjectId === id && prev2.type === "theory") return true;
    if (prev && prev.subjectId === id && prev.type === "theory" && block.length >= 2) return true;
    if (next && next.subjectId === id && next.type === "theory" && block.length >= 2) return true;
    return false;
  }

  function tryPlaceBlockAt(block, startIdx) {
    if (!canFitOnDay(startIdx, block.length)) return false;
    if (createsInvalidTheoryRun(block, startIdx)) return false;

    for (let offset = 0; offset < block.length; offset += 1) {
      if (sectionAssignments[startIdx + offset] !== null) return false;
      const slotMeta = orderedSlots[startIdx + offset];
      if (isSlotBlocked(slotMeta.day, slotMeta.slot.time, slotMeta.slot.endTime, config)) return false;
    }

    const candidateRooms = block.type === "lab" ? labRooms : theoryRooms;
    for (const room of candidateRooms) {
      let conflict = false;
      for (let offset = 0; offset < block.length; offset += 1) {
        const idx = startIdx + offset;
        const slotMeta = orderedSlots[idx];
        if (
          isSlotBlocked(slotMeta.day, slotMeta.slot.time, slotMeta.slot.endTime, config) ||
          roomOccupancy[slotKey(idx, room.name)] ||
          facultyOccupancy[slotKey(idx, block.facultyId)]
        ) {
          conflict = true;
          break;
        }
      }
      if (conflict) continue;

      for (let offset = 0; offset < block.length; offset += 1) {
        const idx = startIdx + offset;
        sectionAssignments[idx] = { block, room };
        roomOccupancy[slotKey(idx, room.name)] = true;
        facultyOccupancy[slotKey(idx, block.facultyId)] = true;
      }
      return room;
    }

    return false;
  }

  function undoBlock(block, room, startIdx) {
    for (let offset = 0; offset < block.length; offset += 1) {
      const idx = startIdx + offset;
      sectionAssignments[idx] = null;
      delete roomOccupancy[slotKey(idx, room.name)];
      delete facultyOccupancy[slotKey(idx, block.facultyId)];
    }
  }

  function orderedCandidateBlocks() {
    const candidates = Array.from(unplaced).map((id) => blockById.get(id));
    candidates.sort((a, b) => {
      if (a.type !== b.type) return a.type === "lab" ? -1 : 1;
      if (a.length !== b.length) {
        if (a.type === "theory" && b.type === "theory") return a.length - b.length;
        return b.length - a.length;
      }
      return String(a.subjectId).localeCompare(String(b.subjectId));
    });
    return candidates;
  }

  function backtrack(slotIdx) {
    if (Date.now() - startTime > timeoutMs) return false;
    if (slotIdx >= totalSlots) return unplaced.size === 0;

    if (sectionAssignments[slotIdx] !== null) return backtrack(slotIdx + 1);

    const remaining = remainingPeriods();
    const slotsLeft = totalSlots - slotIdx;
    if (remaining > slotsLeft) return false;
    const canBreak = slotsLeft > remaining;

    for (const block of orderedCandidateBlocks()) {
      const room = tryPlaceBlockAt(block, slotIdx);
      if (!room) continue;
      unplaced.delete(block.id);
      if (backtrack(slotIdx + 1)) return true;
      unplaced.add(block.id);
      undoBlock(block, room, slotIdx);
    }

    // Keep breaks as fallback only. This avoids unnecessary internal gaps.
    if (canBreak) {
      sectionAssignments[slotIdx] = { type: "break" };
      if (backtrack(slotIdx + 1)) return true;
      sectionAssignments[slotIdx] = null;
    }

    return false;
  }

  const ok = backtrack(0);
  if (!ok) {
    console.error(`Failed to schedule section ${sectionKey}`);
    return null;
  }

  return sectionAssignments;
}

function validateTimetableEntries(entries) {
  const sectionSlot = new Set();
  const facultySlot = new Set();
  const hallSlot = new Set();

  for (const entry of entries) {
    const sectionKey = `${entry.course}_${entry.semester}_${entry.section}_${entry.day}_${entry.time}`;
    if (sectionSlot.has(sectionKey)) return { ok: false, reason: `Section collision at ${sectionKey}` };
    sectionSlot.add(sectionKey);

    const facultyKey = `${entry.facultyId}_${entry.day}_${entry.time}`;
    if (facultySlot.has(facultyKey)) return { ok: false, reason: `Faculty collision at ${facultyKey}` };
    facultySlot.add(facultyKey);

    const hallKey = `${entry.room}_${entry.day}_${entry.time}`;
    if (hallSlot.has(hallKey)) return { ok: false, reason: `Room collision at ${hallKey}` };
    hallSlot.add(hallKey);
  }

  return { ok: true };
}

export function resolveSectionsForGeneration(semesterDetails, courseName, semesterNum, courseRows, filters) {
  const directorSections = sectionAlloc.getDirectorConfiguredSectionNames(
    semesterDetails,
    courseName,
    semesterNum
  );
  let sections = directorSections?.length
    ? directorSections
    : [
        ...new Set(
          courseRows
            .filter((c) => c.course === courseName && Number(c.semester) === Number(semesterNum))
            .flatMap((c) => c.sections || ["A", "B", "C"])
        ),
      ];
  if (!sections.length) sections = ["A", "B", "C"];
  if (filters?.section && filters.section !== "all") {
    sections = sections.filter((s) => s === filters.section);
  }
  return sections;
}

export function generateAllTimetables(
  approvedCourses,
  facultyList,
  rooms,
  config,
  filters = null,
  lockedEntries = [],
  semesterDetails = null
) {
  let courses = approvedCourses;
  if (filters) {
    if (filters.course !== "all") courses = courses.filter((c) => c.course === filters.course);
    if (filters.semester !== "all") courses = courses.filter((c) => c.semester === parseInt(filters.semester, 10));
    if (filters.section !== "all") courses = courses.filter((c) => c.sections?.includes(filters.section));
  }
  if (courses.length === 0) return [];

  const semDetails =
    semesterDetails ||
    (typeof window !== "undefined" ? window.AppState?.semesterDetails : null) ||
    {};

  const days = config.days;
  const dailySlots = generateDailySlots(config);
  if (dailySlots.length === 0) {
    uiError("No teaching slots generated. Check your timetable configuration.");
    return [];
  }

  const sectionSet = new Set();
  const courseSemKeys = new Set(courses.map((c) => `${c.course}|${c.semester}`));

  for (const key of courseSemKeys) {
    const [courseName, semesterRaw] = key.split("|");
    const semesterNum = parseInt(semesterRaw, 10);
    const sections = resolveSectionsForGeneration(semDetails, courseName, semesterNum, courses, filters);
    for (const sec of sections) {
      sectionSet.add(`${courseName}_${semesterNum}_${sec}`);
    }
  }

  const orderedSlots = createOrderedSlots(days, dailySlots);
  const totalSlotsPerSection = orderedSlots.length;
  const sections = [];

  for (const sectionKey of sectionSet) {
    const duplicateOwners = buildSectionCourseOwners(sectionKey, courses, facultyList);
    if (duplicateOwners.length > 0) {
      const details = duplicateOwners
        .map((item) => `${item.subjectCode} -> ${item.facultyNames.join(" / ")}`)
        .join(", ");
      uiError(
        `Invalid course ownership for section ${sectionKey}. ` +
        `The same subject is assigned to multiple faculty: ${details}. ` +
        `Assign at most two co-instructors per subject per section before generating timetable.`
      );
      return null;
    }

    const { blocks, invalidLabs } = buildSectionBlocks(sectionKey, courses, facultyList);
    if (invalidLabs.length > 0) {
      const details = invalidLabs
        .map((item) => `${item.subjectCode || item.subjectName} (${item.facultyName}) = ${item.labPeriods}`)
        .join(", ");
      uiError(
        `Invalid lab configuration for section ${sectionKey}. ` +
        `These subjects have invalid lab periods/week: ${details}. ` +
        `Allowed values are 0 or >=2 that can be split into 2-3 slot blocks (e.g., 2,3,4,5,6...).`
      );
      return null;
    }
    if (!blocks || blocks.length === 0) continue;
    const required = blocks.reduce((sum, b) => sum + b.length, 0);
    if (required > totalSlotsPerSection) {
      uiError(`Section ${sectionKey} requires ${required} periods but only ${totalSlotsPerSection} are available.`);
      return null;
    }
    sections.push({ key: sectionKey, blocks, required });
  }

  sections.sort((a, b) => b.required - a.required);

  const facultyOccupancy = {};
  const roomOccupancy = {};
  const lockedSectionSlots = new Set();

  for (const entry of lockedEntries) {
    const facultyKey = `${entry.day}_${entry.time}_${entry.facultyId}`;
    const roomKey = `${entry.day}_${entry.time}_${entry.room}`;
    const sectionKey = `${entry.course}_${entry.semester}_${entry.section}_${entry.day}_${entry.time}`;
    facultyOccupancy[facultyKey] = true;
    roomOccupancy[roomKey] = true;
    lockedSectionSlots.add(sectionKey);
  }
  const allEntries = [];

  for (const section of sections) {
    const assignment = scheduleSectionWithTheoryEscalation(
      section.key,
      section.blocks,
      orderedSlots,
      dailySlots.length,
      rooms,
      facultyOccupancy,
      roomOccupancy,
      config,
      45000
    );

    if (!assignment) {
      uiError(
        `Failed to schedule ${section.key} (${section.required} periods needed, ${totalSlotsPerSection} slots/week). ` +
          `Try fewer blocked slots, more lab rooms, or generate one section at a time.`
      );
      return null;
    }

    assignment.forEach((cell, idx) => {
      if (!cell || cell.type === "break") return;
      const { block, room } = cell;
      allEntries.push({
        id: Date.now() + Math.random(),
        course: block.course,
        semester: block.semester,
        section: block.section,
        day: orderedSlots[idx].day,
        time: orderedSlots[idx].slot.time,
        subject: block.subjectName,
        subjectId: block.subjectId,
        subjectCode: block.subjectCode,
        facultyId: block.facultyId,
        facultyName: block.facultyName,
        facultyAvatar: block.facultyAvatar,
        room: room.name,
        type: block.type,
        color: block.color,
      });
    });
  }

  // New generation must not collide with already-locked section slots.
  for (const entry of allEntries) {
    const sectionKey = `${entry.course}_${entry.semester}_${entry.section}_${entry.day}_${entry.time}`;
    if (lockedSectionSlots.has(sectionKey)) {
      uiError(`Generated timetable rejected: section slot collision with existing timetable at ${sectionKey}`);
      return null;
    }
  }

  const validation = validateTimetableEntries(allEntries);
  if (!validation.ok) {
    console.error(`Timetable validation failed: ${validation.reason}`);
    uiError(`Generated timetable rejected: ${validation.reason}`);
    return null;
  }

  return allEntries;
}