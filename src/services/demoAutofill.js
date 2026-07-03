/**
 * Demo autofill: applies Semester 4 section–faculty plan for all SoCSE faculty.
 */
import { saveToStorage, loadFromStorage, STORAGE_KEYS } from "../utils/storage";
import { DEFAULT_FORM_STATUS } from "../data/mockData";
import * as sectionAlloc from "./sectionAllocation";
import {
  SEMESTER4_COURSE,
  SEMESTER4_NUM,
  flattenPlanToAssignments,
  buildSemesterDetailsFromPlan,
  groupAssignmentsByFaculty,
  SEMESTER4_SECTION_PLAN,
} from "../data/semester4AllocationPlan";

const DEMO_COURSE = SEMESTER4_COURSE;
const DEMO_SEMESTER = SEMESTER4_NUM;

export const DEMO_EXCLUDED_FACULTY_IDS = [];

export function getDemoEligibleFaculty(facultyList = []) {
  return [...facultyList]
    .filter((f) => f.role === "faculty")
    .sort((a, b) => a.id - b.id);
}

export function canRunDemoAutofill(AppState) {
  if (!AppState?.faculty?.length) {
    return { ok: false, reason: "Faculty data not loaded. Refresh the page." };
  }
  return { ok: true };
}

function buildPreferenceChoices(subjectIds, subjects) {
  return subjectIds.map((subjectId, index) => {
    const subject = subjects.find((s) => s.id === subjectId);
    return {
      level: index + 1,
      subjectId,
      subjectCode: subject?.code || "",
      subjectName: subject?.name || "",
      semester: subject?.semester ?? DEMO_SEMESTER,
      subjectType: subject?.subjectType || "Core",
      examType: subject?.examType || "SEE",
      theoryHours: subject?.theoryClassesPerWeek || 0,
      labHours: subject?.labPeriodsPerWeek || 0,
      totalHours: subject?.totalWeeklyClasses || 0,
    };
  });
}

function pickAlternateSubjects(allottedIds, subjectPool, allocations, semesterDetails, schoolId, allocSem) {
  const alternates = [];
  for (const id of subjectPool) {
    if (allottedIds.includes(id)) continue;
    const remaining = sectionAlloc.getRemainingCapacity(
      allocations,
      semesterDetails,
      DEMO_COURSE,
      allocSem,
      id,
      schoolId
    );
    if (remaining > 0) alternates.push(id);
  }
  if (alternates.length < 2) {
    subjectPool.forEach((id) => {
      if (!allottedIds.includes(id) && !alternates.includes(id)) alternates.push(id);
    });
  }
  return alternates;
}

function buildPreferencesForFaculty(
  facultyAssignments,
  subjectPool,
  subjects,
  allocations,
  semesterDetails,
  schoolId,
  allocSem
) {
  const allotted = [...new Set(facultyAssignments.map((a) => a.subjectId))];
  const primary = allotted[0];
  const alternates = pickAlternateSubjects(
    allotted,
    subjectPool,
    allocations,
    semesterDetails,
    schoolId,
    allocSem
  );
  const prefOrder = [primary, alternates[0], alternates[1]].filter(Boolean);
  let i = 0;
  while (prefOrder.length < 3 && i < subjectPool.length) {
    if (!prefOrder.includes(subjectPool[i])) prefOrder.push(subjectPool[i]);
    i += 1;
  }
  return buildPreferenceChoices(prefOrder.slice(0, 3), subjects);
}

function buildCourseDetailRows(faculty, assignments, subjects) {
  return assignments.map((a, index) => {
    const subject = subjects.find((s) => s.id === a.subjectId);
    return {
      id: Date.now() + faculty.id * 1000 + index,
      facultyId: faculty.id,
      facultyName: faculty.name,
      course: faculty.course || DEMO_COURSE,
      semester: subject?.semester ?? DEMO_SEMESTER,
      subjectId: a.subjectId,
      subjectName: subject?.name || "",
      subjectCode: subject?.code || "",
      credits: subject?.credits || 3,
      modules: subject?.modules || 4,
      type: subject?.type || "Theory",
      theoryClassesPerWeek: subject?.theoryClassesPerWeek || 0,
      labPeriodsPerWeek: subject?.labPeriodsPerWeek || 0,
      totalWeeklyClasses: subject?.totalWeeklyClasses || 0,
      sections: [a.section],
      coordinatorStatus: "reviewed",
      deanStatus: "approved",
      coordinatorFeedback: "",
      deanFeedback: "Semester 4 plan autofill",
      approvedAt: new Date().toISOString(),
      submittedAt: new Date().toISOString(),
    };
  });
}

function resetFacultyDemoState(AppState, facultyIds) {
  const ids = new Set(facultyIds);
  AppState.courseDetails = (AppState.courseDetails || []).filter((c) => !ids.has(c.facultyId));
  AppState.subjectAllocations = (AppState.subjectAllocations || []).filter((a) => !ids.has(a.facultyId));

  AppState.subjectPreferences = (AppState.subjectPreferences || []).map((pref) => {
    if (!ids.has(pref.facultyId)) return pref;
    return {
      ...pref,
      submitted: false,
      preferences: [],
      status: "pending",
      provisionalSubjectIds: [],
      provisionalAllocations: [],
      lockedAllocations: [],
      feedback: "",
    };
  });
}

