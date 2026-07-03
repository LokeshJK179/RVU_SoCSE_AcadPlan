import {
  SOCSE_FACULTY_SEED_VERSION,
  SOCSE_WORKLOAD_LIMITS,
  buildSocseFacultyRecords,
  buildSocseSubjectPreferences,
  buildSocseSemesterDetails,
  buildSocseClassTeachers,
  buildSocseCourseLeads,
} from "./socseFacultySeed";

// Re-export for AppState migration hook
export { SOCSE_FACULTY_SEED_VERSION };

/** Built from School-of-CSE registrar data (see socseFacultySeed.js) */
const _SOCSE_FACULTY = buildSocseFacultyRecords();
const _SOCSE_LOGIN_FACULTY_USERS = _SOCSE_FACULTY.map((f) => ({
  id: f.id,
  email: f.email,
  password: f.password || "faculty123",
  role: "faculty",
  name: f.name,
  avatar: f.avatar,
  school: "SoCSE",
  designation: f.designation,
  course: f.course,
  passwordChanged: true,
}));

// // // src/data/mockData.js - Update the MOCK_USERS array
// // export const MOCK_USERS = [
// //   { id: 1, email: "dean@university.edu", password: "dean123", role: "admin", name: "Dr. Aravind Sharma", avatar: "AS", school: "Central Administration", passwordChanged: true },
// //   { id: 2, email: "coordinator@university.edu", password: "coord123", role: "coordinator", name: "Prof. Meera Nair", avatar: "MN", school: "Timetable Office", passwordChanged: true },
// //   { id: 3, email: "rahul@university.edu", password: "faculty123", role: "faculty", name: "Dr. Rahul Krishnan", avatar: "RK", school: "SoCSE", designation: "Assistant Professor", course: "BTech", passwordChanged: true },
// //   { id: 4, email: "anita@university.edu", password: "faculty123", role: "faculty", name: "Dr. Anita Roy", avatar: "AR", school: "SoCSE", designation: "Assistant Professor", course: "BSc", passwordChanged: true },
// //   { id: 5, email: "suresh@university.edu", password: "faculty123", role: "faculty", name: "Prof. Suresh Kumar", avatar: "SK", school: "SoCSE", designation: "Professor", course: "BCA", passwordChanged: true },
// //   { id: 6, email: "priya@university.edu", password: "faculty123", role: "faculty", name: "Dr. Priya Iyer", avatar: "PI", school: "SoCSE", designation: "Associate Professor", course: "BTech", passwordChanged: true },
// //   { id: 7, email: "vikram@university.edu", password: "faculty123", role: "faculty", name: "Dr. Vikram Singh", avatar: "VS", school: "SoCSE", designation: "Assistant Professor", course: "BSc", passwordChanged: true },
// //   { id: 8, email: "deepa@university.edu", password: "faculty123", role: "faculty", name: "Prof. Deepa Nair", avatar: "DN", school: "SoCSE", designation: "Professor", course: "BCA", passwordChanged: true },
// //   { id: 9, email: "student.btech@university.edu", password: "student123", role: "student", name: "Rohan Mehta", avatar: "RM", course: "BTech", semester: 1, section: "A", passwordChanged: true },
// //   { id: 10, email: "student.bsc@university.edu", password: "student123", role: "student", name: "Priya Sharma", avatar: "PS", course: "BSc", semester: 1, section: "B", passwordChanged: true },
// //   { id: 11, email: "student.bca@university.edu", password: "student123", role: "student", name: "Arjun Kumar", avatar: "AK", course: "BCA", semester: 2, section: "C", passwordChanged: true },
// //   { id: 12, email: "director@university.edu", password: "director123", role: "director", name: "Prof. Rajesh Menon", avatar: "RM", school: "School of CSE", passwordChanged: true },
// // ];

// // export const COURSES = ["BTech", "BSc", "BCA"];
// // export const SEMESTERS = [1, 2];
// // export const SECTIONS = ["A", "B", "C"];

// // export const WORKLOAD_LIMITS = {
// //   "Assistant Professor": 14,
// //   "Associate Professor": 12,
// //   "Professor": 10,
// // };

// // export const DEFAULT_FACULTY = [
// //   { id: 3, facultyId: "FAC001", name: "Dr. Rahul Krishnan", avatar: "RK", dept: "CSE", designation: "Assistant Professor", specialization: "Data Structures, Algorithms, DBMS", course: "BTech", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#4361ee" },
// //   { id: 4, facultyId: "FAC002", name: "Dr. Anita Roy", avatar: "AR", dept: "CSE", designation: "Assistant Professor", specialization: "Operating Systems, Computer Networks", course: "BSc", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#06d6a0" },
// //   { id: 5, facultyId: "FAC003", name: "Prof. Suresh Kumar", avatar: "SK", dept: "CSE", designation: "Professor", specialization: "Mathematics, Discrete Structures", course: "BCA", maxHours: 10, assignedHours: 0, remainingHours: 10, preferences: [], color: "#ffb703" },
// //   { id: 6, facultyId: "FAC004", name: "Dr. Priya Iyer", avatar: "PI", dept: "CSE", designation: "Associate Professor", specialization: "Machine Learning, Python, AI", course: "BTech", maxHours: 12, assignedHours: 0, remainingHours: 12, preferences: [], color: "#9d4edd" },
// //   { id: 7, facultyId: "FAC005", name: "Dr. Vikram Singh", avatar: "VS", dept: "CSE", designation: "Assistant Professor", specialization: "Web Development, JavaScript, React", course: "BSc", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#e3646b" },
// //   { id: 8, facultyId: "FAC006", name: "Prof. Deepa Nair", avatar: "DN", dept: "CSE", designation: "Professor", specialization: "Software Engineering, Project Management", course: "BCA", maxHours: 10, assignedHours: 0, remainingHours: 10, preferences: [], color: "#6b705c" },
// // ];

// // export const DEFAULT_SUBJECTS = [
// //   { id: "BT101", code: "BT101", name: "Data Structures", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1, theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5 },
// //   { id: "BT102", code: "BT102", name: "Algorithms", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Theory", theoryCredits: 4, labCredits: 0, theoryClassesPerWeek: 4, labPeriodsPerWeek: 0, totalWeeklyClasses: 4 },
// //   { id: "BT103", code: "BT103", name: "DBMS", dept: "CSE", course: "BTech", semester: 1, credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1, theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4 },
// //   { id: "BT201", code: "BT201", name: "Operating Systems", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0, theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3 },
// //   { id: "BT202", code: "BT202", name: "Computer Networks", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1, theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4 },
// //   { id: "BT203", code: "BT203", name: "Machine Learning", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1, theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5 },
// //   { id: "BS101", code: "BS101", name: "Mathematics I", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0, theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3 },
// //   { id: "BS102", code: "BS102", name: "Programming Fundamentals", dept: "CSE", course: "BSc", semester: 1, credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1, theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5 },
// //   { id: "BS103", code: "BS103", name: "Discrete Mathematics", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0, theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3 },
// //   { id: "BS201", code: "BS201", name: "Data Analysis", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1, theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4 },
// //   { id: "BS202", code: "BS202", name: "Web Technologies", dept: "CSE", course: "BSc", semester: 2, credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1, theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5 },
// //   { id: "BS203", code: "BS203", name: "Database Systems", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1, theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4 },
// //   { id: "BC101", code: "BC101", name: "Introduction to Programming", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1, theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4 },
// //   { id: "BC102", code: "BC102", name: "Computer Fundamentals", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Theory", theoryCredits: 2, labCredits: 0, theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2 },
// //   { id: "BC103", code: "BC103", name: "Mathematics for Computing", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0, theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3 },
// //   { id: "BC201", code: "BC201", name: "Object Oriented Programming", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1, theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5 },
// //   { id: "BC202", code: "BC202", name: "Data Structures using C++", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1, theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5 },
// //   { id: "BC203", code: "BC203", name: "Software Engineering", dept: "CSE", course: "BCA", semester: 2, credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0, theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3 },
// // ];

// // export const DEFAULT_SUBJECT_PREFERENCES = [
// //   { id: 1, facultyId: 3, facultyName: "Dr. Rahul Krishnan", avatar: "RK", status: "pending", submitted: false, feedback: "", preferences: [] },
// //   { id: 2, facultyId: 4, facultyName: "Dr. Anita Roy", avatar: "AR", status: "pending", submitted: false, feedback: "", preferences: [] },
// //   { id: 3, facultyId: 5, facultyName: "Prof. Suresh Kumar", avatar: "SK", status: "pending", submitted: false, feedback: "", preferences: [] },
// //   { id: 4, facultyId: 6, facultyName: "Dr. Priya Iyer", avatar: "PI", status: "pending", submitted: false, feedback: "", preferences: [] },
// //   { id: 5, facultyId: 7, facultyName: "Dr. Vikram Singh", avatar: "VS", status: "pending", submitted: false, feedback: "", preferences: [] },
// //   { id: 6, facultyId: 8, facultyName: "Prof. Deepa Nair", avatar: "DN", status: "pending", submitted: false, feedback: "", preferences: [] },
// // ];

// // export const DEFAULT_ROOMS = [
// //   { id: "R001", name: "Hall 201", type: "Theory", capacity: 60 },
// //   { id: "R002", name: "Hall 202", type: "Theory", capacity: 60 },
// //   { id: "R003", name: "Hall 203", type: "Theory", capacity: 60 },
// //   { id: "R004", name: "Hall 301", type: "Theory", capacity: 50 },
// //   { id: "R005", name: "Hall 302", type: "Theory", capacity: 50 },
// //   { id: "R006", name: "Hall 303", type: "Theory", capacity: 50 },
// //   { id: "R007", name: "Lab 1", type: "Lab", capacity: 30 },
// //   { id: "R008", name: "Lab 2", type: "Lab", capacity: 30 },
// //   { id: "R009", name: "Lab 3", type: "Lab", capacity: 30 },
// //   { id: "R010", name: "Lab 4", type: "Lab", capacity: 30 },
// // ];

// // export const DEFAULT_TIMETABLE_CONFIG = {
// //   startTime: "09:10",
// //   endTime: "15:50",
// //   classDuration: 50,
// //   breakDuration: 10,
// //   lunchBreak: { start: "12:30", duration: 40 },
// //   days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
// // };

// // export const DEFAULT_SEMESTER_DETAILS = {
// //   BTech: {
// //     1: { subjects: ["BT101", "BT102", "BT103"], defaultFaculty: { "BT101": 3, "BT102": 6, "BT103": 3 } },
// //     2: { subjects: ["BT201", "BT202", "BT203"], defaultFaculty: { "BT201": 6, "BT202": 3, "BT203": 6 } }
// //   },
// //   BSc: {
// //     1: { subjects: ["BS101", "BS102", "BS103"], defaultFaculty: { "BS101": 5, "BS102": 4, "BS103": 5 } },
// //     2: { subjects: ["BS201", "BS202", "BS203"], defaultFaculty: { "BS201": 7, "BS202": 7, "BS203": 4 } }
// //   },
// //   BCA: {
// //     1: { subjects: ["BC101", "BC102", "BC103"], defaultFaculty: { "BC101": 8, "BC102": 5, "BC103": 8 } },
// //     2: { subjects: ["BC201", "BC202", "BC203"], defaultFaculty: { "BC201": 8, "BC202": 7, "BC203": 8 } }
// //   }
// // };

// // export const DEFAULT_CALENDAR_EVENTS = [
// //   { id: 1, title: "Semester Begins", date: "2025-01-10", type: "academic" },
// //   { id: 2, title: "Mid-Semester Exams", date: "2025-03-01", type: "exam" },
// //   { id: 3, title: "End Semester Exams", date: "2025-05-15", type: "exam" },
// //   { id: 4, title: "Timetable Release", date: "2025-01-05", type: "admin" },
// // ];

// // src/data/mockData.js

// // Mock Users with passwordChanged flag
// // src/data/mockData.js

// // Mock Users with passwordChanged flag
// export const MOCK_USERS = [
//   { id: 1, email: "dean@university.edu", password: "dean123", role: "admin", name: "Dr. Aravind Sharma", avatar: "AS", school: "Central Administration", passwordChanged: true },
//   { id: 2, email: "coordinator@university.edu", password: "coord123", role: "coordinator", name: "Prof. Meera Nair", avatar: "MN", school: "Timetable Office", passwordChanged: true },
//   { id: 3, email: "rahul@university.edu", password: "faculty123", role: "faculty", name: "Dr. Rahul Krishnan", avatar: "RK", school: "SoCSE", designation: "Assistant Professor", course: "BTech", email: "rahul@university.edu", passwordChanged: true },
//   { id: 4, email: "anita@university.edu", password: "faculty123", role: "faculty", name: "Dr. Anita Roy", avatar: "AR", school: "SoCSE", designation: "Assistant Professor", course: "BSc", email: "anita@university.edu", passwordChanged: true },
//   { id: 5, email: "suresh@university.edu", password: "faculty123", role: "faculty", name: "Prof. Suresh Kumar", avatar: "SK", school: "SoCSE", designation: "Professor", course: "BCA", email: "suresh@university.edu", passwordChanged: true },
//   { id: 6, email: "priya@university.edu", password: "faculty123", role: "faculty", name: "Dr. Priya Iyer", avatar: "PI", school: "SoCSE", designation: "Associate Professor", course: "BTech", email: "priya@university.edu", passwordChanged: true },
//   { id: 7, email: "vikram@university.edu", password: "faculty123", role: "faculty", name: "Dr. Vikram Singh", avatar: "VS", school: "SoCSE", designation: "Assistant Professor", course: "BSc", email: "vikram@university.edu", passwordChanged: true },
//   { id: 8, email: "deepa@university.edu", password: "faculty123", role: "faculty", name: "Prof. Deepa Nair", avatar: "DN", school: "SoCSE", designation: "Professor", course: "BCA", email: "deepa@university.edu", passwordChanged: true },
//   { id: 9, email: "student.btech@university.edu", password: "student123", role: "student", name: "Rohan Mehta", avatar: "RM", course: "BTech", semester: 1, section: "A", passwordChanged: true },
//   { id: 10, email: "student.bsc@university.edu", password: "student123", role: "student", name: "Priya Sharma", avatar: "PS", course: "BSc", semester: 1, section: "B", passwordChanged: true },
//   { id: 11, email: "student.bca@university.edu", password: "student123", role: "student", name: "Arjun Kumar", avatar: "AK", course: "BCA", semester: 2, section: "C", passwordChanged: true },
//   { id: 12, email: "director@university.edu", password: "director123", role: "director", name: "Prof. Rajesh Menon", avatar: "RM", school: "School of CSE", passwordChanged: true },
// ];

// // Courses, Semesters, Sections
// export const COURSES = ["BTech", "BSc", "BCA"];
// export const SEMESTERS = [1, 2];
// export const SECTIONS = ["A", "B", "C"];

// // Exam Types and Subject Types
// export const EXAM_TYPES = ["SEE", "Practical", "Seminar"];
// export const SUBJECT_TYPES = ["Core", "Major", "Minor"];

// // Workload Limits based on designation
// export const WORKLOAD_LIMITS = {
//   "Assistant Professor": 14,
//   "Associate Professor": 12,
//   "Professor": 10,
// };

// // Default Faculty Data
// export const DEFAULT_FACULTY = [
//   { 
//     id: 3, 
//     facultyId: "FAC001",
//     name: "Dr. Rahul Krishnan", 
//     avatar: "RK", 
//     dept: "CSE", 
//     designation: "Assistant Professor", 
//     specialization: "Data Structures, Algorithms, DBMS",
//     course: "BTech",
//     maxHours: 14,
//     assignedHours: 0,
//     remainingHours: 14,
//     preferences: [],
//     color: "#4361ee",
//     email: "rahul@university.edu"
//   },
//   { 
//     id: 4, 
//     facultyId: "FAC002",
//     name: "Dr. Anita Roy", 
//     avatar: "AR", 
//     dept: "CSE", 
//     designation: "Assistant Professor", 
//     specialization: "Operating Systems, Computer Networks",
//     course: "BSc",
//     maxHours: 14,
//     assignedHours: 0,
//     remainingHours: 14,
//     preferences: [],
//     color: "#06d6a0",
//     email: "anita@university.edu"
//   },
//   { 
//     id: 5, 
//     facultyId: "FAC003",
//     name: "Prof. Suresh Kumar", 
//     avatar: "SK", 
//     dept: "CSE", 
//     designation: "Professor", 
//     specialization: "Mathematics, Discrete Structures",
//     course: "BCA",
//     maxHours: 10,
//     assignedHours: 0,
//     remainingHours: 10,
//     preferences: [],
//     color: "#ffb703",
//     email: "suresh@university.edu"
//   },
//   { 
//     id: 6, 
//     facultyId: "FAC004",
//     name: "Dr. Priya Iyer", 
//     avatar: "PI", 
//     dept: "CSE", 
//     designation: "Associate Professor", 
//     specialization: "Machine Learning, Python, AI",
//     course: "BTech",
//     maxHours: 12,
//     assignedHours: 0,
//     remainingHours: 12,
//     preferences: [],
//     color: "#9d4edd",
//     email: "priya@university.edu"
//   },
//   { 
//     id: 7, 
//     facultyId: "FAC005",
//     name: "Dr. Vikram Singh", 
//     avatar: "VS", 
//     dept: "CSE", 
//     designation: "Assistant Professor", 
//     specialization: "Web Development, JavaScript, React",
//     course: "BSc",
//     maxHours: 14,
//     assignedHours: 0,
//     remainingHours: 14,
//     preferences: [],
//     color: "#e3646b",
//     email: "vikram@university.edu"
//   },
//   { 
//     id: 8, 
//     facultyId: "FAC006",
//     name: "Prof. Deepa Nair", 
//     avatar: "DN", 
//     dept: "CSE", 
//     designation: "Professor", 
//     specialization: "Software Engineering, Project Management",
//     course: "BCA",
//     maxHours: 10,
//     assignedHours: 0,
//     remainingHours: 10,
//     preferences: [],
//     color: "#6b705c",
//     email: "deepa@university.edu"
//   },
// ];

