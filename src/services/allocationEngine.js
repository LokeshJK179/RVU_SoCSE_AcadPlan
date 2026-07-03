/**
 * Pure allocation / conflict / refloat logic (section-capacity aware).
 */
import { FACULTY_SUBJECTS_MAPPING } from "../data/mockData";
import { generateId } from "./allocationRepository";
import * as sectionAlloc from "./sectionAllocation";

const DEFAULT_MAX_REFLOAT_CYCLES = 5;

export function getPreferenceSettings(settings = {}) {
  return {
    minPreferencesRequired: settings.minPreferencesRequired ?? 3,
    maxRefloatCycles: settings.maxRefloatCycles ?? DEFAULT_MAX_REFLOAT_CYCLES,
    requireOneCoreOneMajorOneMinor: settings.requireOneCoreOneMajorOneMinor ?? true,
    requireDifferentSubjects: settings.requireDifferentSubjects ?? true,
    allowSameSemester: settings.allowSameSemester ?? true,
  };
}

function cycleContext(ctx, cycle) {
  const course = ctx.course || cycle.course || "BTech";
  let semester = cycle.academicSemester;
  if (semester == null) {
    const n = Number(cycle.semester);
    semester = !Number.isNaN(n) && n > 0 && n <= 12 ? n : 4;
  }
  return {
    schoolId: cycle.schoolId,
    semester: Number(semester),
    semesterDetails: ctx.semesterDetails || {},
    course,
  };
}

export function detectOverlappingPreferences(cycleId, ctx) {
  const { subjectPreferences, cycles } = ctx;
  const cycle = cycles.find((c) => c.id === cycleId);
  if (!cycle) return [];

  const pool = new Set(cycle.subjectPool || []);
  const submitted = subjectPreferences.filter(
    (p) => p.cycleId === cycleId && p.submitted && !["rejected"].includes(p.status)
  );

  const bySubject = new Map();

  for (const pref of submitted) {
    for (const choice of pref.preferences || []) {
      if (!pool.has(choice.subjectId)) continue;
      if (!bySubject.has(choice.subjectId)) {
        bySubject.set(choice.subjectId, { subjectId: choice.subjectId, facultyIds: [], choices: [] });
      }
      const entry = bySubject.get(choice.subjectId);
      if (!entry.facultyIds.includes(pref.facultyId)) {
        entry.facultyIds.push(pref.facultyId);
      }
      entry.choices.push({ facultyId: pref.facultyId, level: choice.level });
    }
  }

  return [...bySubject.values()]
    .filter((e) => e.facultyIds.length > 1)
    .map((e) => ({ ...e, isConflict: true }));
}

export function getLockedAllocationsForScope(allocations, { schoolId, semester }) {
  return sectionAlloc.lockedInScope(allocations, { schoolId, semester });
}

/** Subjects in pool that still have section slots available */
export function getSubjectsWithOpenCapacity(cycleId, ctx) {
  const { cycles, allocations } = ctx;
  const cycle = cycles.find((c) => c.id === cycleId);
  if (!cycle) return [];

  const { schoolId, semester, semesterDetails, course } = cycleContext(ctx, cycle);
  return (cycle.subjectPool || []).filter(
    (subjectId) =>
      sectionAlloc.getRemainingCapacity(allocations, semesterDetails, course, semester, subjectId, schoolId) > 0
  );
}

export function getAllocationSnapshot(cycleId, ctx) {
  const { cycles, allocations } = ctx;
  const cycle = cycles.find((c) => c.id === cycleId);
  if (!cycle) {
    return { allocated: [], unallocated: [], partiallyResolvedFaculty: [], cycle: null, capacityBySubject: {} };
  }

  const { schoolId, semester, semesterDetails, course } = cycleContext(ctx, cycle);
  const pool = cycle.subjectPool || [];
  const locked = getLockedAllocationsForScope(allocations, { schoolId, semester }).filter((a) =>
    pool.includes(a.subjectId)
  );

  const capacityBySubject = {};
  const unallocated = [];
  for (const subjectId of pool) {
    const summary = sectionAlloc.getSubjectCapacitySummary(
      allocations,
      semesterDetails,
      course,
      semester,
      subjectId,
      schoolId
    );
    capacityBySubject[subjectId] = summary;
    if (summary.remaining > 0) unallocated.push(subjectId);
  }

  const partiallyResolvedFaculty = [];
  const { subjectPreferences } = ctx;

  for (const pref of subjectPreferences) {
    if (pref.cycleId !== cycleId && pref.cycleNumber !== cycle.cycleNumber) continue;
    const facultyLocks = (pref.lockedAllocations || []).filter((l) => pool.includes(l.subjectId));
    const wanted = (pref.preferences || []).map((p) => p.subjectId);
    const openWanted = wanted.filter((id) => unallocated.includes(id));
    if (facultyLocks.length > 0 && openWanted.length > 0) {
      partiallyResolvedFaculty.push({
        facultyId: pref.facultyId,
        lockedCount: facultyLocks.length,
        pendingCount: openWanted.length,
        lockedSubjectIds: facultyLocks.map((l) => l.subjectId),
      });
    }
  }

  return {
    cycle,
    allocated: locked,
    unallocated,
    partiallyResolvedFaculty,
    capacityBySubject,
  };
}

export function isFacultyEligibleForSubject(facultyId, subject, facultyById, allocations, scope) {
  const faculty = facultyById.get(facultyId);
  if (!faculty || !subject) return false;

  const subjectName = subject?.name;
  const mapped = FACULTY_SUBJECTS_MAPPING[facultyId];
  if (mapped && subjectName && !mapped.includes(subjectName)) {
    return false;
  }

  const check = sectionAlloc.canFacultyTakeSubjectSection(
    faculty,
    subject,
    allocations,
    scope.schoolId,
    scope.semester,
    null
  );
  return check.ok;
}