function applySemesterConfig(AppState) {
  const semCfg = buildSemesterDetailsFromPlan();
  AppState.semesterDetails = {
    ...(AppState.semesterDetails || {}),
    [DEMO_COURSE]: {
      ...(AppState.semesterDetails?.[DEMO_COURSE] || {}),
      [DEMO_SEMESTER]: semCfg,
    },
  };
  saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
}

function writePreferenceRecord(pref, preferences, cycle) {
  pref.submitted = true;
  pref.preferences = preferences;
  pref.status = "pending";
  pref.feedback = "";
  pref.provisionalSubjectIds = [];
  pref.provisionalAllocations = [];
  pref.cycleId = cycle.id;
  pref.cycleNumber = cycle.cycleNumber;
  pref.refloatEligible = false;
  pref.submittedAt = new Date().toISOString();
}

/**
 * @param {object} AppState
 */
export function runDemoFacultyAutofill(AppState) {
  const gate = canRunDemoAutofill(AppState);
  if (!gate.ok) {
    return { ok: false, message: gate.reason };
  }

  AppState.subjects = (AppState.subjects || []).map((s) =>
    s.approvalStatus === "pending"
      ? {
          ...s,
          approvalStatus: "approved",
          approvedBy: "dean",
          approvedDate: new Date().toISOString(),
        }
      : s
  );
  saveToStorage(STORAGE_KEYS.SUBJECTS, AppState.subjects);

  applySemesterConfig(AppState);

  const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
  formStatus.activeAcademicSemester = DEMO_SEMESTER;
  formStatus.isFloated = true;
  const schoolId = "SoCSE";
  const subjectPool = [
    ...new Set(SEMESTER4_SECTION_PLAN.flatMap((b) => b.slots.map((s) => s.subjectId))),
  ];
  const subjects = AppState.subjects.filter((s) => subjectPool.includes(s.id));

  const eligible = getDemoEligibleFaculty(AppState.faculty);
  const facultyIds = eligible.map((f) => f.id);
  resetFacultyDemoState(AppState, facultyIds);

  for (const f of eligible) {
    f.assignedHours = 0;
    f.remainingHours = f.maxHours ?? 24;
  }
  saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);

  const deadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  const cycle = AppState.startAllocationCycle({
    schoolId,
    semester: formStatus.semester || "2025",
    academicSemester: DEMO_SEMESTER,
    subjectIds: subjectPool,
    deadline,
    createdBy: "demo_autofill",
    course: DEMO_COURSE,
  });
  saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);

  const planAssignments = flattenPlanToAssignments();
  const byFaculty = groupAssignmentsByFaculty(planAssignments);
  const allocSem = AppState.getCycleAcademicSemester(cycle, DEMO_COURSE);

  const errors = [];

  for (const faculty of eligible) {
    const assignments = byFaculty.get(faculty.id) || [];
    const pref = AppState.getPreferenceByFacultyId(faculty.id);
    if (!pref) continue;

    const preferences =
      assignments.length > 0
        ? buildPreferencesForFaculty(
            assignments,
            subjectPool,
            subjects,
            AppState.subjectAllocations,
            AppState.semesterDetails,
            schoolId,
            allocSem
          )
        : buildPreferenceChoices(subjectPool.slice(0, 3), subjects);

    writePreferenceRecord(pref, preferences, cycle);
  }

  for (const row of planAssignments) {
    const lockResult = AppState.lockSingleSectionAssignment(row.facultyId, row.subjectId, row.section, {
      role: "dean",
      userId: "demo_autofill",
    });
    if (!lockResult?.ok && !lockResult?.alreadyLocked) {
      const faculty = AppState.getFacultyById(row.facultyId);
      errors.push(
        `${faculty?.name || row.facultyId} · ${row.subjectId} · Sec ${row.section}: ${lockResult?.error || "lock failed"}`
      );
    }
  }

  let filled = 0;
  for (const faculty of eligible) {
    const assignments = byFaculty.get(faculty.id) || [];
    if (assignments.length === 0) continue;

    const pref = AppState.getPreferenceByFacultyId(faculty.id);
    if (pref) {
      pref.status = "approved";
      pref.approvedAt = new Date().toISOString();
      pref.approvedBy = "demo_autofill";
    }

    AppState.courseDetails.push(...buildCourseDetailRows(faculty, assignments, subjects));
    filled += 1;
  }

  saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
  saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
  saveToStorage(STORAGE_KEYS.SUBJECT_ALLOCATIONS, AppState.subjectAllocations);
  AppState.persistAllocationData?.();
  window.dispatchEvent(new Event("storage"));

  const slotCount = planAssignments.length;
  const message =
    errors.length > 0
      ? `Autofill: ${filled}/${eligible.length} faculty, ${slotCount - errors.length}/${slotCount} slots locked. First issues: ${errors.slice(0, 3).join("; ")}`
      : `Semester ${DEMO_SEMESTER} plan applied: ${filled} faculty, ${slotCount} assignments (sections A–I), no conflicts.`;

  return {
    ok: errors.length === 0 || filled > 0,
    message,
    filled,
    slotCount,
    errors,
    totalFaculty: eligible.length,
  };
}

export function repairCourseDetailSectionsFromAllocations(courseDetails, allocations) {
  const rows = [...courseDetails];
  for (const alloc of allocations.filter((a) => a.status === "locked" && a.section)) {
    const match = rows.filter(
      (c) => c.facultyId === alloc.facultyId && c.subjectId === alloc.subjectId
    );
    match.forEach((course) => {
      course.sections = [alloc.section];
    });
  }
  return rows;
}