// // Default Subjects with Core, Major, Minor classification
// export const DEFAULT_SUBJECTS = [
//   // ========== BTECH SEMESTER 1 ==========
//   // Core Subjects
//   { 
//     id: "BT101", code: "BT101", name: "Data Structures", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BT102", code: "BT102", name: "Algorithms", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Theory", theoryCredits: 4, labCredits: 0,
//     theoryClassesPerWeek: 4, labPeriodsPerWeek: 0, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BT103", code: "BT103", name: "Database Management Systems", dept: "CSE", course: "BTech", semester: 1,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   // Major Subjects - BTech Sem 1
//   { 
//     id: "BT104", code: "BT104", name: "Advanced Data Structures", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BT105", code: "BT105", name: "Object Oriented Programming", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BTech Sem 1
//   { 
//     id: "BT106", code: "BT106", name: "Discrete Mathematics", dept: "CSE", course: "BTech", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },
//   { 
//     id: "BT107", code: "BT107", name: "Digital Logic Design", dept: "CSE", course: "BTech", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BTECH SEMESTER 2 ==========
//   // Core Subjects
//   { 
//     id: "BT201", code: "BT201", name: "Operating Systems", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BT202", code: "BT202", name: "Computer Networks", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   // Major Subjects - BTech Sem 2
//   { 
//     id: "BT203", code: "BT203", name: "Machine Learning", dept: "CSE", course: "BTech", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BT204", code: "BT204", name: "Web Development", dept: "CSE", course: "BTech", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 2, labCredits: 2,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BTech Sem 2
//   { 
//     id: "BT205", code: "BT205", name: "Software Engineering", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Seminar", subjectType: "Minor"
//   },
//   { 
//     id: "BT206", code: "BT206", name: "Cloud Computing", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BSC SEMESTER 1 ==========
//   // Core Subjects
//   { 
//     id: "BS101", code: "BS101", name: "Mathematics I", dept: "CSE", course: "BSc", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BS102", code: "BS102", name: "Programming Fundamentals", dept: "CSE", course: "BSc", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   // Major Subjects - BSc Sem 1
//   { 
//     id: "BS103", code: "BS103", name: "Discrete Mathematics", dept: "CSE", course: "BSc", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BS104", code: "BS104", name: "C Programming", dept: "CSE", course: "BSc", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 2, labCredits: 2,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BSc Sem 1
//   { 
//     id: "BS105", code: "BS105", name: "Digital Electronics", dept: "CSE", course: "BSc", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BSC SEMESTER 2 ==========
//   // Core Subjects
//   { 
//     id: "BS201", code: "BS201", name: "Data Analysis", dept: "CSE", course: "BSc", semester: 2,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   { 
//     id: "BS202", code: "BS202", name: "Web Technologies", dept: "CSE", course: "BSc", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   // Major Subjects - BSc Sem 2
//   { 
//     id: "BS203", code: "BS203", name: "Database Systems", dept: "CSE", course: "BSc", semester: 2,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BS204", code: "BS204", name: "Python Programming", dept: "CSE", course: "BSc", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 2, labCredits: 2,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BSc Sem 2
//   { 
//     id: "BS205", code: "BS205", name: "Computer Graphics", dept: "CSE", course: "BSc", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BCA SEMESTER 1 ==========
//   // Core Subjects
//   { 
//     id: "BC101", code: "BC101", name: "Introduction to Programming", dept: "CSE", course: "BCA", semester: 1,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   { 
//     id: "BC102", code: "BC102", name: "Computer Fundamentals", dept: "CSE", course: "BCA", semester: 1,
//     credits: 2, modules: 3, type: "Theory", theoryCredits: 2, labCredits: 0,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   // Major Subjects - BCA Sem 1
//   { 
//     id: "BC103", code: "BC103", name: "Mathematics for Computing", dept: "CSE", course: "BCA", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BC104", code: "BC104", name: "C Programming Lab", dept: "CSE", course: "BCA", semester: 1,
//     credits: 2, modules: 3, type: "Lab", theoryCredits: 0, labCredits: 2,
//     theoryClassesPerWeek: 0, labPeriodsPerWeek: 4, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BCA Sem 1
//   { 
//     id: "BC105", code: "BC105", name: "Office Automation", dept: "CSE", course: "BCA", semester: 1,
//     credits: 2, modules: 3, type: "Theory", theoryCredits: 2, labCredits: 0,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BCA SEMESTER 2 ==========
//   // Core Subjects
//   { 
//     id: "BC201", code: "BC201", name: "Object Oriented Programming", dept: "CSE", course: "BCA", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   { 
//     id: "BC202", code: "BC202", name: "Data Structures using C++", dept: "CSE", course: "BCA", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   // Major Subjects - BCA Sem 2
//   { 
//     id: "BC203", code: "BC203", name: "Software Engineering", dept: "CSE", course: "BCA", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Seminar", subjectType: "Major"
//   },
//   { 
//     id: "BC204", code: "BC204", name: "Database Management Systems", dept: "CSE", course: "BCA", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   // Minor Subjects - BCA Sem 2
//   { 
//     id: "BC205", code: "BC205", name: "Internet Technologies", dept: "CSE", course: "BCA", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },
//   { 
//     id: "BC206", code: "BC206", name: "Multimedia Systems", dept: "CSE", course: "BCA", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },
// ];

// // Default Subject Preferences
// export const DEFAULT_SUBJECT_PREFERENCES = [
//   { id: 1, facultyId: 3, facultyName: "Dr. Rahul Krishnan", avatar: "RK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 2, facultyId: 4, facultyName: "Dr. Anita Roy", avatar: "AR", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 3, facultyId: 5, facultyName: "Prof. Suresh Kumar", avatar: "SK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 4, facultyId: 6, facultyName: "Dr. Priya Iyer", avatar: "PI", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 5, facultyId: 7, facultyName: "Dr. Vikram Singh", avatar: "VS", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 6, facultyId: 8, facultyName: "Prof. Deepa Nair", avatar: "DN", status: "pending", submitted: false, feedback: "", preferences: [] },
// ];

// // Default Rooms
// export const DEFAULT_ROOMS = [
//   { id: "R001", name: "Hall 201", type: "Theory", capacity: 60 },
//   { id: "R002", name: "Hall 202", type: "Theory", capacity: 60 },
//   { id: "R003", name: "Hall 203", type: "Theory", capacity: 60 },
//   { id: "R004", name: "Hall 301", type: "Theory", capacity: 50 },
//   { id: "R005", name: "Hall 302", type: "Theory", capacity: 50 },
//   { id: "R006", name: "Hall 303", type: "Theory", capacity: 50 },
//   { id: "R007", name: "Lab 1", type: "Lab", capacity: 30 },
//   { id: "R008", name: "Lab 2", type: "Lab", capacity: 30 },
//   { id: "R009", name: "Lab 3", type: "Lab", capacity: 30 },
//   { id: "R010", name: "Lab 4", type: "Lab", capacity: 30 },
// ];

// // Default Timetable Configuration with Lunch Break
// export const DEFAULT_TIMETABLE_CONFIG = {
//   startTime: "09:10",
//   endTime: "15:50",
//   classDuration: 50,
//   breakDuration: 10,
//   lunchBreak: {
//     start: "12:30",
//     duration: 40,
//   },
//   days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
// };

// // Default Semester Details
// export const DEFAULT_SEMESTER_DETAILS = {
//   BTech: {
//     1: {
//       subjects: ["BT101", "BT102", "BT103", "BT104", "BT105", "BT106", "BT107"],
//       defaultFaculty: {
//         "BT101": 3, "BT102": 6, "BT103": 3, "BT104": 6, "BT105": 3, "BT106": 5, "BT107": 5
//       }
//     },
//     2: {
//       subjects: ["BT201", "BT202", "BT203", "BT204", "BT205", "BT206"],
//       defaultFaculty: {
//         "BT201": 6, "BT202": 3, "BT203": 6, "BT204": 3, "BT205": 5, "BT206": 5
//       }
//     }
//   },
//   BSc: {
//     1: {
//       subjects: ["BS101", "BS102", "BS103", "BS104", "BS105"],
//       defaultFaculty: {
//         "BS101": 5, "BS102": 4, "BS103": 5, "BS104": 4, "BS105": 7
//       }
//     },
//     2: {
//       subjects: ["BS201", "BS202", "BS203", "BS204", "BS205"],
//       defaultFaculty: {
//         "BS201": 7, "BS202": 7, "BS203": 4, "BS204": 4, "BS205": 7
//       }
//     }
//   },
//   BCA: {
//     1: {
//       subjects: ["BC101", "BC102", "BC103", "BC104", "BC105"],
//       defaultFaculty: {
//         "BC101": 8, "BC102": 5, "BC103": 8, "BC104": 8, "BC105": 5
//       }
//     },
//     2: {
//       subjects: ["BC201", "BC202", "BC203", "BC204", "BC205", "BC206"],
//       defaultFaculty: {
//         "BC201": 8, "BC202": 7, "BC203": 8, "BC204": 7, "BC205": 8, "BC206": 8
//       }
//     }
//   }
// };

// // Default Calendar Events
// export const DEFAULT_CALENDAR_EVENTS = [
//   { id: 1, title: "Semester Begins", date: "2025-01-10", type: "academic" },
//   { id: 2, title: "Mid-Semester Exams", date: "2025-03-01", type: "exam" },
//   { id: 3, title: "End Semester Exams", date: "2025-05-15", type: "exam" },
//   { id: 4, title: "Timetable Release", date: "2025-01-05", type: "admin" },
// ];

// // Default Form Status
// export const DEFAULT_FORM_STATUS = {
//   isFloated: false,
//   floatedDate: null,
//   floatedBy: null,
//   semester: "2025",
//   deadline: null
// };

// export const DEFAULT_CLASS_TEACHERS = {
//   BTech: {
//     1: { facultyId: null, assignedDate: null },
//     2: { facultyId: null, assignedDate: null }
//   },
//   BSc: {
//     1: { facultyId: null, assignedDate: null },
//     2: { facultyId: null, assignedDate: null }
//   },
//   BCA: {
//     1: { facultyId: null, assignedDate: null },
//     2: { facultyId: null, assignedDate: null }
//   }
// };

// export const DEFAULT_COURSE_LEADS = {
//   BTech: { facultyId: null, assignedDate: null },
//   BSc: { facultyId: null, assignedDate: null },
//   BCA: { facultyId: null, assignedDate: null }
// };

// // Storage Keys
// export const STORAGE_KEYS = {
//   FACULTY: 'acadplan_faculty',
//   SUBJECT_PREFERENCES: 'acadplan_subject_preferences',
//   SUBJECTS: 'acadplan_subjects',
//   COURSE_DETAILS: 'acadplan_course_details',
//   TIMETABLE: 'acadplan_timetable',
//   SYLLABUS_PROGRESS: 'acadplan_syllabus_progress',
//   SECTIONS: 'acadplan_sections',
//   ROOMS: 'acadplan_rooms',
//   TIMETABLE_CONFIG: 'acadplan_timetable_config',
//   SEMESTER_DETAILS: 'acadplan_semester_details',
//   FLAGGED_ISSUES: 'acadplan_flagged_issues',
//   STUDENT_PROGRESS: 'acadplan_student_progress',
//   DEAN_APPROVALS: 'acadplan_dean_approvals',
//   LEAVE_REQUESTS: 'acadplan_leave_requests',
//   CALENDAR_EVENTS: 'acadplan_calendar_events',
//   FORM_STATUS: 'acadplan_form_status',
//   PREFERENCE_SETTINGS: 'acadplan_preference_settings',
//   FACULTY_PREFERENCE_FORM: 'acadplan_faculty_preference_form',
//   FACULTY_SUBMISSIONS: 'acadplan_faculty_submissions',
//   CLASS_TEACHERS: 'acadplan_class_teachers',
//   COURSE_LEADS: 'acadplan_course_leads',
// };

// // src/data/mockData.js

// // Mock Users with passwordChanged flag
// export const MOCK_USERS = [
//   { id: 1, email: "dean@university.edu", password: "dean123", role: "admin", name: "Dr. Aravind Sharma", avatar: "AS", school: "Central Administration", passwordChanged: true },
//   { id: 2, email: "coordinator@university.edu", password: "coord123", role: "coordinator", name: "Prof. Meera Nair", avatar: "MN", school: "Timetable Office", passwordChanged: true },
//   { id: 3, email: "rahul@university.edu", password: "faculty123", role: "faculty", name: "Dr. Rahul Krishnan", avatar: "RK", school: "SoCSE", designation: "Assistant Professor", course: "BTech", email: "rahul@university.edu", passwordChanged: true },
//   { id: 4, email: "anita@university.edu", password: "faculty123", role: "faculty", name: "Dr. Anita Roy", avatar: "AR", school: "SoCSE", designation: "Assistant Professor", course: "BSc", email: "anita@university.edu", passwordChanged: true },
//   { id: 5, email: "suresh@university.edu", password: "faculty123", role: "faculty", name: "Prof. Suresh Kumar", avatar: "SK", school: "SoCSE", designation: "Professor", course: "BCA", email: "suresh@university.edu", passwordChanged: true },
//   { id: 6, email: "priya@university.edu", password: "faculty123", role: "faculty", name: "Dr. Priya Iyer", avatar: "PI", school: "SoCSE", designation: "Associate Professor", course: "BTech", email: "priya@university.edu", passwordChanged: true },
//   { id: 7, email: "vikram@university.edu", password: "faculty123", role: "faculty", name: "Dr. Vikram Singh", avatar: "VS", school: "SoCSE", designation: "Assistant Professor", course: "BSc", email: "vikram@university.edu", passwordChanged: true },
//   { id: 8, email: "deepa@university.edu", password: "faculty123", role: "faculty", name: "Prof. Deepa Nair", avatar: "DN", school: "SoCSE", designation: "Professor", course: "BCA", email: "deepa@university.edu", passwordChanged: true },
//   { id: 9, email: "student.btech@university.edu", password: "student123", role: "student", name: "Rohan Mehta", avatar: "RM", course: "BTech", semester: 1, section: "A", passwordChanged: true },
//   { id: 10, email: "student.bsc@university.edu", password: "student123", role: "student", name: "Priya Sharma", avatar: "PS", course: "BSc", semester: 1, section: "B", passwordChanged: true },
//   { id: 11, email: "student.bca@university.edu", password: "student123", role: "student", name: "Arjun Kumar", avatar: "AK", course: "BCA", semester: 2, section: "C", passwordChanged: true },
//   { id: 12, email: "director@university.edu", password: "director123", role: "director", name: "Prof. Rajesh Menon", avatar: "RM", school: "School of CSE", passwordChanged: true },
//   // EA (Executive Assistant) User
//   { id: 13, email: "ea@university.edu", password: "ea123", role: "ea", name: "Sarah Johnson", avatar: "SJ", school: "Dean's Office", passwordChanged: true },
//   { id: 14, email: "visiting@university.edu", password: "visiting123", role: "visiting_faculty", name: "Dr. James Wilson", avatar: "JW", school: "SoCSE", designation: "Visiting Professor", course: "BTech", passwordChanged: true },
// ];

// // Courses, Semesters, Sections
// export const COURSES = ["BTech", "BSc", "BCA"];
// export const SEMESTERS = [1, 2];
// export const SECTIONS = ["A", "B", "C"];

// // Exam Types and Subject Types
// export const EXAM_TYPES = ["SEE", "Practical", "Seminar"];
// export const SUBJECT_TYPES = ["Core", "Major", "Minor"];

// // Workload Limits based on designation
// export const WORKLOAD_LIMITS = {
//   "Assistant Professor": 14,
//   "Associate Professor": 12,
//   "Professor": 10,
// };

