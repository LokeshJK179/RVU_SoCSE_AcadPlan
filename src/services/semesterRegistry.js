import { SEMESTERS as DEFAULT_SEMESTERS } from "../data/mockData";

/** Merge static defaults with semesters configured under Director → Semester Details */
export function getSemestersForCourse(semesterDetails, course, fallback = DEFAULT_SEMESTERS) {
  const fromStorage = Object.keys(semesterDetails?.[course] || {})
    .map((k) => parseInt(k, 10))
    .filter((n) => !Number.isNaN(n) && n > 0);
  return [...new Set([...(fallback || []), ...fromStorage])].sort((a, b) => a - b);
}

export function getDefaultSemesterForCourse(semesterDetails, course, fallback = DEFAULT_SEMESTERS) {
  const list = getSemestersForCourse(semesterDetails, course, fallback);
  return list[list.length - 1] ?? fallback?.[0] ?? 1;
}

export function createEmptySemesterConfig(semesterNum, inheritFrom = null) {
  const base = {
    subjects: [],
    preferenceDeadline: "",
    numberOfSections: inheritFrom?.numberOfSections ?? 3,
    sectionNames: inheritFrom?.sectionNames?.length
      ? [...inheritFrom.sectionNames]
      : ["A", "B", "C"],
    subjectListStatus: "draft",
    sectionMappingStatus: "locked",
    sectionSubjects: null,
    sectionTracks: {},
  };
  return base;
}
