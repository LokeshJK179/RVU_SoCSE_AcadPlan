/**
 * Section-aware capacity, workload, and assignment helpers.
 */
import { SECTIONS } from "../data/mockData";
import { SOCSE_WORKLOAD_LIMITS } from "../data/socseFacultySeed";

/** Co-instructors may teach the same subject across multiple programme sections (e.g. A–I). */
export const MAX_SECTIONS_PER_FACULTY_PER_SUBJECT = 4;
/** Up to two faculty may share the same subject in one section */
export const MAX_COINSTRUCTORS_PER_SECTION_SLOT = 2;

export function maxHoursForDesignation(designation) {
  const d = String(designation || "").trim();
  if (SOCSE_WORKLOAD_LIMITS[d] != null) return SOCSE_WORKLOAD_LIMITS[d];
  const lower = d.toLowerCase();
  const hit = Object.keys(SOCSE_WORKLOAD_LIMITS).find((k) => k.toLowerCase() === lower);
  return hit ? SOCSE_WORKLOAD_LIMITS[hit] : 12;
}

export function getSemesterConfig(semesterDetails, course, semester) {
  if (!semesterDetails || !course) return {};
  const semKey = semester;
  return semesterDetails[course]?.[semKey] || semesterDetails[course]?.[Number(semester)] || {};
}

export function getSectionNames(semesterDetails, course, semester, fallback = SECTIONS) {
  const cfg = getSemesterConfig(semesterDetails, course, semester);
  if (Array.isArray(cfg.sectionNames) && cfg.sectionNames.length > 0) {
    return cfg.sectionNames;
  }
  const n = Number(cfg.numberOfSections);
  if (n > 0) {
    return Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
  }
  return [...fallback];
}

export function getSectionCount(semesterDetails, course, semester, fallback = SECTIONS.length) {
  return getSectionNames(semesterDetails, course, semester, SECTIONS).length;
}

export function getUnionSubjectIdsForSemester(semesterDetails, course, semester) {
  const cfg = getSemesterConfig(semesterDetails, course, semester);
  if (cfg.sectionMappingStatus === "approved" && cfg.sectionSubjects && typeof cfg.sectionSubjects === "object") {
    const ids = new Set();
    Object.values(cfg.sectionSubjects).forEach((arr) => {
      (arr || []).forEach((id) => ids.add(id));
    });
    if (ids.size > 0) return [...ids];
  }
  return cfg.subjects || [];
}

/** Sections where this subject appears in approved section mapping */
export function getSectionsForSubject(semesterDetails, course, semester, subjectId) {
  const cfg = getSemesterConfig(semesterDetails, course, semester);
  const sections = getSectionNames(semesterDetails, course, semester);
  if (cfg.sectionMappingStatus === "approved" && cfg.sectionSubjects) {
    return sections.filter((sec) => (cfg.sectionSubjects[sec] || []).includes(subjectId));
  }
  return sections;
}

export function getSubjectSectionCapacity(semesterDetails, course, semester, subjectId) {
  const mapped = getSectionsForSubject(semesterDetails, course, semester, subjectId);
  if (mapped.length > 0) return mapped.length;
  return getSectionCount(semesterDetails, course, semester);
}

export function lockedInScope(allocations, { schoolId, semester, subjectId, facultyId, section, status = "locked" }) {
  return allocations.filter((a) => {
    if (a.status !== status) return false;
    if (a.schoolId !== schoolId || String(a.semester) !== String(semester)) return false;
    if (subjectId != null && a.subjectId !== subjectId) return false;
    if (facultyId != null && a.facultyId !== facultyId) return false;
    if (section != null && a.section !== section) return false;
    return true;
  });
}

export function countLockedSlots(allocations, scope) {
  return lockedInScope(allocations, scope).length;
}

export function getFacultySectionAllocations(allocations, facultyId, subjectId, schoolId, semester) {
  return lockedInScope(allocations, { schoolId, semester, subjectId, facultyId });
}