// // Default EA Permissions (Dean can modify these)
// export const DEFAULT_EA_PERMISSIONS = {
//   subjectApproval: false,      // Can approve/reject subjects
//   preferenceApproval: false,   // Can approve/reject faculty preferences
//   courseApproval: false,       // Can approve/reject course details
//   timetableGeneration: false,  // Can generate timetable
//   viewReports: false,           // Can view reports (read-only)
//   manageFaculty: false,        // Can manage faculty
//   viewAllData: false,           // Can view all data (read-only)
// };

// // Default Faculty Data
// export const DEFAULT_FACULTY = [
//   { 
//     id: 3, 
//     facultyId: "FAC001",
//     name: "Dr. Rahul Krishnan", 
//     avatar: "RK", 
//     dept: "CSE", 
//     designation: "Assistant Professor", 
//     specialization: "Data Structures, Algorithms, DBMS",
//     course: "BTech",
//     maxHours: 14,
//     assignedHours: 0,
//     remainingHours: 14,
//     preferences: [],
//     color: "#4361ee",
//     email: "rahul@university.edu"
//   },
//   { 
//     id: 4, 
//     facultyId: "FAC002",
//     name: "Dr. Anita Roy", 
//     avatar: "AR", 
//     dept: "CSE", 
//     designation: "Assistant Professor", 
//     specialization: "Operating Systems, Computer Networks",
//     course: "BSc",
//     maxHours: 14,
//     assignedHours: 0,
//     remainingHours: 14,
//     preferences: [],
//     color: "#06d6a0",
//     email: "anita@university.edu"
//   },
//   { 
//     id: 5, 
//     facultyId: "FAC003",
//     name: "Prof. Suresh Kumar", 
//     avatar: "SK", 
//     dept: "CSE", 
//     designation: "Professor", 
//     specialization: "Mathematics, Discrete Structures",
//     course: "BCA",
//     maxHours: 10,
//     assignedHours: 0,
//     remainingHours: 10,
//     preferences: [],
//     color: "#ffb703",
//     email: "suresh@university.edu"
//   },
//   { 
//     id: 6, 
//     facultyId: "FAC004",
//     name: "Dr. Priya Iyer", 
//     avatar: "PI", 
//     dept: "CSE", 
//     designation: "Associate Professor", 
//     specialization: "Machine Learning, Python, AI",
//     course: "BTech",
//     maxHours: 12,
//     assignedHours: 0,
//     remainingHours: 12,
//     preferences: [],
//     color: "#9d4edd",
//     email: "priya@university.edu"
//   },
//   { 
//     id: 7, 
//     facultyId: "FAC005",
//     name: "Dr. Vikram Singh", 
//     avatar: "VS", 
//     dept: "CSE", 
//     designation: "Assistant Professor", 
//     specialization: "Web Development, JavaScript, React",
//     course: "BSc",
//     maxHours: 14,
//     assignedHours: 0,
//     remainingHours: 14,
//     preferences: [],
//     color: "#e3646b",
//     email: "vikram@university.edu"
//   },
//   { 
//     id: 8, 
//     facultyId: "FAC006",
//     name: "Prof. Deepa Nair", 
//     avatar: "DN", 
//     dept: "CSE", 
//     designation: "Professor", 
//     specialization: "Software Engineering, Project Management",
//     course: "BCA",
//     maxHours: 10,
//     assignedHours: 0,
//     remainingHours: 10,
//     preferences: [],
//     color: "#6b705c",
//     email: "deepa@university.edu"
//   },
//   { 
//     id: 14, 
//     facultyId: "FAC007",
//     name: "Dr. James Wilson", 
//     avatar: "JW", 
//     dept: "CSE", 
//     designation: "Visiting Professor", 
//     specialization: "Cloud Computing, Distributed Systems",
//     course: "BTech",
//     maxHours: 8,
//     assignedHours: 0,
//     remainingHours: 8,
//     preferences: [],
//     color: "#10b981",
//     email: "visiting@university.edu"
//   },
// ];

// // Default Subjects with Core, Major, Minor classification
// export const DEFAULT_SUBJECTS = [
//   // ========== BTECH SEMESTER 1 ==========
//   // Core Subjects
//   { 
//     id: "BT101", code: "BT101", name: "Data Structures", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BT102", code: "BT102", name: "Algorithms", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Theory", theoryCredits: 4, labCredits: 0,
//     theoryClassesPerWeek: 4, labPeriodsPerWeek: 0, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BT103", code: "BT103", name: "Database Management Systems", dept: "CSE", course: "BTech", semester: 1,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   // Major Subjects - BTech Sem 1
//   { 
//     id: "BT104", code: "BT104", name: "Advanced Data Structures", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BT105", code: "BT105", name: "Object Oriented Programming", dept: "CSE", course: "BTech", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BTech Sem 1
//   { 
//     id: "BT106", code: "BT106", name: "Discrete Mathematics", dept: "CSE", course: "BTech", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },
//   { 
//     id: "BT107", code: "BT107", name: "Digital Logic Design", dept: "CSE", course: "BTech", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BTECH SEMESTER 2 ==========
//   // Core Subjects
//   { 
//     id: "BT201", code: "BT201", name: "Operating Systems", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BT202", code: "BT202", name: "Computer Networks", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   // Major Subjects - BTech Sem 2
//   { 
//     id: "BT203", code: "BT203", name: "Machine Learning", dept: "CSE", course: "BTech", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BT204", code: "BT204", name: "Web Development", dept: "CSE", course: "BTech", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 2, labCredits: 2,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BTech Sem 2
//   { 
//     id: "BT205", code: "BT205", name: "Software Engineering", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Seminar", subjectType: "Minor"
//   },
//   { 
//     id: "BT206", code: "BT206", name: "Cloud Computing", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BSC SEMESTER 1 ==========
//   // Core Subjects
//   { 
//     id: "BS101", code: "BS101", name: "Mathematics I", dept: "CSE", course: "BSc", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   { 
//     id: "BS102", code: "BS102", name: "Programming Fundamentals", dept: "CSE", course: "BSc", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   // Major Subjects - BSc Sem 1
//   { 
//     id: "BS103", code: "BS103", name: "Discrete Mathematics", dept: "CSE", course: "BSc", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BS104", code: "BS104", name: "C Programming", dept: "CSE", course: "BSc", semester: 1,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 2, labCredits: 2,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BSc Sem 1
//   { 
//     id: "BS105", code: "BS105", name: "Digital Electronics", dept: "CSE", course: "BSc", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BSC SEMESTER 2 ==========
//   // Core Subjects
//   { 
//     id: "BS201", code: "BS201", name: "Data Analysis", dept: "CSE", course: "BSc", semester: 2,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   { 
//     id: "BS202", code: "BS202", name: "Web Technologies", dept: "CSE", course: "BSc", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   // Major Subjects - BSc Sem 2
//   { 
//     id: "BS203", code: "BS203", name: "Database Systems", dept: "CSE", course: "BSc", semester: 2,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BS204", code: "BS204", name: "Python Programming", dept: "CSE", course: "BSc", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 2, labCredits: 2,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BSc Sem 2
//   { 
//     id: "BS205", code: "BS205", name: "Computer Graphics", dept: "CSE", course: "BSc", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BCA SEMESTER 1 ==========
//   // Core Subjects
//   { 
//     id: "BC101", code: "BC101", name: "Introduction to Programming", dept: "CSE", course: "BCA", semester: 1,
//     credits: 3, modules: 4, type: "Both", theoryCredits: 2, labCredits: 1,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   { 
//     id: "BC102", code: "BC102", name: "Computer Fundamentals", dept: "CSE", course: "BCA", semester: 1,
//     credits: 2, modules: 3, type: "Theory", theoryCredits: 2, labCredits: 0,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Core"
//   },
//   // Major Subjects - BCA Sem 1
//   { 
//     id: "BC103", code: "BC103", name: "Mathematics for Computing", dept: "CSE", course: "BCA", semester: 1,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   { 
//     id: "BC104", code: "BC104", name: "C Programming Lab", dept: "CSE", course: "BCA", semester: 1,
//     credits: 2, modules: 3, type: "Lab", theoryCredits: 0, labCredits: 2,
//     theoryClassesPerWeek: 0, labPeriodsPerWeek: 4, totalWeeklyClasses: 4,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Major"
//   },
//   // Minor Subjects - BCA Sem 1
//   { 
//     id: "BC105", code: "BC105", name: "Office Automation", dept: "CSE", course: "BCA", semester: 1,
//     credits: 2, modules: 3, type: "Theory", theoryCredits: 2, labCredits: 0,
//     theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },

//   // ========== BCA SEMESTER 2 ==========
//   // Core Subjects
//   { 
//     id: "BC201", code: "BC201", name: "Object Oriented Programming", dept: "CSE", course: "BCA", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   { 
//     id: "BC202", code: "BC202", name: "Data Structures using C++", dept: "CSE", course: "BCA", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Practical", subjectType: "Core"
//   },
//   // Major Subjects - BCA Sem 2
//   { 
//     id: "BC203", code: "BC203", name: "Software Engineering", dept: "CSE", course: "BCA", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "Seminar", subjectType: "Major"
//   },
//   { 
//     id: "BC204", code: "BC204", name: "Database Management Systems", dept: "CSE", course: "BCA", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryCredits: 3, labCredits: 1,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Major"
//   },
//   // Minor Subjects - BCA Sem 2
//   { 
//     id: "BC205", code: "BC205", name: "Internet Technologies", dept: "CSE", course: "BCA", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },
//   { 
//     id: "BC206", code: "BC206", name: "Multimedia Systems", dept: "CSE", course: "BCA", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryCredits: 3, labCredits: 0,
//     theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3,
//     approvalStatus: "pending", approvedBy: "dean", approvedDate: new Date().toISOString(),
//     examType: "SEE", subjectType: "Minor"
//   },
// ];

// // Default Subject Preferences
// export const DEFAULT_SUBJECT_PREFERENCES = [
//   { id: 1, facultyId: 3, facultyName: "Dr. Rahul Krishnan", avatar: "RK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 2, facultyId: 4, facultyName: "Dr. Anita Roy", avatar: "AR", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 3, facultyId: 5, facultyName: "Prof. Suresh Kumar", avatar: "SK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 4, facultyId: 6, facultyName: "Dr. Priya Iyer", avatar: "PI", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 5, facultyId: 7, facultyName: "Dr. Vikram Singh", avatar: "VS", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 6, facultyId: 8, facultyName: "Prof. Deepa Nair", avatar: "DN", status: "pending", submitted: false, feedback: "", preferences: [] },
// ];

// // Default Rooms
// export const DEFAULT_ROOMS = [
//   { id: "R001", name: "Hall 201", type: "Theory", capacity: 60 },
//   { id: "R002", name: "Hall 202", type: "Theory", capacity: 60 },
//   { id: "R003", name: "Hall 203", type: "Theory", capacity: 60 },
//   { id: "R004", name: "Hall 301", type: "Theory", capacity: 50 },
//   { id: "R005", name: "Hall 302", type: "Theory", capacity: 50 },
//   { id: "R006", name: "Hall 303", type: "Theory", capacity: 50 },
//   { id: "R007", name: "Lab 1", type: "Lab", capacity: 30 },
//   { id: "R008", name: "Lab 2", type: "Lab", capacity: 30 },
//   { id: "R009", name: "Lab 3", type: "Lab", capacity: 30 },
//   { id: "R010", name: "Lab 4", type: "Lab", capacity: 30 },
// ];

// // Default Timetable Configuration with Lunch Break
// export const DEFAULT_TIMETABLE_CONFIG = {
//   startTime: "09:10",
//   endTime: "15:50",
//   classDuration: 50,
//   breakDuration: 10,
//   lunchBreak: {
//     start: "12:30",
//     duration: 40,
//   },
//   days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
// };

// // Default Semester Details
// export const DEFAULT_SEMESTER_DETAILS = {
//   BTech: {
//     1: {
//       subjects: ["BT101", "BT102", "BT103", "BT104", "BT105", "BT106", "BT107"],
//       defaultFaculty: {
//         "BT101": 3, "BT102": 6, "BT103": 3, "BT104": 6, "BT105": 3, "BT106": 5, "BT107": 5
//       }
//     },
//     2: {
//       subjects: ["BT201", "BT202", "BT203", "BT204", "BT205", "BT206"],
//       defaultFaculty: {
//         "BT201": 6, "BT202": 3, "BT203": 6, "BT204": 3, "BT205": 5, "BT206": 5
//       }
//     }
//   },
//   BSc: {
//     1: {
//       subjects: ["BS101", "BS102", "BS103", "BS104", "BS105"],
//       defaultFaculty: {
//         "BS101": 5, "BS102": 4, "BS103": 5, "BS104": 4, "BS105": 7
//       }
//     },
//     2: {
//       subjects: ["BS201", "BS202", "BS203", "BS204", "BS205"],
//       defaultFaculty: {
//         "BS201": 7, "BS202": 7, "BS203": 4, "BS204": 4, "BS205": 7
//       }
//     }
//   },
//   BCA: {
//     1: {
//       subjects: ["BC101", "BC102", "BC103", "BC104", "BC105"],
//       defaultFaculty: {
//         "BC101": 8, "BC102": 5, "BC103": 8, "BC104": 8, "BC105": 5
//       }
//     },
//     2: {
//       subjects: ["BC201", "BC202", "BC203", "BC204", "BC205", "BC206"],
//       defaultFaculty: {
//         "BC201": 8, "BC202": 7, "BC203": 8, "BC204": 7, "BC205": 8, "BC206": 8
//       }
//     }
//   }
// };

// // Default Calendar Events
// export const DEFAULT_CALENDAR_EVENTS = [
//   { id: 1, title: "Semester Begins", date: "2025-01-10", type: "academic" },
//   { id: 2, title: "Mid-Semester Exams", date: "2025-03-01", type: "exam" },
//   { id: 3, title: "End Semester Exams", date: "2025-05-15", type: "exam" },
//   { id: 4, title: "Timetable Release", date: "2025-01-05", type: "admin" },
// ];

// // Default Form Status
// export const DEFAULT_FORM_STATUS = {
//   isFloated: false,
//   floatedDate: null,
//   floatedBy: null,
//   semester: "2025",
//   deadline: null
// };

// // Default Class Teachers
// export const DEFAULT_CLASS_TEACHERS = {
//   BTech: {
//     1: { facultyId: null, assignedDate: null },
//     2: { facultyId: null, assignedDate: null }
//   },
//   BSc: {
//     1: { facultyId: null, assignedDate: null },
//     2: { facultyId: null, assignedDate: null }
//   },
//   BCA: {
//     1: { facultyId: null, assignedDate: null },
//     2: { facultyId: null, assignedDate: null }
//   }
// };

// // Default Course Leads
// export const DEFAULT_COURSE_LEADS = {
//   BTech: { facultyId: null, assignedDate: null },
//   BSc: { facultyId: null, assignedDate: null },
//   BCA: { facultyId: null, assignedDate: null }
// };

// export const DEFAULT_VISITING_FACULTY_PERMISSIONS = {
//   canViewTimetable: true,
//   canViewSyllabus: true,
//   canUpdateSyllabus: false,
//   canViewProfile: true,
//   canRequestLeave: true,
//   canViewStudents: false,
//   canSubmitGrades: false,
//   canAccessPreferences: false,
//   canAccessCourseDetails: false,
//   canRaiseIssues: true,
//   maxHoursPerWeek: 8
// };

// // Storage Keys
// export const STORAGE_KEYS = {
//   FACULTY: 'acadplan_faculty',
//   SUBJECT_PREFERENCES: 'acadplan_subject_preferences',
//   SUBJECTS: 'acadplan_subjects',
//   COURSE_DETAILS: 'acadplan_course_details',
//   TIMETABLE: 'acadplan_timetable',
//   SYLLABUS_PROGRESS: 'acadplan_syllabus_progress',
//   SECTIONS: 'acadplan_sections',
//   ROOMS: 'acadplan_rooms',
//   TIMETABLE_CONFIG: 'acadplan_timetable_config',
//   SEMESTER_DETAILS: 'acadplan_semester_details',
//   FLAGGED_ISSUES: 'acadplan_flagged_issues',
//   STUDENT_PROGRESS: 'acadplan_student_progress',
//   DEAN_APPROVALS: 'acadplan_dean_approvals',
//   LEAVE_REQUESTS: 'acadplan_leave_requests',
//   CALENDAR_EVENTS: 'acadplan_calendar_events',
//   FORM_STATUS: 'acadplan_form_status',
//   PREFERENCE_SETTINGS: 'acadplan_preference_settings',
//   FACULTY_PREFERENCE_FORM: 'acadplan_faculty_preference_form',
//   FACULTY_SUBMISSIONS: 'acadplan_faculty_submissions',
//   CLASS_TEACHERS: 'acadplan_class_teachers',
//   COURSE_LEADS: 'acadplan_course_leads',
//   APPOINTMENTS: 'acadplan_appointments',
//   EA_PERMISSIONS: 'acadplan_ea_permissions',
//   MOCK_USERS: 'acadplan_mock_users',
//   VISITING_FACULTY_PERMISSIONS: 'acadplan_visiting_faculty_permissions',
//   LEAVE_REQUESTS: 'acadplan_leave_requests',
//   LEAVE_SUBSTITUTES: 'acadplan_leave_substitutes',
// };