export function getEligibleFacultyForRefloat(openSubjectIds, cycleId, ctx) {
  const { subjectPreferences, subjects, faculty, cycles, allocations, semesterDetails } = ctx;
  const cycle = cycles.find((c) => c.id === cycleId);
  if (!cycle || openSubjectIds.length === 0) return [];

  const facultyById = new Map(faculty.map((f) => [f.id, f]));
  const subjectById = new Map(subjects.map((s) => [s.id, s]));
  const scope = cycleContext(ctx, cycle);
  const eligible = new Set();

  const allPrefs = subjectPreferences.filter((p) => p.submitted);
  for (const subjectId of openSubjectIds) {
    const subject = subjectById.get(subjectId);
    if (sectionAlloc.isSubjectFullyAllocated(allocations, semesterDetails, scope.course, scope.semester, subjectId, scope.schoolId)) {
      continue;
    }
    for (const pref of allPrefs) {
      const wanted = (pref.preferences || []).some((p) => p.subjectId === subjectId);
      if (!wanted) continue;
      if (!isFacultyEligibleForSubject(pref.facultyId, subject, facultyById, allocations, scope)) continue;
      eligible.add(pref.facultyId);
    }
  }

  return [...eligible];
}

export function resolveTieBreak(facultyIds, subjectId, ctx) {
  const { subjectPreferences } = ctx;
  const scored = facultyIds.map((facultyId) => {
    const pref = subjectPreferences.find((p) => p.facultyId === facultyId);
    const choice = pref?.preferences?.find((p) => p.subjectId === subjectId);
    const faculty = ctx.faculty.find((f) => f.id === facultyId);
    return {
      facultyId,
      level: choice?.level ?? 99,
      remainingHours: faculty?.remainingHours ?? 0,
    };
  });

  scored.sort((a, b) => {
    if (a.level !== b.level) return a.level - b.level;
    if (b.remainingHours !== a.remainingHours) return b.remainingHours - a.remainingHours;
    return a.facultyId - b.facultyId;
  });

  return scored[0]?.facultyId ?? facultyIds[0];
}

export function canCloseCycle(cycleId, ctx) {
  const snapshot = getAllocationSnapshot(cycleId, ctx);
  if (!snapshot.cycle) return { canClose: false, reason: "Cycle not found" };
  if (snapshot.unallocated.length === 0) {
    return { canClose: true, reason: "all_allocated" };
  }
  const eligible = getEligibleFacultyForRefloat(snapshot.unallocated, cycleId, ctx);
  if (eligible.length === 0) {
    return { canClose: false, reason: "blocked_no_eligible_faculty", unallocated: snapshot.unallocated };
  }
  return { canClose: false, reason: "has_unallocated", unallocated: snapshot.unallocated };
}

export function buildRefloatCycle(parentCycle, openSubjectIds, settings) {
  const maxCycles = getPreferenceSettings(settings).maxRefloatCycles;
  if (parentCycle.cycleNumber >= maxCycles) {
    return { blocked: true, reason: "max_refloat_cycles_reached" };
  }

  const minPrefs =
    openSubjectIds.length === 1 ? 1 : Math.min(settings.minPreferencesRequired || 3, openSubjectIds.length);

  return {
    blocked: false,
    cycle: {
      id: generateId("cycle"),
      schoolId: parentCycle.schoolId,
      semester: parentCycle.semester,
      course: parentCycle.course,
      cycleNumber: parentCycle.cycleNumber + 1,
      parentCycleId: parentCycle.id,
      status: "refloat",
      subjectPool: [...openSubjectIds],
      deadline: parentCycle.deadline,
      allocationVersion: 1,
      minPreferencesRequired: minPrefs,
      createdAt: new Date().toISOString(),
      createdBy: "system_refloat",
    },
  };
}

/** @deprecated use capacity checks — returns first lock for subject if any */
export function findExistingLock(allocations, schoolId, semester, subjectId) {
  return sectionAlloc.lockedInScope(allocations, { schoolId, semester, subjectId })[0] || null;
}

export function validateSubjectAssignments(facultyId, subjectIds, ctx, cycle) {
  const scope = cycleContext(ctx, cycle);
  const faculty = ctx.faculty.find((f) => f.id === facultyId);
  const errors = [];
  const assignments = [];

  for (const subjectId of subjectIds) {
    const subject = ctx.subjects.find((s) => s.id === subjectId);
    if (!subject) {
      errors.push(`Unknown subject ${subjectId}`);
      continue;
    }
    if (
      sectionAlloc.isSubjectFullyAllocated(
        ctx.allocations,
        scope.semesterDetails,
        scope.course,
        scope.semester,
        subjectId,
        scope.schoolId
      )
    ) {
      errors.push(`${subject.name}: all sections already allocated`);
      continue;
    }
    const section = sectionAlloc.pickNextSectionForSubject(
      ctx.allocations,
      scope.semesterDetails,
      scope.course,
      scope.semester,
      subjectId,
      facultyId,
      scope.schoolId
    );
    if (!section) {
      errors.push(`${subject.name}: no section slot available`);
      continue;
    }
    const can = sectionAlloc.canFacultyTakeSubjectSection(
      faculty,
      subject,
      ctx.allocations,
      scope.schoolId,
      scope.semester,
      section
    );
    if (!can.ok) {
      errors.push(`${subject.name}: ${can.reason}`);
      continue;
    }
    assignments.push({ subjectId, section, subject });
  }

  return { ok: errors.length === 0, errors, assignments };
}