export function getRemainingCapacity(allocations, semesterDetails, course, semester, subjectId, schoolId) {
  const capacity = getSubjectSectionCapacity(semesterDetails, course, semester, subjectId);
  const usedSections = new Set(
    lockedInScope(allocations, { schoolId, semester, subjectId }).map((a) => a.section).filter(Boolean)
  );
  return Math.max(0, capacity - usedSections.size);
}

export function isSubjectFullyAllocated(allocations, semesterDetails, course, semester, subjectId, schoolId) {
  return getRemainingCapacity(allocations, semesterDetails, course, semester, subjectId, schoolId) === 0;
}

export function getSubjectsWithRemainingCapacity(subjectIds, allocations, semesterDetails, course, semester, schoolId) {
  return subjectIds.filter(
    (id) => getRemainingCapacity(allocations, semesterDetails, course, semester, id, schoolId) > 0
  );
}

export function getFacultyHoursIfAssigned(faculty, subject, additionalSections = 1) {
  const hours = subject?.totalWeeklyClasses || 0;
  const assigned = faculty?.assignedHours || 0;
  const maxH = faculty?.maxHours ?? maxHoursForDesignation(faculty?.designation);
  const remaining = faculty?.remainingHours ?? maxH - assigned;
  return {
    hours,
    assigned,
    maxH,
    remaining,
    canAssign: remaining >= hours * additionalSections,
  };
}

export function canFacultyTakeSubjectSection(faculty, subject, allocations, schoolId, semester, section) {
  if (!faculty || !subject) return { ok: false, reason: "Invalid faculty or subject" };

  const existing = getFacultySectionAllocations(allocations, faculty.id, subject.id, schoolId, semester);
  if (existing.length >= MAX_SECTIONS_PER_FACULTY_PER_SUBJECT) {
    return { ok: false, reason: `Maximum ${MAX_SECTIONS_PER_FACULTY_PER_SUBJECT} sections per subject for this faculty` };
  }

  if (section && existing.some((a) => a.section === section)) {
    return { ok: false, reason: "Faculty already assigned to this section" };
  }

  const wl = getFacultyHoursIfAssigned(faculty, subject, 1);
  if (!wl.canAssign) {
    return { ok: false, reason: `Workload limit exceeded (${wl.assigned}/${wl.maxH}h)` };
  }

  return { ok: true };
}

export function pickNextSectionForSubject(allocations, semesterDetails, course, semester, subjectId, facultyId, schoolId) {
  const sections = getSectionsForSubject(semesterDetails, course, semester, subjectId);
  const takenSections = new Set(
    lockedInScope(allocations, { schoolId, semester, subjectId }).map((a) => a.section)
  );
  const facultySections = getFacultySectionAllocations(allocations, facultyId, subjectId, schoolId, semester);
  if (facultySections.length >= MAX_SECTIONS_PER_FACULTY_PER_SUBJECT) return null;

  for (const section of sections) {
    if (!takenSections.has(section)) return section;
  }
  return null;
}

/** Section names when Dean has approved section-wise mapping; otherwise null */
export function getDeanApprovedSectionNames(semesterDetails, course, semester) {
  const cfg = getSemesterConfig(semesterDetails, course, semester);
  if (cfg.sectionMappingStatus !== "approved") return null;
  return getSectionNames(semesterDetails, course, semester);
}

/** All section names configured by Director for timetable / filters (mapping need not be approved) */
export function getDirectorConfiguredSectionNames(semesterDetails, course, semester) {
  const names = getSectionNames(semesterDetails, course, semester);
  return names.length > 0 ? names : null;
}

export function getSubjectCapacitySummary(allocations, semesterDetails, course, semester, subjectId, schoolId) {
  const capacity = getSubjectSectionCapacity(semesterDetails, course, semester, subjectId);
  const locked = lockedInScope(allocations, { schoolId, semester, subjectId });
  const sectionCount = new Set(locked.map((a) => a.section).filter(Boolean)).size;
  return {
    subjectId,
    capacity,
    lockedCount: sectionCount,
    remaining: Math.max(0, capacity - sectionCount),
    fullyAllocated: sectionCount >= capacity,
    bySection: locked.reduce((acc, a) => {
      acc[a.section] = a.facultyId;
      return acc;
    }, {}),
  };
}