// src/data/mockData.js

// // Mock Users with passwordChanged flag
// export const MOCK_USERS = [
//   { id: 1, email: "dean@university.edu", password: "dean123", role: "admin", name: "Dr. Aravind Sharma", avatar: "AS", school: "Central Administration", passwordChanged: true },
//   { id: 2, email: "coordinator@university.edu", password: "coord123", role: "coordinator", name: "Prof. Meera Nair", avatar: "MN", school: "Timetable Office", passwordChanged: true },
//   // BTech Faculty (8 faculty)
//   { id: 3, email: "rahul@university.edu", password: "faculty123", role: "faculty", name: "Dr. Rahul Krishnan", avatar: "RK", school: "SoCSE", designation: "Professor", course: "BTech", passwordChanged: true },
//   { id: 4, email: "priya@university.edu", password: "faculty123", role: "faculty", name: "Dr. Priya Iyer", avatar: "PI", school: "SoCSE", designation: "Professor", course: "BTech", passwordChanged: true },
//   { id: 5, email: "amit@university.edu", password: "faculty123", role: "faculty", name: "Dr. Amit Sharma", avatar: "AS", school: "SoCSE", designation: "Associate Professor", course: "BTech", passwordChanged: true },
//   { id: 6, email: "neha@university.edu", password: "faculty123", role: "faculty", name: "Dr. Neha Gupta", avatar: "NG", school: "SoCSE", designation: "Associate Professor", course: "BTech", passwordChanged: true },
//   { id: 7, email: "vikram@university.edu", password: "faculty123", role: "faculty", name: "Dr. Vikram Singh", avatar: "VS", school: "SoCSE", designation: "Assistant Professor", course: "BTech", passwordChanged: true },
//   { id: 8, email: "anita@university.edu", password: "faculty123", role: "faculty", name: "Dr. Anita Roy", avatar: "AR", school: "SoCSE", designation: "Assistant Professor", course: "BTech", passwordChanged: true },
//   { id: 9, email: "sanjay@university.edu", password: "faculty123", role: "faculty", name: "Dr. Sanjay Mehta", avatar: "SM", school: "SoCSE", designation: "Assistant Professor", course: "BTech", passwordChanged: true },
//   { id: 10, email: "pooja@university.edu", password: "faculty123", role: "faculty", name: "Dr. Pooja Reddy", avatar: "PR", school: "SoCSE", designation: "Assistant Professor", course: "BTech", passwordChanged: true },
//   // BSc Faculty (6 faculty)
//   { id: 11, email: "suresh@university.edu", password: "faculty123", role: "faculty", name: "Prof. Suresh Kumar", avatar: "SK", school: "SoCSE", designation: "Professor", course: "BSc", passwordChanged: true },
//   { id: 12, email: "deepa@university.edu", password: "faculty123", role: "faculty", name: "Prof. Deepa Nair", avatar: "DN", school: "SoCSE", designation: "Professor", course: "BSc", passwordChanged: true },
//   { id: 13, email: "rajesh@university.edu", password: "faculty123", role: "faculty", name: "Dr. Rajesh Kumar", avatar: "RK", school: "SoCSE", designation: "Associate Professor", course: "BSc", passwordChanged: true },
//   { id: 14, email: "kavita@university.edu", password: "faculty123", role: "faculty", name: "Dr. Kavita Joshi", avatar: "KJ", school: "SoCSE", designation: "Assistant Professor", course: "BSc", passwordChanged: true },
//   { id: 15, email: "manoj@university.edu", password: "faculty123", role: "faculty", name: "Dr. Manoj Tiwari", avatar: "MT", school: "SoCSE", designation: "Assistant Professor", course: "BSc", passwordChanged: true },
//   { id: 16, email: "swati@university.edu", password: "faculty123", role: "faculty", name: "Dr. Swati Desai", avatar: "SD", school: "SoCSE", designation: "Assistant Professor", course: "BSc", passwordChanged: true },
//   // BCA Faculty (6 faculty)
//   { id: 17, email: "alok@university.edu", password: "faculty123", role: "faculty", name: "Dr. Alok Mishra", avatar: "AM", school: "SoCSE", designation: "Professor", course: "BCA", passwordChanged: true },
//   { id: 18, email: "rekha@university.edu", password: "faculty123", role: "faculty", name: "Dr. Reha Verma", avatar: "RV", school: "SoCSE", designation: "Associate Professor", course: "BCA", passwordChanged: true },
//   { id: 19, email: "naveen@university.edu", password: "faculty123", role: "faculty", name: "Dr. Naveen Bhatia", avatar: "NB", school: "SoCSE", designation: "Assistant Professor", course: "BCA", passwordChanged: true },
//   { id: 20, email: "monica@university.edu", password: "faculty123", role: "faculty", name: "Dr. Monica Sethi", avatar: "MS", school: "SoCSE", designation: "Assistant Professor", course: "BCA", passwordChanged: true },
//   { id: 21, email: "tarun@university.edu", password: "faculty123", role: "faculty", name: "Dr. Tarun Kapoor", avatar: "TK", school: "SoCSE", designation: "Assistant Professor", course: "BCA", passwordChanged: true },
//   { id: 22, email: "divya@university.edu", password: "faculty123", role: "faculty", name: "Dr. Divya Malhotra", avatar: "DM", school: "SoCSE", designation: "Assistant Professor", course: "BCA", passwordChanged: true },
//   // Students
//   { id: 23, email: "student.btech@university.edu", password: "student123", role: "student", name: "Rohan Mehta", avatar: "RM", course: "BTech", semester: 1, section: "A", passwordChanged: true },
//   { id: 24, email: "student.bsc@university.edu", password: "student123", role: "student", name: "Priya Sharma", avatar: "PS", course: "BSc", semester: 1, section: "B", passwordChanged: true },
//   { id: 25, email: "student.bca@university.edu", password: "student123", role: "student", name: "Arjun Kumar", avatar: "AK", course: "BCA", semester: 2, section: "C", passwordChanged: true },
//   // Director
//   { id: 26, email: "director@university.edu", password: "director123", role: "director", name: "Prof. Rajesh Menon", avatar: "RM", school: "School of CSE", passwordChanged: true },
//   // EA
//   { id: 27, email: "ea@university.edu", password: "ea123", role: "ea", name: "Sarah Johnson", avatar: "SJ", school: "Dean's Office", passwordChanged: true },
//   // Visiting Faculty
//   { id: 28, email: "visiting@university.edu", password: "visiting123", role: "visiting_faculty", name: "Dr. James Wilson", avatar: "JW", school: "SoCSE", designation: "Visiting Professor", course: "BTech", passwordChanged: true },
// ];

// // Courses, Semesters, Sections
// export const COURSES = ["BTech", "BSc", "BCA"];
// export const SEMESTERS = [1, 2];
// export const SECTIONS = ["A", "B", "C"];

// // Exam Types and Subject Types
// export const EXAM_TYPES = ["SEE", "Practical", "Seminar"];
// export const SUBJECT_TYPES = ["Core", "Major", "Minor"];

// // Workload Limits based on designation
// export const WORKLOAD_LIMITS = {
//   "Assistant Professor": 14,
//   "Associate Professor": 12,
//   "Professor": 10,
// };

// // Default Faculty Data - Balanced for all courses
// export const DEFAULT_FACULTY = [
//   // BTech Faculty (8 faculty - 94 hours total)
//   { id: 3, facultyId: "FAC001", name: "Dr. Rahul Krishnan", avatar: "RK", dept: "CSE", designation: "Professor", specialization: "Data Structures, Algorithms", course: "BTech", maxHours: 10, assignedHours: 0, remainingHours: 10, preferences: [], color: "#4361ee", email: "rahul@university.edu" },
//   { id: 4, facultyId: "FAC002", name: "Dr. Priya Iyer", avatar: "PI", dept: "CSE", designation: "Professor", specialization: "Machine Learning, AI", course: "BTech", maxHours: 10, assignedHours: 0, remainingHours: 10, preferences: [], color: "#9d4edd", email: "priya@university.edu" },
//   { id: 5, facultyId: "FAC003", name: "Dr. Amit Sharma", avatar: "AS", dept: "CSE", designation: "Associate Professor", specialization: "DBMS, OS", course: "BTech", maxHours: 12, assignedHours: 0, remainingHours: 12, preferences: [], color: "#06d6a0", email: "amit@university.edu" },
//   { id: 6, facultyId: "FAC004", name: "Dr. Neha Gupta", avatar: "NG", dept: "CSE", designation: "Associate Professor", specialization: "Computer Networks, Security", course: "BTech", maxHours: 12, assignedHours: 0, remainingHours: 12, preferences: [], color: "#ffb703", email: "neha@university.edu" },
//   { id: 7, facultyId: "FAC005", name: "Dr. Vikram Singh", avatar: "VS", dept: "CSE", designation: "Assistant Professor", specialization: "Web Development, React", course: "BTech", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#e3646b", email: "vikram@university.edu" },
//   { id: 8, facultyId: "FAC006", name: "Dr. Anita Roy", avatar: "AR", dept: "CSE", designation: "Assistant Professor", specialization: "Python, Data Science", course: "BTech", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#6b705c", email: "anita@university.edu" },
//   { id: 9, facultyId: "FAC007", name: "Dr. Sanjay Mehta", avatar: "SM", dept: "CSE", designation: "Assistant Professor", specialization: "Cloud Computing, DevOps", course: "BTech", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#118ab2", email: "sanjay@university.edu" },
//   { id: 10, facultyId: "FAC008", name: "Dr. Pooja Reddy", avatar: "PR", dept: "CSE", designation: "Assistant Professor", specialization: "Software Engineering, Testing", course: "BTech", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#ef476f", email: "pooja@university.edu" },
  
//   // BSc Faculty (6 faculty - 74 hours total)
//   { id: 11, facultyId: "FAC009", name: "Prof. Suresh Kumar", avatar: "SK", dept: "CSE", designation: "Professor", specialization: "Mathematics, Discrete Structures", course: "BSc", maxHours: 10, assignedHours: 0, remainingHours: 10, preferences: [], color: "#ffb703", email: "suresh@university.edu" },
//   { id: 12, facultyId: "FAC010", name: "Prof. Deepa Nair", avatar: "DN", dept: "CSE", designation: "Professor", specialization: "Programming Fundamentals, C", course: "BSc", maxHours: 10, assignedHours: 0, remainingHours: 10, preferences: [], color: "#6b705c", email: "deepa@university.edu" },
//   { id: 13, facultyId: "FAC011", name: "Dr. Rajesh Kumar", avatar: "RK", dept: "CSE", designation: "Associate Professor", specialization: "Database Systems, SQL", course: "BSc", maxHours: 12, assignedHours: 0, remainingHours: 12, preferences: [], color: "#9d4edd", email: "rajesh@university.edu" },
//   { id: 14, facultyId: "FAC012", name: "Dr. Kavita Joshi", avatar: "KJ", dept: "CSE", designation: "Assistant Professor", specialization: "Web Technologies, HTML/CSS", course: "BSc", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#06d6a0", email: "kavita@university.edu" },
//   { id: 15, facultyId: "FAC013", name: "Dr. Manoj Tiwari", avatar: "MT", dept: "CSE", designation: "Assistant Professor", specialization: "Data Analysis, Python", course: "BSc", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#e3646b", email: "manoj@university.edu" },
//   { id: 16, facultyId: "FAC014", name: "Dr. Swati Desai", avatar: "SD", dept: "CSE", designation: "Assistant Professor", specialization: "Computer Graphics, Multimedia", course: "BSc", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#118ab2", email: "swati@university.edu" },
  
//   // BCA Faculty (6 faculty - 74 hours total)
//   { id: 17, facultyId: "FAC015", name: "Dr. Alok Mishra", avatar: "AM", dept: "CSE", designation: "Professor", specialization: "Object Oriented Programming, C++", course: "BCA", maxHours: 10, assignedHours: 0, remainingHours: 10, preferences: [], color: "#4361ee", email: "alok@university.edu" },
//   { id: 18, facultyId: "FAC016", name: "Dr. Rekha Verma", avatar: "RV", dept: "CSE", designation: "Associate Professor", specialization: "Data Structures, Algorithms", course: "BCA", maxHours: 12, assignedHours: 0, remainingHours: 12, preferences: [], color: "#ffb703", email: "rekha@university.edu" },
//   { id: 19, facultyId: "FAC017", name: "Dr. Naveen Bhatia", avatar: "NB", dept: "CSE", designation: "Assistant Professor", specialization: "Software Engineering, Testing", course: "BCA", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#9d4edd", email: "naveen@university.edu" },
//   { id: 20, facultyId: "FAC018", name: "Dr. Monica Sethi", avatar: "MS", dept: "CSE", designation: "Assistant Professor", specialization: "Database Management, SQL", course: "BCA", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#06d6a0", email: "monica@university.edu" },
//   { id: 21, facultyId: "FAC019", name: "Dr. Tarun Kapoor", avatar: "TK", dept: "CSE", designation: "Assistant Professor", specialization: "Internet Technologies, Web Dev", course: "BCA", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#e3646b", email: "tarun@university.edu" },
//   { id: 22, facultyId: "FAC020", name: "Dr. Divya Malhotra", avatar: "DM", dept: "CSE", designation: "Assistant Professor", specialization: "Multimedia Systems, Graphics", course: "BCA", maxHours: 14, assignedHours: 0, remainingHours: 14, preferences: [], color: "#118ab2", email: "divya@university.edu" },
// ];

// // Default Subjects - Balanced for each course
// export const DEFAULT_SUBJECTS = [
//   // ========== BTECH (16 subjects - 8 per semester) ==========
//   // Semester 1 - Core (4), Major (2), Minor (2)
//   { id: "BT101", code: "BT101", name: "Data Structures", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT102", code: "BT102", name: "Algorithms", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Theory", theoryClassesPerWeek: 4, labPeriodsPerWeek: 0, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT103", code: "BT103", name: "Database Management Systems", dept: "CSE", course: "BTech", semester: 1, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT104", code: "BT104", name: "Object Oriented Programming", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BT105", code: "BT105", name: "Advanced Data Structures", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BT106", code: "BT106", name: "Machine Learning Basics", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BT107", code: "BT107", name: "Discrete Mathematics", dept: "CSE", course: "BTech", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BT108", code: "BT108", name: "Digital Logic Design", dept: "CSE", course: "BTech", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
  
//   // Semester 2 - Core (4), Major (2), Minor (2)
//   { id: "BT201", code: "BT201", name: "Operating Systems", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT202", code: "BT202", name: "Computer Networks", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT203", code: "BT203", name: "Software Engineering", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "Seminar", subjectType: "Core" },
//   { id: "BT204", code: "BT204", name: "Web Development", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BT205", code: "BT205", name: "Cloud Computing", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BT206", code: "BT206", name: "Artificial Intelligence", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BT207", code: "BT207", name: "Cyber Security", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BT208", code: "BT208", name: "Mobile App Development", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Minor" },

//   // ========== BSC (14 subjects - 7 per semester) ==========
//   // Semester 1 - Core (3), Major (2), Minor (2)
//   { id: "BS101", code: "BS101", name: "Mathematics I", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BS102", code: "BS102", name: "Programming Fundamentals", dept: "CSE", course: "BSc", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BS103", code: "BS103", name: "Digital Electronics", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BS104", code: "BS104", name: "C Programming", dept: "CSE", course: "BSc", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BS105", code: "BS105", name: "Discrete Mathematics", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BS106", code: "BS106", name: "Computer Organization", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BS107", code: "BS107", name: "Office Automation", dept: "CSE", course: "BSc", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
  
//   // Semester 2 - Core (3), Major (2), Minor (2)
//   { id: "BS201", code: "BS201", name: "Data Analysis", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BS202", code: "BS202", name: "Web Technologies", dept: "CSE", course: "BSc", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BS203", code: "BS203", name: "Database Systems", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BS204", code: "BS204", name: "Python Programming", dept: "CSE", course: "BSc", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BS205", code: "BS205", name: "Computer Graphics", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BS206", code: "BS206", name: "Internet of Things", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BS207", code: "BS207", name: "Multimedia Systems", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },

//   // ========== BCA (14 subjects - 7 per semester) ==========
//   // Semester 1 - Core (3), Major (2), Minor (2)
//   { id: "BC101", code: "BC101", name: "Introduction to Programming", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BC102", code: "BC102", name: "Computer Fundamentals", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BC103", code: "BC103", name: "Mathematics for Computing", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BC104", code: "BC104", name: "C Programming Lab", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Lab", theoryClassesPerWeek: 0, labPeriodsPerWeek: 4, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BC105", code: "BC105", name: "Digital Logic", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BC106", code: "BC106", name: "Office Automation Tools", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BC107", code: "BC107", name: "Communication Skills", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "Seminar", subjectType: "Minor" },
  
//   // Semester 2 - Core (3), Major (2), Minor (2)
//   { id: "BC201", code: "BC201", name: "Object Oriented Programming", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BC202", code: "BC202", name: "Data Structures using C++", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BC203", code: "BC203", name: "Software Engineering", dept: "CSE", course: "BCA", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "Seminar", subjectType: "Core" },
//   { id: "BC204", code: "BC204", name: "Database Management Systems", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BC205", code: "BC205", name: "Internet Technologies", dept: "CSE", course: "BCA", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BC206", code: "BC206", name: "Multimedia Systems", dept: "CSE", course: "BCA", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BC207", code: "BC207", name: "Web Design Lab", dept: "CSE", course: "BCA", semester: 2, credits: 2, modules: 3, type: "Lab", theoryClassesPerWeek: 0, labPeriodsPerWeek: 4, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Minor" },
// ];

// // Default Subject Preferences
// export const DEFAULT_SUBJECT_PREFERENCES = [
//   { id: 1, facultyId: 3, facultyName: "Dr. Rahul Krishnan", avatar: "RK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 2, facultyId: 4, facultyName: "Dr. Priya Iyer", avatar: "PI", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 3, facultyId: 5, facultyName: "Dr. Amit Sharma", avatar: "AS", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 4, facultyId: 6, facultyName: "Dr. Neha Gupta", avatar: "NG", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 5, facultyId: 7, facultyName: "Dr. Vikram Singh", avatar: "VS", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 6, facultyId: 8, facultyName: "Dr. Anita Roy", avatar: "AR", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 7, facultyId: 9, facultyName: "Dr. Sanjay Mehta", avatar: "SM", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 8, facultyId: 10, facultyName: "Dr. Pooja Reddy", avatar: "PR", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 9, facultyId: 11, facultyName: "Prof. Suresh Kumar", avatar: "SK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 10, facultyId: 12, facultyName: "Prof. Deepa Nair", avatar: "DN", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 11, facultyId: 13, facultyName: "Dr. Rajesh Kumar", avatar: "RK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 12, facultyId: 14, facultyName: "Dr. Kavita Joshi", avatar: "KJ", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 13, facultyId: 15, facultyName: "Dr. Manoj Tiwari", avatar: "MT", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 14, facultyId: 16, facultyName: "Dr. Swati Desai", avatar: "SD", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 15, facultyId: 17, facultyName: "Dr. Alok Mishra", avatar: "AM", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 16, facultyId: 18, facultyName: "Dr. Rekha Verma", avatar: "RV", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 17, facultyId: 19, facultyName: "Dr. Naveen Bhatia", avatar: "NB", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 18, facultyId: 20, facultyName: "Dr. Monica Sethi", avatar: "MS", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 19, facultyId: 21, facultyName: "Dr. Tarun Kapoor", avatar: "TK", status: "pending", submitted: false, feedback: "", preferences: [] },
//   { id: 20, facultyId: 22, facultyName: "Dr. Divya Malhotra", avatar: "DM", status: "pending", submitted: false, feedback: "", preferences: [] },
// ];

// // Default Rooms (increased)
// export const DEFAULT_ROOMS = [
//   { id: "R001", name: "Hall 201", type: "Theory", capacity: 60 },
//   { id: "R002", name: "Hall 202", type: "Theory", capacity: 60 },
//   { id: "R003", name: "Hall 203", type: "Theory", capacity: 60 },
//   { id: "R004", name: "Hall 301", type: "Theory", capacity: 50 },
//   { id: "R005", name: "Hall 302", type: "Theory", capacity: 50 },
//   { id: "R006", name: "Hall 303", type: "Theory", capacity: 50 },
//   { id: "R007", name: "Hall 304", type: "Theory", capacity: 50 },
//   { id: "R008", name: "Hall 305", type: "Theory", capacity: 50 },
//   { id: "R009", name: "Lab 1", type: "Lab", capacity: 30 },
//   { id: "R010", name: "Lab 2", type: "Lab", capacity: 30 },
//   { id: "R011", name: "Lab 3", type: "Lab", capacity: 30 },
//   { id: "R012", name: "Lab 4", type: "Lab", capacity: 30 },
//   { id: "R013", name: "Lab 5", type: "Lab", capacity: 30 },
//   { id: "R014", name: "Lab 6", type: "Lab", capacity: 30 },
// ];

// // Default Timetable Configuration
// export const DEFAULT_TIMETABLE_CONFIG = {
//   startTime: "09:10",
//   endTime: "16:50",
//   classDuration: 50,
//   breakDuration: 10,
//   lunchBreak: { start: "12:30", duration: 40 },
//   days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
// };

// // Default Semester Details - Updated with balanced subjects
// export const DEFAULT_SEMESTER_DETAILS = {
//   BTech: {
//     1: {
//       subjects: ["BT101", "BT102", "BT103", "BT104", "BT105", "BT106", "BT107", "BT108"],
//       defaultFaculty: {
//         "BT101": 3, "BT102": 4, "BT103": 5, "BT104": 6, "BT105": 7, "BT106": 8, "BT107": 9, "BT108": 10
//       }
//     },
//     2: {
//       subjects: ["BT201", "BT202", "BT203", "BT204", "BT205", "BT206", "BT207", "BT208"],
//       defaultFaculty: {
//         "BT201": 3, "BT202": 4, "BT203": 5, "BT204": 6, "BT205": 7, "BT206": 8, "BT207": 9, "BT208": 10
//       }
//     }
//   },
//   BSc: {
//     1: {
//       subjects: ["BS101", "BS102", "BS103", "BS104", "BS105", "BS106", "BS107"],
//       defaultFaculty: {
//         "BS101": 11, "BS102": 12, "BS103": 13, "BS104": 14, "BS105": 15, "BS106": 16, "BS107": 11
//       }
//     },
//     2: {
//       subjects: ["BS201", "BS202", "BS203", "BS204", "BS205", "BS206", "BS207"],
//       defaultFaculty: {
//         "BS201": 12, "BS202": 13, "BS203": 14, "BS204": 15, "BS205": 16, "BS206": 11, "BS207": 12
//       }
//     }
//   },
//   BCA: {
//     1: {
//       subjects: ["BC101", "BC102", "BC103", "BC104", "BC105", "BC106", "BC107"],
//       defaultFaculty: {
//         "BC101": 17, "BC102": 18, "BC103": 19, "BC104": 20, "BC105": 21, "BC106": 22, "BC107": 17
//       }
//     },
//     2: {
//       subjects: ["BC201", "BC202", "BC203", "BC204", "BC205", "BC206", "BC207"],
//       defaultFaculty: {
//         "BC201": 18, "BC202": 19, "BC203": 20, "BC204": 21, "BC205": 22, "BC206": 17, "BC207": 18
//       }
//     }
//   }
// };

// // Default Calendar Events
// export const DEFAULT_CALENDAR_EVENTS = [
//   { id: 1, title: "Semester Begins", date: "2025-01-10", type: "academic" },
//   { id: 2, title: "Mid-Semester Exams", date: "2025-03-01", type: "exam" },
//   { id: 3, title: "End Semester Exams", date: "2025-05-15", type: "exam" },
//   { id: 4, title: "Timetable Release", date: "2025-01-05", type: "admin" },
// ];

// // Default Form Status
// export const DEFAULT_FORM_STATUS = {
//   isFloated: false,
//   floatedDate: null,
//   floatedBy: null,
//   semester: "2025",
//   deadline: null
// };

// // Default Class Teachers
// export const DEFAULT_CLASS_TEACHERS = {
//   BTech: { 1: { facultyId: 3, assignedDate: null }, 2: { facultyId: 4, assignedDate: null } },
//   BSc: { 1: { facultyId: 11, assignedDate: null }, 2: { facultyId: 12, assignedDate: null } },
//   BCA: { 1: { facultyId: 17, assignedDate: null }, 2: { facultyId: 18, assignedDate: null } }
// };

// // Default Course Leads
// export const DEFAULT_COURSE_LEADS = {
//   BTech: { facultyId: 3, assignedDate: null },
//   BSc: { facultyId: 11, assignedDate: null },
//   BCA: { facultyId: 17, assignedDate: null }
// };

// // Default EA Permissions
// export const DEFAULT_EA_PERMISSIONS = {
//   subjectApproval: false,
//   preferenceApproval: false,
//   courseApproval: false,
//   timetableGeneration: false,
//   viewReports: true,
//   manageFaculty: false,
//   viewAllData: true
// };

// // Default Visiting Faculty Permissions
// export const DEFAULT_VISITING_FACULTY_PERMISSIONS = {
//   canViewTimetable: true,
//   canViewSyllabus: true,
//   canUpdateSyllabus: false,
//   canViewProfile: true,
//   canRequestLeave: true,
//   canViewStudents: false,
//   canSubmitGrades: false,
//   canAccessPreferences: false,
//   canAccessCourseDetails: false,
//   canRaiseIssues: true,
//   maxHoursPerWeek: 8
// };

// export const DEFAULT_SUBJECT_DELETION_REQUESTS = [];

// // Storage Keys
// export const STORAGE_KEYS = {
//   FACULTY: 'acadplan_faculty',
//   SUBJECT_PREFERENCES: 'acadplan_subject_preferences',
//   SUBJECTS: 'acadplan_subjects',
//   COURSE_DETAILS: 'acadplan_course_details',
//   TIMETABLE: 'acadplan_timetable',
//   SYLLABUS_PROGRESS: 'acadplan_syllabus_progress',
//   SECTIONS: 'acadplan_sections',
//   ROOMS: 'acadplan_rooms',
//   TIMETABLE_CONFIG: 'acadplan_timetable_config',
//   SEMESTER_DETAILS: 'acadplan_semester_details',
//   FLAGGED_ISSUES: 'acadplan_flagged_issues',
//   STUDENT_PROGRESS: 'acadplan_student_progress',
//   DEAN_APPROVALS: 'acadplan_dean_approvals',
//   LEAVE_REQUESTS: 'acadplan_leave_requests',
//   CALENDAR_EVENTS: 'acadplan_calendar_events',
//   FORM_STATUS: 'acadplan_form_status',
//   PREFERENCE_SETTINGS: 'acadplan_preference_settings',
//   FACULTY_PREFERENCE_FORM: 'acadplan_faculty_preference_form',
//   FACULTY_SUBMISSIONS: 'acadplan_faculty_submissions',
//   CLASS_TEACHERS: 'acadplan_class_teachers',
//   COURSE_LEADS: 'acadplan_course_leads',
//   APPOINTMENTS: 'acadplan_appointments',
//   EA_PERMISSIONS: 'acadplan_ea_permissions',
//   MOCK_USERS: 'acadplan_mock_users',
//   VISITING_FACULTY_PERMISSIONS: 'acadplan_visiting_faculty_permissions',
//   VISITING_FACULTY_SYLLABUS: 'acadplan_visiting_faculty_syllabus',
//   VISITING_FACULTY_TIMETABLE: 'acadplan_visiting_faculty_timetable',
//   SUBJECT_DELETION_REQUESTS: 'acadplan_subject_deletion_requests'
// };

// //src/data/mockData.js

// // Mock Users (faculty authenticate via STORAGE_KEYS.FACULTY records — see AuthContext).
// export const MOCK_USERS = [
//   { id: 1, email: "dean@university.edu", password: "dean123", role: "admin", name: "Dr. Shobha G", avatar: "SAG", school: "Central Administration", passwordChanged: true },
//   { id: 2, email: "coordinator@university.edu", password: "coord123", role: "coordinator", name: "Prof. Meera Nair", avatar: "MN", school: "Timetable Office", passwordChanged: true },
//   ..._SOCSE_LOGIN_FACULTY_USERS,
//   // Students
//   { id: 23, email: "student.btech@university.edu", password: "student123", role: "student", name: "Rohan Mehta", avatar: "RM", course: "BTech", semester: 2, section: "A", passwordChanged: true },
//   { id: 24, email: "student.bsc@university.edu", password: "student123", role: "student", name: "Priya Sharma", avatar: "PS", course: "BSc", semester: 1, section: "B", passwordChanged: true },
//   { id: 25, email: "student.bca@university.edu", password: "student123", role: "student", name: "Arjun Kumar", avatar: "AK", course: "BCA", semester: 2, section: "C", passwordChanged: true },
//   // Director
//   { id: 26, email: "director@university.edu", password: "director123", role: "director", name: "Dr. Sudhakar K N", avatar: "SKN", school: "School of CSE", designation: "Programme Director - B.Tech", passwordChanged: true },
//   // EA
//   { id: 27, email: "ea@university.edu", password: "ea123", role: "ea", name: "Sarah Johnson", avatar: "SJ", school: "Dean's Office", passwordChanged: true },
//   // Visiting Faculty
//   { id: 28, email: "visiting@university.edu", password: "visiting123", role: "visiting_faculty", name: "Dr. James Wilson", avatar: "JW", school: "SoCSE", designation: "Visiting Professor", course: "BTech", passwordChanged: true },
// ];

// // Courses, Semesters, Sections
// export const COURSES = ["BTech", "BSc", "BCA"];
// export const SEMESTERS = [1, 2];
// export const SECTIONS = ["A", "B", "C"];

// // Exam Types and Subject Types
// export const EXAM_TYPES = ["SEE", "Practical", "Seminar"];
// export const SUBJECT_TYPES = ["Core", "Major", "Minor"];

// // Workload limits (includes roles from SoCSE roster)
// export const WORKLOAD_LIMITS = { ...SOCSE_WORKLOAD_LIMITS };

// // Default faculty — full School of CSE roster (subjects/availability can be filled in UI or future import)
// export const DEFAULT_FACULTY = _SOCSE_FACULTY;

// // Default Subjects - Balanced for each course
// export const DEFAULT_SUBJECTS = [
//   // ========== BTECH (16 subjects - 8 per semester) ==========
//   // Semester 1 - Core (4), Major (2), Minor (2)
//   { id: "BT101", code: "BT101", name: "Data Structures", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT102", code: "BT102", name: "Algorithms", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Theory", theoryClassesPerWeek: 4, labPeriodsPerWeek: 0, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT103", code: "BT103", name: "Database Management Systems", dept: "CSE", course: "BTech", semester: 1, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT104", code: "BT104", name: "Object Oriented Programming", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BT105", code: "BT105", name: "Advanced Data Structures", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BT106", code: "BT106", name: "Machine Learning Basics", dept: "CSE", course: "BTech", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BT107", code: "BT107", name: "Discrete Mathematics", dept: "CSE", course: "BTech", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BT108", code: "BT108", name: "Digital Logic Design", dept: "CSE", course: "BTech", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
  
//   // Semester 2 - Core (4), Major (2), Minor (2)
//   { id: "BT201", code: "BT201", name: "Operating Systems", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//     { 
//     id: "BT209", code: "BT209", name: "Object Oriented Programming with Java", dept: "CSE", course: "BTech", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 1, totalWeeklyClasses: 3,
//     approvalStatus: "pending", examType: "Practical", subjectType: "Major" 
//   },
//   { 
//     id: "BT210", code: "BT210", name: "Agile Software Engineering and DevOps", dept: "CSE", course: "BTech", semester: 2,
//     credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2,
//     approvalStatus: "pending", examType: "Seminar", subjectType: "Major" 
//   },
//   { 
//     id: "BT211", code: "BT211", name: "Deep Learning", dept: "CSE", course: "BTech", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 1, totalWeeklyClasses: 3,
//     approvalStatus: "pending", examType: "Practical", subjectType: "Minor" 
//   },
//   { 
//     id: "BT212", code: "BT212", name: "Mobile App Development Essentials", dept: "CSE", course: "BTech", semester: 2,
//     credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 1, labPeriodsPerWeek: 2, totalWeeklyClasses: 3,
//     approvalStatus: "pending", examType: "Practical", subjectType: "Minor" 
//   },

//   { id: "BT202", code: "BT202", name: "Computer Networks", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BT203", code: "BT203", name: "Software Engineering", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "Seminar", subjectType: "Core" },
//   { id: "BT204", code: "BT204", name: "Web Development", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BT205", code: "BT205", name: "Cloud Computing", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BT206", code: "BT206", name: "Artificial Intelligence", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BT207", code: "BT207", name: "Cyber Security", dept: "CSE", course: "BTech", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BT208", code: "BT208", name: "Mobile App Development", dept: "CSE", course: "BTech", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Minor" },

