/**
 * BTech Semester 4 — section-wise subject & faculty assignments (SoCSE).
 * Each subject per section may have one or two co-instructors.
 */
export const SEMESTER4_COURSE = "BTech";
export const SEMESTER4_NUM = 4;

export const SUBJECT_IDS = {
  probability: "SUB101",
  oopJava: "SUB102",
  agile: "SUB103",
  deepLearning: "SUB104",
  mobileApp: "SUB105",
  dlMlDs: "SUB106",
  mlDs: "SUB107",
  incidentForensics: "SUB108",
  fullStack: "SUB109",
};

/** @type {{ section: string, track: string, slots: { subjectId: string, facultyIds: number[] }[] }[]} */
export const SEMESTER4_SECTION_PLAN = [
  {
    section: "A",
    track: "AIML",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [101] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [110, 109] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [121, 118] },
      { subjectId: SUBJECT_IDS.deepLearning, facultyIds: [131, 129] },
      { subjectId: SUBJECT_IDS.mobileApp, facultyIds: [135, 136] },
    ],
  },
  {
    section: "B",
    track: "AIML",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [103] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [114, 115] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [122, 126] },
      { subjectId: SUBJECT_IDS.deepLearning, facultyIds: [132, 130] },
      { subjectId: SUBJECT_IDS.mobileApp, facultyIds: [113, 137] },
    ],
  },
  {
    section: "C",
    track: "AIML",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [104] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [111, 116] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [123, 124] },
      { subjectId: SUBJECT_IDS.deepLearning, facultyIds: [128, 133] },
      { subjectId: SUBJECT_IDS.mobileApp, facultyIds: [134, 118] },
    ],
  },
  {
    section: "D",
    track: "AIDS",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [102] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [108, 112] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [117, 127] },
      { subjectId: SUBJECT_IDS.dlMlDs, facultyIds: [130, 138] },
      { subjectId: SUBJECT_IDS.incidentForensics, facultyIds: [139, 140] },
    ],
  },
  {
    section: "E",
    track: "AIDS",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [105] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [109, 115] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [119, 125] },
      { subjectId: SUBJECT_IDS.mlDs, facultyIds: [132, 133] },
      { subjectId: SUBJECT_IDS.incidentForensics, facultyIds: [139, 140] },
    ],
  },
  {
    section: "F",
    track: "CYS",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [107] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [113, 116] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [120, 122] },
      { subjectId: SUBJECT_IDS.deepLearning, facultyIds: [119, 130] },
      { subjectId: SUBJECT_IDS.incidentForensics, facultyIds: [139, 140] },
    ],
  },
  {
    section: "G",
    track: "CYS",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [107] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [108, 114] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [124, 126] },
      { subjectId: SUBJECT_IDS.deepLearning, facultyIds: [120, 133] },
      { subjectId: SUBJECT_IDS.incidentForensics, facultyIds: [139, 140] },
    ],
  },
  {
    section: "H",
    track: "CC",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [104] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [111, 112] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [121, 127] },
      { subjectId: SUBJECT_IDS.fullStack, facultyIds: [141, 142] },
      { subjectId: SUBJECT_IDS.mobileApp, facultyIds: [134, 137] },
    ],
  },
  {
    section: "I",
    track: "CC",
    slots: [
      { subjectId: SUBJECT_IDS.probability, facultyIds: [101] },
      { subjectId: SUBJECT_IDS.oopJava, facultyIds: [110, 115] },
      { subjectId: SUBJECT_IDS.agile, facultyIds: [123, 125] },
      { subjectId: SUBJECT_IDS.fullStack, facultyIds: [141, 142] },
      { subjectId: SUBJECT_IDS.mobileApp, facultyIds: [135, 136] },
    ],
  },
];

export function flattenPlanToAssignments(plan = SEMESTER4_SECTION_PLAN) {
  const list = [];
  for (const block of plan) {
    for (const slot of block.slots) {
      for (const facultyId of slot.facultyIds) {
        list.push({
          section: block.section,
          track: block.track,
          subjectId: slot.subjectId,
          facultyId,
        });
      }
    }
  }
  return list;
}

export function buildSectionSubjectsMap(plan = SEMESTER4_SECTION_PLAN) {
  const map = {};
  for (const block of plan) {
    map[block.section] = [...new Set(block.slots.map((s) => s.subjectId))];
  }
  return map;
}

export function buildSemesterDetailsFromPlan(plan = SEMESTER4_SECTION_PLAN) {
  const sectionNames = plan.map((p) => p.section);
  const sectionTracks = {};
  plan.forEach((p) => {
    sectionTracks[p.section] = p.track;
  });
  return {
    numberOfSections: sectionNames.length,
    sectionNames,
    sectionTracks,
    sectionSubjects: buildSectionSubjectsMap(plan),
    sectionMappingStatus: "approved",
    subjectListStatus: "approved",
    subjects: [...new Set(plan.flatMap((p) => p.slots.map((s) => s.subjectId)))],
  };
}

export function groupAssignmentsByFaculty(assignments) {
  const map = new Map();
  for (const row of assignments) {
    if (!map.has(row.facultyId)) map.set(row.facultyId, []);
    map.get(row.facultyId).push(row);
  }
  return map;
}