//   // ========== BSC (14 subjects - 7 per semester) ==========
//   // Semester 1 - Core (3), Major (2), Minor (2)
//   { id: "BS101", code: "BS101", name: "Mathematics I", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BS102", code: "BS102", name: "Programming Fundamentals", dept: "CSE", course: "BSc", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BS103", code: "BS103", name: "Digital Electronics", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BS104", code: "BS104", name: "C Programming", dept: "CSE", course: "BSc", semester: 1, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BS105", code: "BS105", name: "Discrete Mathematics", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BS106", code: "BS106", name: "Computer Organization", dept: "CSE", course: "BSc", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BS107", code: "BS107", name: "Office Automation", dept: "CSE", course: "BSc", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
  
//   // Semester 2 - Core (3), Major (2), Minor (2)
//   { id: "BS201", code: "BS201", name: "Data Analysis", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BS202", code: "BS202", name: "Web Technologies", dept: "CSE", course: "BSc", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BS203", code: "BS203", name: "Database Systems", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BS204", code: "BS204", name: "Python Programming", dept: "CSE", course: "BSc", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BS205", code: "BS205", name: "Computer Graphics", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BS206", code: "BS206", name: "Internet of Things", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BS207", code: "BS207", name: "Multimedia Systems", dept: "CSE", course: "BSc", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },

//   // ========== BCA (14 subjects - 7 per semester) ==========
//   // Semester 1 - Core (3), Major (2), Minor (2)
//   { id: "BC101", code: "BC101", name: "Introduction to Programming", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 2, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BC102", code: "BC102", name: "Computer Fundamentals", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BC103", code: "BC103", name: "Mathematics for Computing", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
//   { id: "BC104", code: "BC104", name: "C Programming Lab", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Lab", theoryClassesPerWeek: 0, labPeriodsPerWeek: 4, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
//   { id: "BC105", code: "BC105", name: "Digital Logic", dept: "CSE", course: "BCA", semester: 1, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BC106", code: "BC106", name: "Office Automation Tools", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BC107", code: "BC107", name: "Communication Skills", dept: "CSE", course: "BCA", semester: 1, credits: 2, modules: 3, type: "Theory", theoryClassesPerWeek: 2, labPeriodsPerWeek: 0, totalWeeklyClasses: 2, approvalStatus: "pending", examType: "Seminar", subjectType: "Minor" },
  
//   // Semester 2 - Core (3), Major (2), Minor (2)
//   { id: "BC201", code: "BC201", name: "Object Oriented Programming", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BC202", code: "BC202", name: "Data Structures using C++", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
//   { id: "BC203", code: "BC203", name: "Software Engineering", dept: "CSE", course: "BCA", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "Seminar", subjectType: "Core" },
//   { id: "BC204", code: "BC204", name: "Database Management Systems", dept: "CSE", course: "BCA", semester: 2, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BC205", code: "BC205", name: "Internet Technologies", dept: "CSE", course: "BCA", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
//   { id: "BC206", code: "BC206", name: "Multimedia Systems", dept: "CSE", course: "BCA", semester: 2, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Minor" },
//   { id: "BC207", code: "BC207", name: "Web Design Lab", dept: "CSE", course: "BCA", semester: 2, credits: 2, modules: 3, type: "Lab", theoryClassesPerWeek: 0, labPeriodsPerWeek: 4, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "Practical", subjectType: "Minor" },
// ];

// // Default Subject Preferences (one row per SoCSE faculty)
// export const DEFAULT_SUBJECT_PREFERENCES = buildSocseSubjectPreferences(_SOCSE_FACULTY);

// // Default Rooms (increased)
// export const DEFAULT_ROOMS = [
//   { id: "R001", name: "Hall 201", type: "Theory", capacity: 60 },
//   { id: "R002", name: "Hall 202", type: "Theory", capacity: 60 },
//   { id: "R003", name: "Hall 203", type: "Theory", capacity: 60 },
//   { id: "R004", name: "Hall 301", type: "Theory", capacity: 50 },
//   { id: "R005", name: "Hall 302", type: "Theory", capacity: 50 },
//   { id: "R006", name: "Hall 303", type: "Theory", capacity: 50 },
//   { id: "R007", name: "Hall 304", type: "Theory", capacity: 50 },
//   { id: "R008", name: "Hall 305", type: "Theory", capacity: 50 },
//   { id: "R009", name: "Lab 1", type: "Lab", capacity: 30 },
//   { id: "R010", name: "Lab 2", type: "Lab", capacity: 30 },
//   { id: "R011", name: "Lab 3", type: "Lab", capacity: 30 },
//   { id: "R012", name: "Lab 4", type: "Lab", capacity: 30 },
//   { id: "R013", name: "Lab 5", type: "Lab", capacity: 30 },
//   { id: "R014", name: "Lab 6", type: "Lab", capacity: 30 },
//   // ... existing rooms ...
//   { id: "R015", name: "Hall 306", type: "Theory", capacity: 50 },
//   { id: "R016", name: "Hall 307", type: "Theory", capacity: 50 },
//   { id: "R017", name: "Hall 308", type: "Theory", capacity: 50 },
//   { id: "R018", name: "Hall 309", type: "Theory", capacity: 50 },
//   { id: "R019", name: "Lab 7", type: "Lab", capacity: 30 },
//   { id: "R020", name: "Lab 8", type: "Lab", capacity: 30 },
// ];

// // Default Timetable Configuration
// export const DEFAULT_TIMETABLE_CONFIG = {
//   startTime: "09:10",
//   endTime: "16:50",
//   classDuration: 50,
//   breakDuration: 10,
//   lunchBreak: { start: "12:30", duration: 40 },
//   days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
// };

// // Default semester details — subject codes preserved; default faculty IDs rotate across SoCSE roster
// export const DEFAULT_SEMESTER_DETAILS = buildSocseSemesterDetails(_SOCSE_FACULTY.map((f) => f.id));

// // Default Calendar Events
// export const DEFAULT_CALENDAR_EVENTS = [
//   { id: 1, title: "Semester Begins", date: "2025-01-10", type: "academic" },
//   { id: 2, title: "Mid-Semester Exams", date: "2025-03-01", type: "exam" },
//   { id: 3, title: "End Semester Exams", date: "2025-05-15", type: "exam" },
//   { id: 4, title: "Timetable Release", date: "2025-01-05", type: "admin" },
// ];

// // Default Form Status
// export const DEFAULT_FORM_STATUS = {
//   isFloated: false,
//   floatedDate: null,
//   floatedBy: null,
//   semester: "2025",
//   deadline: null
// };

// // Default Class Teachers (derived from programme-tagged faculty slices)
// export const DEFAULT_CLASS_TEACHERS = buildSocseClassTeachers(_SOCSE_FACULTY);

// // Default Course Leads
// export const DEFAULT_COURSE_LEADS = buildSocseCourseLeads(_SOCSE_FACULTY);

// // Default EA Permissions
// export const DEFAULT_EA_PERMISSIONS = {
//   subjectApproval: false,
//   preferenceApproval: false,
//   courseApproval: false,
//   timetableGeneration: false,
//   viewReports: true,
//   manageFaculty: false,
//   viewAllData: true
// };

// // Default Visiting Faculty Permissions
// export const DEFAULT_VISITING_FACULTY_PERMISSIONS = {
//   canViewTimetable: true,
//   canViewSyllabus: true,
//   canUpdateSyllabus: false,
//   canViewProfile: true,
//   canRequestLeave: true,
//   canViewStudents: false,
//   canSubmitGrades: false,
//   canAccessPreferences: false,
//   canAccessCourseDetails: false,
//   canRaiseIssues: true,
//   maxHoursPerWeek: 8
// };

// export const DEFAULT_SUBJECT_DELETION_REQUESTS = [];

// // Faculty Location Storage Key (used in components)
// export const FACULTY_LOCATION_STORAGE_KEY = 'acadplan_faculty_location';

// // Storage Keys
// export const STORAGE_KEYS = {
//   FACULTY: 'acadplan_faculty',
//   SUBJECT_PREFERENCES: 'acadplan_subject_preferences',
//   SUBJECTS: 'acadplan_subjects',
//   COURSE_DETAILS: 'acadplan_course_details',
//   TIMETABLE: 'acadplan_timetable',
//   SYLLABUS_PROGRESS: 'acadplan_syllabus_progress',
//   SECTIONS: 'acadplan_sections',
//   ROOMS: 'acadplan_rooms',
//   TIMETABLE_CONFIG: 'acadplan_timetable_config',
//   SEMESTER_DETAILS: 'acadplan_semester_details',
//   FLAGGED_ISSUES: 'acadplan_flagged_issues',
//   STUDENT_PROGRESS: 'acadplan_student_progress',
//   DEAN_APPROVALS: 'acadplan_dean_approvals',
//   LEAVE_REQUESTS: 'acadplan_leave_requests',
//   CALENDAR_EVENTS: 'acadplan_calendar_events',
//   FORM_STATUS: 'acadplan_form_status',
//   PREFERENCE_SETTINGS: 'acadplan_preference_settings',
//   FACULTY_PREFERENCE_FORM: 'acadplan_faculty_preference_form',
//   FACULTY_SUBMISSIONS: 'acadplan_faculty_submissions',
//   CLASS_TEACHERS: 'acadplan_class_teachers',
//   COURSE_LEADS: 'acadplan_course_leads',
//   APPOINTMENTS: 'acadplan_appointments',
//   EA_PERMISSIONS: 'acadplan_ea_permissions',
//   MOCK_USERS: 'acadplan_mock_users',
//   VISITING_FACULTY_PERMISSIONS: 'acadplan_visiting_faculty_permissions',
//   VISITING_FACULTY_SYLLABUS: 'acadplan_visiting_faculty_syllabus',
//   VISITING_FACULTY_TIMETABLE: 'acadplan_visiting_faculty_timetable',
//   SUBJECT_DELETION_REQUESTS: 'acadplan_subject_deletion_requests',
//   FACULTY_LOCATION: 'acadplan_faculty_location'
// };

// //Mock Users (faculty authenticate via STORAGE_KEYS.FACULTY records — see AuthContext).

// // ========== FACULTY LIST (Based on your mapping) ==========
// // ========== FACULTY LIST (Based on your mapping) ==========
// const FACULTY_LIST = [
//   // Probability and Statistics Faculty
//   { id: 101, name: "Dr Manjunath S", email: "manjunath.s@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "MS", maxHours: 24 },
//   { id: 102, name: "Dr Rekha Satish", email: "rekha.satish@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "RS", maxHours: 24 },
//   { id: 103, name: "Dr. Akhilesh KS", email: "akhilesh.ks@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "AK", maxHours: 24 },
//   { id: 104, name: "Dr. Bharath Manchikodi", email: "bharath.m@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "BM", maxHours: 24 },
//   { id: 105, name: "Dr. Thotreithem Hongray", email: "thotreithem.h@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "TH", maxHours: 24 },
//   // Removed id: 106 - Prof. A V Amruthesh Bhat
//   { id: 107, name: "Prof. Amruthesh Bhat", email: "amruthesh.bhat@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AB", maxHours: 24 },
  
//   // Object Oriented Programming with Java Faculty
//   { id: 108, name: "Dr. Ananya Chakraborty", email: "ananya.c@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AC", maxHours: 24 },
//   { id: 109, name: "Dr. Deepika S", email: "deepika.s@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "DS", maxHours: 24 },
//   { id: 110, name: "Dr. Priya Nandihal", email: "priya.nandihal@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "PN", maxHours: 24 },
//   { id: 111, name: "Dr. Roopesh R", email: "roopesh.r@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "RR", maxHours: 24 },
//   { id: 112, name: "Dr. Saliha Bathool", email: "saliha.b@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "SB", maxHours: 24 },
//   { id: 113, name: "Dr. Srinivas Mishra", email: "srinivas.mishra@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SM", maxHours: 24 },
//   { id: 114, name: "Prof. Lokesh J K", email: "lokesh.jk@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "LJ", maxHours: 24 },
//   { id: 115, name: "Prof. Rahul Panja", email: "rahul.panja@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "RP", maxHours: 24 },
//   { id: 116, name: "Prof. Rohith Raju", email: "rohith.raju@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "RR", maxHours: 24 },
  
//   // Agile Software Engineering and DevOps Faculty
//   { id: 117, name: "Dr. Balaji V", email: "balaji.v@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "BV", maxHours: 24 },
//   { id: 118, name: "Dr. Suruchi Sabherwal", email: "suruchi.s@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "SS", maxHours: 24 },
//   { id: 119, name: "Prof. Anushree M K", email: "anushree.mk@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AM", maxHours: 24 },
//   { id: 120, name: "Prof. Ashwini Kumar Mathur", email: "ashwini.mathur@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AM", maxHours: 24 },
//   { id: 121, name: "Prof. Chatla Venkata Satyanarayana Reddy", email: "chatla.reddy@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "CR", maxHours: 24 },
//   { id: 122, name: "Prof. Deepak Murthy", email: "deepak.murthy@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "DM", maxHours: 24 },
//   { id: 123, name: "Prof. Harikumar Vasudevan Pillai Santhibhava", email: "harikumar.pillai@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "HP", maxHours: 24 },
//   { id: 124, name: "Prof. Manasa H C", email: "manasa.hc@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "MH", maxHours: 24 },
//   { id: 125, name: "Prof. Manjul Krishna Gupta", email: "manjul.gupta@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "MG", maxHours: 24 },
//   { id: 126, name: "Prof. Shanthala T N", email: "shanthala.tn@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "ST", maxHours: 24 },
//   { id: 127, name: "Prof. Sunil Kumar", email: "sunil.kumar@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "SK", maxHours: 24 },
  
//   // Deep Learning Faculty
//   { id: 128, name: "Dr. Jeethu V Devasia", email: "jeethu.devasia@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "JD", maxHours: 24 },
//   { id: 129, name: "Dr. K C Narendra", email: "kc.narendra@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "KN", maxHours: 24 },
//   { id: 130, name: "Dr. Karthikeyan Periyasami", email: "karthikeyan.p@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "KP", maxHours: 24 },
//   { id: 131, name: "Prof. N Monesh", email: "n.monesh@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "NM", maxHours: 24 },
//   { id: 132, name: "Prof. Ramakrishna Varadharajan", email: "ramakrishna.v@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "RV", maxHours: 24 },
//   { id: 133, name: "Prof. Shoeb Ahmad", email: "shoeb.ahmad@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "SA", maxHours: 24 },
  
//   // Mobile App Development Essentials Faculty
//   { id: 134, name: "Dr. Shyam Mohan J S", email: "shyam.mohan@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SM", maxHours: 24 },
//   { id: 135, name: "Mr. Pradeep Korater", email: "pradeep.korater@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "PK", maxHours: 24 },
//   { id: 136, name: "Mr. Shankar", email: "shankar@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "SH", maxHours: 24 },
//   { id: 137, name: "Prof. Shilpa Hiremath", email: "shilpa.hiremath@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SH", maxHours: 24 },
  
//   // Deep Learning / Machine Learning for Data Science Faculty (Additional)
//   { id: 138, name: "Dr. Madderla Chiranjeevi", email: "madderla.c@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "MC", maxHours: 24 },
  
//   // Incident Response and Digital Forensics Faculty
//   { id: 139, name: "Dr. Basavaraj Patil", email: "basavaraj.patil@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "BP", maxHours: 24 },
//   { id: 140, name: "Dr. Debasish Mukherjee", email: "debasish.m@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "DM", maxHours: 24 },
  
//   // Full Stack Application Development Faculty
//   { id: 141, name: "Dr. Sudhakar K N", email: "sudhakar.kn@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SK", maxHours: 24 },
//   { id: 142, name: "Prof. Rakesh", email: "rakesh@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "RK", maxHours: 24 },
// ];

// // Create faculty login users from faculty list
// const FACULTY_LOGIN_USERS = FACULTY_LIST.map(faculty => ({
//   id: faculty.id,
//   email: faculty.email,
//   password: "faculty123",
//   role: "faculty",
//   name: faculty.name,
//   avatar: faculty.avatar,
//   school: faculty.school,
//   designation: faculty.designation,
//   course: faculty.course,
//   passwordChanged: true
// }));

// export const MOCK_USERS = [
//   { id: 1, email: "dean@university.edu", password: "dean123", role: "admin", name: "Dr. Shobha G", avatar: "SAG", school: "Central Administration", passwordChanged: true },
//   { id: 2, email: "coordinator@university.edu", password: "coord123", role: "coordinator", name: "Prof. Meera Nair", avatar: "MN", school: "Timetable Office", passwordChanged: true },
//   ...FACULTY_LOGIN_USERS,
//   // Students
//   { id: 23, email: "student.btech@university.edu", password: "student123", role: "student", name: "Rohan Mehta", avatar: "RM", course: "BTech", semester: 2, section: "A", passwordChanged: true },
//   { id: 24, email: "student.bsc@university.edu", password: "student123", role: "student", name: "Priya Sharma", avatar: "PS", course: "BSc", semester: 1, section: "B", passwordChanged: true },
//   { id: 25, email: "student.bca@university.edu", password: "student123", role: "student", name: "Arjun Kumar", avatar: "AK", course: "BCA", semester: 2, section: "C", passwordChanged: true },
//   // Director
//   { id: 26, email: "director@university.edu", password: "director123", role: "director", name: "Dr. Sudhakar K N", avatar: "SKN", school: "School of CSE", designation: "Programme Director - B.Tech", passwordChanged: true },
//   // EA
//   { id: 27, email: "ea@university.edu", password: "ea123", role: "ea", name: "Sarah Johnson", avatar: "SJ", school: "Dean's Office", passwordChanged: true },
//   // Visiting Faculty
//   { id: 28, email: "visiting@university.edu", password: "visiting123", role: "visiting_faculty", name: "Dr. James Wilson", avatar: "JW", school: "SoCSE", designation: "Visiting Professor", course: "BTech", passwordChanged: true },
// ];

// // Courses, Semesters, Sections
// export const COURSES = ["BTech", "BSc", "BCA"];
// export const SEMESTERS = [4];
// export const SECTIONS = ["A", "B", "C"];

// // Exam Types and Subject Types
// export const EXAM_TYPES = ["SEE", "Practical", "Seminar"];
// export const SUBJECT_TYPES = ["Core", "Major", "Minor"];

// // Workload limits
// export const WORKLOAD_LIMITS = {
//   maxHoursPerWeek: 24,
//   maxTheoryClasses: 20,
//   maxLabClasses: 12,
//   maxPrepHours: 8
// };

// // Default faculty
// export const DEFAULT_FACULTY = FACULTY_LIST;

// // Subject to Faculty Mapping
// export const SUBJECT_FACULTY_MAPPING = {
//   "Probability and Statistics": [101, 102, 103, 104, 105, 106, 107],
//   "Object Oriented Programming with Java": [108, 109, 110, 111, 112, 113, 114, 115, 116],
//   "Agile Software Engineering and DevOps": [117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127],
//   "Deep Learning": [119, 128, 129, 130, 120, 131, 132, 133],
//   "Mobile App Development Essentials": [134, 113, 118, 135, 136, 137],
//   "Deep Learning / Machine Learning for Data Science": [130, 138, 120, 133],
//   "Machine Learning for Data Science": [130, 132],
//   "Incident Response and Digital Forensics": [139, 140],
//   "Full Stack Application Development": [141, 142]
// };

// // Faculty to Subjects Mapping
// export const FACULTY_SUBJECTS_MAPPING = {
//   101: ["Probability and Statistics"],
//   102: ["Probability and Statistics"],
//   103: ["Probability and Statistics"],
//   104: ["Probability and Statistics"],
//   105: ["Probability and Statistics"],
//   106: ["Probability and Statistics"],
//   107: ["Probability and Statistics"],
//   108: ["Object Oriented Programming with Java"],
//   109: ["Object Oriented Programming with Java"],
//   110: ["Object Oriented Programming with Java"],
//   111: ["Object Oriented Programming with Java"],
//   112: ["Object Oriented Programming with Java"],
//   113: ["Object Oriented Programming with Java", "Mobile App Development Essentials"],
//   114: ["Object Oriented Programming with Java"],
//   115: ["Object Oriented Programming with Java"],
//   116: ["Object Oriented Programming with Java"],
//   117: ["Agile Software Engineering and DevOps"],
//   118: ["Agile Software Engineering and DevOps", "Mobile App Development Essentials"],
//   119: ["Agile Software Engineering and DevOps", "Deep Learning"],
//   120: ["Agile Software Engineering and DevOps", "Deep Learning", "Deep Learning / Machine Learning for Data Science"],
//   121: ["Agile Software Engineering and DevOps"],
//   122: ["Agile Software Engineering and DevOps"],
//   123: ["Agile Software Engineering and DevOps"],
//   124: ["Agile Software Engineering and DevOps"],
//   125: ["Agile Software Engineering and DevOps"],
//   126: ["Agile Software Engineering and DevOps"],
//   127: ["Agile Software Engineering and DevOps"],
//   128: ["Deep Learning"],
//   129: ["Deep Learning"],
//   130: ["Deep Learning", "Deep Learning / Machine Learning for Data Science", "Machine Learning for Data Science"],
//   131: ["Deep Learning"],
//   132: ["Deep Learning", "Machine Learning for Data Science"],
//   133: ["Deep Learning", "Deep Learning / Machine Learning for Data Science"],
//   134: ["Mobile App Development Essentials"],
//   135: ["Mobile App Development Essentials"],
//   136: ["Mobile App Development Essentials"],
//   137: ["Mobile App Development Essentials"],
//   138: ["Deep Learning / Machine Learning for Data Science"],
//   139: ["Incident Response and Digital Forensics"],
//   140: ["Incident Response and Digital Forensics"],
//   141: ["Full Stack Application Development"],
//   142: ["Full Stack Application Development"]
// };

// // Default Subjects - Updated to match the actual subjects
// export const DEFAULT_SUBJECTS = [
//   // Probability and Statistics
//   { id: "SUB101", code: "MA101", name: "Probability and Statistics", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Theory", theoryClassesPerWeek: 4, labPeriodsPerWeek: 0, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
  
//   // Object Oriented Programming with Java
//   { id: "SUB102", code: "CS201", name: "Object Oriented Programming with Java", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
  
//   // Agile Software Engineering and DevOps
//   { id: "SUB103", code: "CS202", name: "Agile Software Engineering and DevOps", dept: "CSE", course: "BTech", semester: 4, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "Seminar", subjectType: "Major" },
  
//   // Deep Learning
//   { id: "SUB104", code: "CS301", name: "Deep Learning", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
  
//   // Mobile App Development Essentials
//   { id: "SUB105", code: "CS203", name: "Mobile App Development Essentials", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 3, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Minor" },
  
//   // Deep Learning / Machine Learning for Data Science
//   { id: "SUB106", code: "CS302", name: "Deep Learning / Machine Learning for Data Science", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
  
//   // Machine Learning for Data Science
//   { id: "SUB107", code: "CS303", name: "Machine Learning for Data Science", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
  
//   // Incident Response and Digital Forensics
//   { id: "SUB108", code: "CS401", name: "Incident Response and Digital Forensics", dept: "CSE", course: "BTech", semester: 4, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
  
//   // Full Stack Application Development
//   { id: "SUB109", code: "CS204", name: "Full Stack Application Development", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
// ];

// // Default Subject Preferences (matching faculty to subjects)
// export const DEFAULT_SUBJECT_PREFERENCES = (() => {
//   const preferences = [];
//   let prefId = 1;
  
//   for (const [facultyId, subjects] of Object.entries(FACULTY_SUBJECTS_MAPPING)) {
//     for (const subjectName of subjects) {
//       const subject = DEFAULT_SUBJECTS.find(s => s.name === subjectName);
//       if (subject) {
//         preferences.push({
//           id: prefId++,
//           facultyId: parseInt(facultyId),
//           subjectId: subject.id,
//           subjectName: subject.name,
//           status: "approved",
//           priority: 1,
//           submittedAt: new Date().toISOString(),
//           approvedAt: new Date().toISOString()
//         });
//       }
//     }
//   }
  
//   return preferences;
// })();

// // Default Rooms
// export const DEFAULT_ROOMS = [
//   { id: "R001", name: "Hall 201", type: "Theory", capacity: 60 },
//   { id: "R002", name: "Hall 202", type: "Theory", capacity: 60 },
//   { id: "R003", name: "Hall 203", type: "Theory", capacity: 60 },
//   { id: "R004", name: "Hall 301", type: "Theory", capacity: 50 },
//   { id: "R005", name: "Hall 302", type: "Theory", capacity: 50 },
//   { id: "R006", name: "Hall 303", type: "Theory", capacity: 50 },
//   { id: "R007", name: "Hall 304", type: "Theory", capacity: 50 },
//   { id: "R008", name: "Hall 305", type: "Theory", capacity: 50 },
//   { id: "R009", name: "Lab 1", type: "Lab", capacity: 30 },
//   { id: "R010", name: "Lab 2", type: "Lab", capacity: 30 },
//   { id: "R011", name: "Lab 3", type: "Lab", capacity: 30 },
//   { id: "R012", name: "Lab 4", type: "Lab", capacity: 30 },
//   { id: "R013", name: "Lab 5", type: "Lab", capacity: 30 },
//   { id: "R014", name: "Lab 6", type: "Lab", capacity: 30 },
//   { id: "R015", name: "Hall 306", type: "Theory", capacity: 50 },
//   { id: "R016", name: "Hall 307", type: "Theory", capacity: 50 },
//   { id: "R017", name: "Hall 308", type: "Theory", capacity: 50 },
//   { id: "R018", name: "Hall 309", type: "Theory", capacity: 50 },
//   { id: "R019", name: "Lab 7", type: "Lab", capacity: 30 },
//   { id: "R020", name: "Lab 8", type: "Lab", capacity: 30 },
// ];

// // Default Timetable Configuration
// export const DEFAULT_TIMETABLE_CONFIG = {
//   startTime: "09:10",
//   endTime: "16:50",
//   classDuration: 50,
//   breakDuration: 10,
//   lunchBreak: { start: "12:30", duration: 40 },
//   days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
// };

// // Default semester details
// export const DEFAULT_SEMESTER_DETAILS = {};

// // Default Calendar Events
// export const DEFAULT_CALENDAR_EVENTS = [
//   { id: 1, title: "Semester Begins", date: "2025-01-10", type: "academic" },
//   { id: 2, title: "Mid-Semester Exams", date: "2025-03-01", type: "exam" },
//   { id: 3, title: "End Semester Exams", date: "2025-05-15", type: "exam" },
//   { id: 4, title: "Timetable Release", date: "2025-01-05", type: "admin" },
// ];

// // Default Form Status
// export const DEFAULT_FORM_STATUS = {
//   isFloated: false,
//   floatedDate: null,
//   floatedBy: null,
//   semester: "2025",
//   deadline: null
// };

// // Default Class Teachers
// export const DEFAULT_CLASS_TEACHERS = {};

// // Default Course Leads
// export const DEFAULT_COURSE_LEADS = {};

// // Default EA Permissions
// export const DEFAULT_EA_PERMISSIONS = {
//   subjectApproval: false,
//   preferenceApproval: false,
//   courseApproval: false,
//   timetableGeneration: false,
//   viewReports: true,
//   manageFaculty: false,
//   viewAllData: true
// };

// // Default Visiting Faculty Permissions
// export const DEFAULT_VISITING_FACULTY_PERMISSIONS = {
//   canViewTimetable: true,
//   canViewSyllabus: true,
//   canUpdateSyllabus: false,
//   canViewProfile: true,
//   canRequestLeave: true,
//   canViewStudents: false,
//   canSubmitGrades: false,
//   canAccessPreferences: false,
//   canAccessCourseDetails: false,
//   canRaiseIssues: true,
//   maxHoursPerWeek: 8
// };

// export const DEFAULT_SUBJECT_DELETION_REQUESTS = [];

// // Faculty Location Storage Key
// export const FACULTY_LOCATION_STORAGE_KEY = 'acadplan_faculty_location';

// // Storage Keys
// export const STORAGE_KEYS = {
//   FACULTY: 'acadplan_faculty',
//   SUBJECT_PREFERENCES: 'acadplan_subject_preferences',
//   SUBJECTS: 'acadplan_subjects',
//   COURSE_DETAILS: 'acadplan_course_details',
//   TIMETABLE: 'acadplan_timetable',
//   SYLLABUS_PROGRESS: 'acadplan_syllabus_progress',
//   SECTIONS: 'acadplan_sections',
//   ROOMS: 'acadplan_rooms',
//   TIMETABLE_CONFIG: 'acadplan_timetable_config',
//   SEMESTER_DETAILS: 'acadplan_semester_details',
//   FLAGGED_ISSUES: 'acadplan_flagged_issues',
//   STUDENT_PROGRESS: 'acadplan_student_progress',
//   DEAN_APPROVALS: 'acadplan_dean_approvals',
//   LEAVE_REQUESTS: 'acadplan_leave_requests',
//   CALENDAR_EVENTS: 'acadplan_calendar_events',
//   FORM_STATUS: 'acadplan_form_status',
//   PREFERENCE_SETTINGS: 'acadplan_preference_settings',
//   FACULTY_PREFERENCE_FORM: 'acadplan_faculty_preference_form',
//   FACULTY_SUBMISSIONS: 'acadplan_faculty_submissions',
//   CLASS_TEACHERS: 'acadplan_class_teachers',
//   COURSE_LEADS: 'acadplan_course_leads',
//   APPOINTMENTS: 'acadplan_appointments',
//   EA_PERMISSIONS: 'acadplan_ea_permissions',
//   MOCK_USERS: 'acadplan_mock_users',
//   VISITING_FACULTY_PERMISSIONS: 'acadplan_visiting_faculty_permissions',
//   VISITING_FACULTY_SYLLABUS: 'acadplan_visiting_faculty_syllabus',
//   VISITING_FACULTY_TIMETABLE: 'acadplan_visiting_faculty_timetable',
//   SUBJECT_DELETION_REQUESTS: 'acadplan_subject_deletion_requests',
//   FACULTY_LOCATION: 'acadplan_faculty_location'
// };

// Mock Users (faculty authenticate via STORAGE_KEYS.FACULTY records — see AuthContext).

// ========== FACULTY LIST (Based on your mapping) ==========
const FACULTY_LIST = [
  // Probability and Statistics Faculty
  { id: 101, name: "Dr Manjunath S", email: "manjunath.s@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "MS", maxHours: 24 },
  { id: 102, name: "Dr Rekha Satish", email: "rekha.satish@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "RS", maxHours: 24 },
  { id: 103, name: "Dr. Akhilesh KS", email: "akhilesh.ks@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "AK", maxHours: 24 },
  { id: 104, name: "Dr. Bharath Manchikodi", email: "bharath.m@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "BM", maxHours: 24 },
  { id: 105, name: "Dr. Thotreithem Hongray", email: "thotreithem.h@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "TH", maxHours: 24 },
  // Removed id: 106 - Prof. A V Amruthesh Bhat
  { id: 107, name: "Prof. Amruthesh Bhat", email: "amruthesh.bhat@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AB", maxHours: 24 },
  
  // Object Oriented Programming with Java Faculty
  { id: 108, name: "Dr. Ananya Chakraborty", email: "ananya.c@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AC", maxHours: 24 },
  { id: 109, name: "Dr. Deepika S", email: "deepika.s@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "DS", maxHours: 24 },
  { id: 110, name: "Dr. Priya Nandihal", email: "priya.nandihal@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "PN", maxHours: 24 },
  { id: 111, name: "Dr. Roopesh R", email: "roopesh.r@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "RR", maxHours: 24 },
  { id: 112, name: "Dr. Saliha Bathool", email: "saliha.b@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "SB", maxHours: 24 },
  { id: 113, name: "Dr. Srinivas Mishra", email: "srinivas.mishra@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SM", maxHours: 24 },
  { id: 114, name: "Prof. Lokesh J K", email: "lokesh.jk@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "LJ", maxHours: 24 },
  { id: 115, name: "Prof. Rahul Panja", email: "rahul.panja@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "RP", maxHours: 24 },
  { id: 116, name: "Prof. Rohith Raju", email: "rohith.raju@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "RR", maxHours: 24 },
  
  // Agile Software Engineering and DevOps Faculty
  { id: 117, name: "Dr. Balaji V", email: "balaji.v@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "BV", maxHours: 24 },
  { id: 118, name: "Dr. Suruchi Sabherwal", email: "suruchi.s@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "SS", maxHours: 24 },
  { id: 119, name: "Prof. Anushree M K", email: "anushree.mk@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AM", maxHours: 24 },
  { id: 120, name: "Prof. Ashwini Kumar Mathur", email: "ashwini.mathur@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "AM", maxHours: 24 },
  { id: 121, name: "Prof. Chatla Venkata Satyanarayana Reddy", email: "chatla.reddy@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "CR", maxHours: 24 },
  { id: 122, name: "Prof. Deepak Murthy", email: "deepak.murthy@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "DM", maxHours: 24 },
  { id: 123, name: "Prof. Harikumar Vasudevan Pillai Santhibhava", email: "harikumar.pillai@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "HP", maxHours: 24 },
  { id: 124, name: "Prof. Manasa H C", email: "manasa.hc@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "MH", maxHours: 24 },
  { id: 125, name: "Prof. Manjul Krishna Gupta", email: "manjul.gupta@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "MG", maxHours: 24 },
  { id: 126, name: "Prof. Shanthala T N", email: "shanthala.tn@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "ST", maxHours: 24 },
  { id: 127, name: "Prof. Sunil Kumar", email: "sunil.kumar@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "SK", maxHours: 24 },
  
  // Deep Learning Faculty
  { id: 128, name: "Dr. Jeethu V Devasia", email: "jeethu.devasia@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "JD", maxHours: 24 },
  { id: 129, name: "Dr. K C Narendra", email: "kc.narendra@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "KN", maxHours: 24 },
  { id: 130, name: "Dr. Karthikeyan Periyasami", email: "karthikeyan.p@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "KP", maxHours: 24 },
  { id: 131, name: "Prof. N Monesh", email: "n.monesh@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "NM", maxHours: 24 },
  { id: 132, name: "Prof. Ramakrishna Varadharajan", email: "ramakrishna.v@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "RV", maxHours: 24 },
  { id: 133, name: "Prof. Shoeb Ahmad", email: "shoeb.ahmad@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "SA", maxHours: 24 },
  
  // Mobile App Development Essentials Faculty
  { id: 134, name: "Dr. Shyam Mohan J S", email: "shyam.mohan@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SM", maxHours: 24 },
  { id: 135, name: "Mr. Pradeep Korater", email: "pradeep.korater@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "PK", maxHours: 24 },
  { id: 136, name: "Mr. Shankar", email: "shankar@university.edu", password: "faculty123", role: "faculty", designation: "Assistant Professor", course: "BTech", school: "SoCSE", avatar: "SH", maxHours: 24 },
  { id: 137, name: "Prof. Shilpa Hiremath", email: "shilpa.hiremath@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SH", maxHours: 24 },
  
  // Deep Learning / Machine Learning for Data Science Faculty (Additional)
  { id: 138, name: "Dr. Madderla Chiranjeevi", email: "madderla.c@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "MC", maxHours: 24 },
  
  // Incident Response and Digital Forensics Faculty
  { id: 139, name: "Dr. Basavaraj Patil", email: "basavaraj.patil@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "BP", maxHours: 24 },
  { id: 140, name: "Dr. Debasish Mukherjee", email: "debasish.m@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "DM", maxHours: 24 },
  
  // Full Stack Application Development Faculty
  { id: 141, name: "Dr. Sudhakar K N", email: "sudhakar.kn@university.edu", password: "faculty123", role: "faculty", designation: "Professor", course: "BTech", school: "SoCSE", avatar: "SK", maxHours: 24 },
  { id: 142, name: "Prof. Rakesh", email: "rakesh@university.edu", password: "faculty123", role: "faculty", designation: "Associate Professor", course: "BTech", school: "SoCSE", avatar: "RK", maxHours: 24 },
];

// Create faculty login users from faculty list
const FACULTY_LOGIN_USERS = FACULTY_LIST.map(faculty => ({
  id: faculty.id,
  email: faculty.email,
  password: "faculty123",
  role: "faculty",
  name: faculty.name,
  avatar: faculty.avatar,
  school: faculty.school,
  designation: faculty.designation,
  course: faculty.course,
  passwordChanged: true
}));

export const MOCK_USERS = [
  { id: 1, email: "dean@university.edu", password: "dean123", role: "admin", name: "Dr. Shobha G", avatar: "SAG", school: "Central Administration", passwordChanged: true },
  { id: 2, email: "coordinator@university.edu", password: "coord123", role: "coordinator", name: "Prof. Meera Nair", avatar: "MN", school: "Timetable Office", passwordChanged: true },
  ...FACULTY_LOGIN_USERS,
  // Students
  { id: 23, email: "student.btech@university.edu", password: "student123", role: "student", name: "Rohan Mehta", avatar: "RM", course: "BTech", semester: 2, section: "A", passwordChanged: true },
  { id: 24, email: "student.bsc@university.edu", password: "student123", role: "student", name: "Priya Sharma", avatar: "PS", course: "BSc", semester: 1, section: "B", passwordChanged: true },
  { id: 25, email: "student.bca@university.edu", password: "student123", role: "student", name: "Arjun Kumar", avatar: "AK", course: "BCA", semester: 2, section: "C", passwordChanged: true },
  // Director
  { id: 26, email: "director@university.edu", password: "director123", role: "director", name: "Dr. Sudhakar K N", avatar: "SKN", school: "School of CSE", designation: "Programme Director - B.Tech", passwordChanged: true },
  // EA
  { id: 27, email: "ea@university.edu", password: "ea123", role: "ea", name: "Sarah Johnson", avatar: "SJ", school: "Dean's Office", passwordChanged: true },
  // Visiting Faculty
  { id: 28, email: "visiting@university.edu", password: "visiting123", role: "visiting_faculty", name: "Dr. James Wilson", avatar: "JW", school: "SoCSE", designation: "Visiting Professor", course: "BTech", passwordChanged: true },
];

// Courses, Semesters, Sections
export const COURSES = ["BTech", "BSc", "BCA"];
export const SEMESTERS = [4];
export const SECTIONS = ["A", "B", "C"];

// Exam Types and Subject Types
export const EXAM_TYPES = ["SEE", "Practical", "Seminar"];
export const SUBJECT_TYPES = ["Core", "Major", "Minor", "General Elective"];

// Workload limits
export const WORKLOAD_LIMITS = {
  maxHoursPerWeek: 24,
  maxTheoryClasses: 20,
  maxLabClasses: 12,
  maxPrepHours: 8
};

// Default faculty
export const DEFAULT_FACULTY = FACULTY_LIST;

// Subject to Faculty Mapping (Updated - removed 106, added subjects to 107)
export const SUBJECT_FACULTY_MAPPING = {
  "Probability and Statistics": [101, 102, 103, 104, 105, 107],
  "Object Oriented Programming with Java": [108, 109, 110, 111, 112, 113, 114, 115, 116],
  "Agile Software Engineering and DevOps": [117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127],
  "Deep Learning": [119, 128, 129, 130, 120, 131, 132, 133],
  "Mobile App Development Essentials": [134, 113, 118, 135, 136, 137],
  "Deep Learning / Machine Learning for Data Science": [130, 138, 120, 133],
  "Machine Learning for Data Science": [130, 132],
  "Incident Response and Digital Forensics": [139, 140],
  "Full Stack Application Development": [141, 142]
};

// Faculty to Subjects Mapping (Updated - removed 106, added Probability and Statistics to 107)
export const FACULTY_SUBJECTS_MAPPING = {
  101: ["Probability and Statistics"],
  102: ["Probability and Statistics"],
  103: ["Probability and Statistics"],
  104: ["Probability and Statistics"],
  105: ["Probability and Statistics"],
  107: ["Probability and Statistics"],
  108: ["Object Oriented Programming with Java"],
  109: ["Object Oriented Programming with Java"],
  110: ["Object Oriented Programming with Java"],
  111: ["Object Oriented Programming with Java"],
  112: ["Object Oriented Programming with Java"],
  113: ["Object Oriented Programming with Java", "Mobile App Development Essentials"],
  114: ["Object Oriented Programming with Java"],
  115: ["Object Oriented Programming with Java"],
  116: ["Object Oriented Programming with Java"],
  117: ["Agile Software Engineering and DevOps"],
  118: ["Agile Software Engineering and DevOps", "Mobile App Development Essentials"],
  119: ["Agile Software Engineering and DevOps", "Deep Learning"],
  120: ["Agile Software Engineering and DevOps", "Deep Learning", "Deep Learning / Machine Learning for Data Science"],
  121: ["Agile Software Engineering and DevOps"],
  122: ["Agile Software Engineering and DevOps"],
  123: ["Agile Software Engineering and DevOps"],
  124: ["Agile Software Engineering and DevOps"],
  125: ["Agile Software Engineering and DevOps"],
  126: ["Agile Software Engineering and DevOps"],
  127: ["Agile Software Engineering and DevOps"],
  128: ["Deep Learning"],
  129: ["Deep Learning"],
  130: ["Deep Learning", "Deep Learning / Machine Learning for Data Science", "Machine Learning for Data Science"],
  131: ["Deep Learning"],
  132: ["Deep Learning", "Machine Learning for Data Science"],
  133: ["Deep Learning", "Deep Learning / Machine Learning for Data Science"],
  134: ["Mobile App Development Essentials"],
  135: ["Mobile App Development Essentials"],
  136: ["Mobile App Development Essentials"],
  137: ["Mobile App Development Essentials"],
  138: ["Deep Learning / Machine Learning for Data Science"],
  139: ["Incident Response and Digital Forensics"],
  140: ["Incident Response and Digital Forensics"],
  141: ["Full Stack Application Development"],
  142: ["Full Stack Application Development"]
};

// Default Subjects - Updated for Semester 4
export const DEFAULT_SUBJECTS = [
  // Probability and Statistics
  { id: "SUB101", code: "MA101", name: "Probability and Statistics", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Theory", theoryClassesPerWeek: 4, labPeriodsPerWeek: 0, totalWeeklyClasses: 4, approvalStatus: "pending", examType: "SEE", subjectType: "Core" },
  
  // Object Oriented Programming with Java
  { id: "SUB102", code: "CS201", name: "Object Oriented Programming with Java", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Core" },
  
  // Agile Software Engineering and DevOps
  { id: "SUB103", code: "CS202", name: "Agile Software Engineering and DevOps", dept: "CSE", course: "BTech", semester: 4, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "Seminar", subjectType: "Major" },
  
  // Deep Learning
  { id: "SUB104", code: "CS301", name: "Deep Learning", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
  
  // Mobile App Development Essentials
  { id: "SUB105", code: "CS203", name: "Mobile App Development Essentials", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 3, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Minor" },
  
  // Deep Learning / Machine Learning for Data Science
  { id: "SUB106", code: "CS302", name: "Deep Learning / Machine Learning for Data Science", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
  
  // Machine Learning for Data Science
  { id: "SUB107", code: "CS303", name: "Machine Learning for Data Science", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 3, labPeriodsPerWeek: 2, totalWeeklyClasses: 5, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
  
  // Incident Response and Digital Forensics
  { id: "SUB108", code: "CS401", name: "Incident Response and Digital Forensics", dept: "CSE", course: "BTech", semester: 4, credits: 3, modules: 4, type: "Theory", theoryClassesPerWeek: 3, labPeriodsPerWeek: 0, totalWeeklyClasses: 3, approvalStatus: "pending", examType: "SEE", subjectType: "Major" },
  
  // Full Stack Application Development
  { id: "SUB109", code: "CS204", name: "Full Stack Application Development", dept: "CSE", course: "BTech", semester: 4, credits: 4, modules: 5, type: "Both", theoryClassesPerWeek: 2, labPeriodsPerWeek: 4, totalWeeklyClasses: 6, approvalStatus: "pending", examType: "Practical", subjectType: "Major" },
];

// Per-faculty preference records (one row per faculty)
export const DEFAULT_SUBJECT_PREFERENCES = (() => {
  return buildSocseSubjectPreferences(FACULTY_LIST).map((p, i) => ({
    ...p,
    id: i + 1,
    cycleId: null,
    cycleNumber: 1,
    lockedAllocations: [],
    provisionalSubjectIds: [],
    refloatEligible: false,
    schoolId: "SoCSE",
  }));
})();

// Default Rooms
export const DEFAULT_ROOMS = [
  { id: "R001", name: "Hall 201", type: "Theory", capacity: 60 },
  { id: "R002", name: "Hall 202", type: "Theory", capacity: 60 },
  { id: "R003", name: "Hall 203", type: "Theory", capacity: 60 },
  { id: "R004", name: "Hall 301", type: "Theory", capacity: 50 },
  { id: "R005", name: "Hall 302", type: "Theory", capacity: 50 },
  { id: "R006", name: "Hall 303", type: "Theory", capacity: 50 },
  { id: "R007", name: "Hall 304", type: "Theory", capacity: 50 },
  { id: "R008", name: "Hall 305", type: "Theory", capacity: 50 },
  { id: "R009", name: "Lab 1", type: "Lab", capacity: 30 },
  { id: "R010", name: "Lab 2", type: "Lab", capacity: 30 },
  { id: "R011", name: "Lab 3", type: "Lab", capacity: 30 },
  { id: "R012", name: "Lab 4", type: "Lab", capacity: 30 },
  { id: "R013", name: "Lab 5", type: "Lab", capacity: 30 },
  { id: "R014", name: "Lab 6", type: "Lab", capacity: 30 },
  { id: "R015", name: "Hall 306", type: "Theory", capacity: 50 },
  { id: "R016", name: "Hall 307", type: "Theory", capacity: 50 },
  { id: "R017", name: "Hall 308", type: "Theory", capacity: 50 },
  { id: "R018", name: "Hall 309", type: "Theory", capacity: 50 },
  { id: "R019", name: "Lab 7", type: "Lab", capacity: 30 },
  { id: "R020", name: "Lab 8", type: "Lab", capacity: 30 },
];

// Default Timetable Configuration
export const DEFAULT_TIMETABLE_CONFIG = {
  startTime: "09:10",
  endTime: "16:50",
  classDuration: 50,
  breakDuration: 10,
  lunchBreak: { start: "12:30", duration: 40 },
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  blockedSlotWindows: [],
};

// Default semester details
export const DEFAULT_SEMESTER_DETAILS = {};

// Default Calendar Events
export const DEFAULT_CALENDAR_EVENTS = [
  { id: 1, title: "Semester Begins", date: "2025-01-10", type: "academic" },
  { id: 2, title: "Mid-Semester Exams", date: "2025-03-01", type: "exam" },
  { id: 3, title: "End Semester Exams", date: "2025-05-15", type: "exam" },
  { id: 4, title: "Timetable Release", date: "2025-01-05", type: "admin" },
];

// Default Form Status
export const DEFAULT_FORM_STATUS = {
  isFloated: false,
  floatedDate: null,
  floatedBy: null,
  semester: "2025",
  activeAcademicSemester: 4,
  deadline: null,
  activeCycleId: null,
  allocationVersion: 0,
};

// Default Class Teachers
export const DEFAULT_CLASS_TEACHERS = {};

// Default Course Leads
export const DEFAULT_COURSE_LEADS = {};

// Default EA Permissions
export const DEFAULT_EA_PERMISSIONS = {
  subjectApproval: false,
  preferenceApproval: false,
  courseApproval: false,
  timetableGeneration: false,
  viewReports: true,
  manageFaculty: false,
  viewAllData: true
};

// Default Visiting Faculty Permissions
export const DEFAULT_VISITING_FACULTY_PERMISSIONS = {
  canViewTimetable: true,
  canViewSyllabus: true,
  canUpdateSyllabus: false,
  canViewProfile: true,
  canRequestLeave: true,
  canViewStudents: false,
  canSubmitGrades: false,
  canAccessPreferences: false,
  canAccessCourseDetails: false,
  canRaiseIssues: true,
  maxHoursPerWeek: 8
};

export const DEFAULT_SUBJECT_DELETION_REQUESTS = [];

// Faculty Location Storage Key
export const FACULTY_LOCATION_STORAGE_KEY = 'acadplan_faculty_location';

// Storage Keys
export const STORAGE_KEYS = {
  FACULTY: 'acadplan_faculty',
  SUBJECT_PREFERENCES: 'acadplan_subject_preferences',
  SUBJECTS: 'acadplan_subjects',
  COURSE_DETAILS: 'acadplan_course_details',
  TIMETABLE: 'acadplan_timetable',
  SYLLABUS_PROGRESS: 'acadplan_syllabus_progress',
  SECTIONS: 'acadplan_sections',
  ROOMS: 'acadplan_rooms',
  TIMETABLE_CONFIG: 'acadplan_timetable_config',
  SEMESTER_DETAILS: 'acadplan_semester_details',
  FLAGGED_ISSUES: 'acadplan_flagged_issues',
  STUDENT_PROGRESS: 'acadplan_student_progress',
  DEAN_APPROVALS: 'acadplan_dean_approvals',
  LEAVE_REQUESTS: 'acadplan_leave_requests',
  CALENDAR_EVENTS: 'acadplan_calendar_events',
  FORM_STATUS: 'acadplan_form_status',
  PREFERENCE_SETTINGS: 'acadplan_preference_settings',
  FACULTY_PREFERENCE_FORM: 'acadplan_faculty_preference_form',
  FACULTY_SUBMISSIONS: 'acadplan_faculty_submissions',
  CLASS_TEACHERS: 'acadplan_class_teachers',
  COURSE_LEADS: 'acadplan_course_leads',
  APPOINTMENTS: 'acadplan_appointments',
  EA_PERMISSIONS: 'acadplan_ea_permissions',
  MOCK_USERS: 'acadplan_mock_users',
  VISITING_FACULTY_PERMISSIONS: 'acadplan_visiting_faculty_permissions',
  VISITING_FACULTY_SYLLABUS: 'acadplan_visiting_faculty_syllabus',
  VISITING_FACULTY_TIMETABLE: 'acadplan_visiting_faculty_timetable',
  SUBJECT_DELETION_REQUESTS: 'acadplan_subject_deletion_requests',
  FACULTY_LOCATION: 'acadplan_faculty_location'
};