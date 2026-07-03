// // // src/AppState.js
// // import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "./utils/storage";
// // import { 
// //   DEFAULT_FACULTY, 
// //   DEFAULT_SUBJECTS, 
// //   DEFAULT_SUBJECT_PREFERENCES, 
// //   DEFAULT_ROOMS, 
// //   DEFAULT_TIMETABLE_CONFIG, 
// //   DEFAULT_SEMESTER_DETAILS,
// //   DEFAULT_CALENDAR_EVENTS,
// //   COURSES,
// //   SEMESTERS,
// //   SECTIONS
// // } from "./data/mockData";

// // // Helper function to calculate syllabus progress
// // const calculateSyllabusProgress = (completedModules, totalModules) => {
// //   return (completedModules / totalModules) * 100;
// // };

// // // Helper function to generate time slots with lunch break
// // const generateTimeSlotsUtil = (config) => {
// //   const slots = [];
// //   const start = new Date(`1970-01-01T${config.startTime}:00`);
// //   const end = new Date(`1970-01-01T${config.endTime}:00`);
  
// //   let current = new Date(start);
// //   let periodNumber = 1;
  
// //   // Parse lunch break times
// //   const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
// //   const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);
  
// //   while (current < end) {
// //     const timeStr = current.toTimeString().substring(0, 5);
// //     const endTime = new Date(current.getTime() + config.classDuration * 60000);
// //     const endTimeStr = endTime.toTimeString().substring(0, 5);
    
// //     // Check if current time overlaps with lunch break
// //     if (current >= lunchStart && current < lunchEnd) {
// //       // Add lunch break slot
// //       slots.push({
// //         time: timeStr,
// //         endTime: endTimeStr,
// //         period: "LUNCH",
// //         isLunch: true,
// //         label: "LUNCH BREAK"
// //       });
// //       // Skip to end of lunch break
// //       current = new Date(lunchEnd);
// //     } else {
// //       // Add regular class slot
// //       slots.push({
// //         time: timeStr,
// //         endTime: endTimeStr,
// //         period: `P${periodNumber}`,
// //         isLunch: false,
// //         label: `${timeStr} - ${endTimeStr}`
// //       });
// //       periodNumber++;
// //       // Move to next slot (class duration + break)
// //       current = new Date(current.getTime() + config.classDuration * 60000 + config.breakDuration * 60000);
// //     }
// //   }
  
// //   return slots;
// // };

// // export const AppState = {
// //   // Data stores
// //   faculty: loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY),
// //   subjects: loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS),
// //   subjectPreferences: loadFromStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, DEFAULT_SUBJECT_PREFERENCES),
// //   courseDetails: loadFromStorage(STORAGE_KEYS.COURSE_DETAILS, []),
// //   timetable: loadFromStorage(STORAGE_KEYS.TIMETABLE, []),
// //   syllabusProgress: loadFromStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, {}),
// //   rooms: loadFromStorage(STORAGE_KEYS.ROOMS, DEFAULT_ROOMS),
// //   timetableConfig: loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG),
// //   semesterDetails: loadFromStorage(STORAGE_KEYS.SEMESTER_DETAILS, DEFAULT_SEMESTER_DETAILS),
// //   flaggedIssues: loadFromStorage(STORAGE_KEYS.FLAGGED_ISSUES, []),
// //   studentProgress: loadFromStorage(STORAGE_KEYS.STUDENT_PROGRESS, {}),
// //   deanApprovals: loadFromStorage(STORAGE_KEYS.DEAN_APPROVALS, {}),
  
// //   // Helper functions
// //   getFacultyById: (id) => {
// //     return AppState.faculty.find(f => f.id === id);
// //   },
  
// //   getCourseDetailsByFacultyId: (facultyId) => {
// //     return AppState.courseDetails.filter(c => c.facultyId === facultyId);
// //   },
  
// //   updateFacultyRemainingHours: (facultyId, assignedHours) => {
// //     const faculty = AppState.faculty.find(f => f.id === facultyId);
// //     if (faculty) {
// //       faculty.assignedHours += assignedHours;
// //       faculty.remainingHours = faculty.maxHours - faculty.assignedHours;
// //       saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
// //     }
// //   },
  
// //   getPreferenceByFacultyId: (facultyId) => {
// //     return AppState.subjectPreferences.find(p => p.facultyId === facultyId);
// //   },
  
// //   submitSubjectPreferences: (facultyId, preferences) => {
// //     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
// //     if (pref) {
// //       pref.submitted = true;
// //       pref.preferences = preferences;
// //       pref.status = "pending";
// //       pref.feedback = "";
// //       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
// //     }
// //   },
  
// //   updatePreferenceStatus: (facultyId, status, feedback = "", allocatedSubjects = []) => {
// //     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
// //     if (pref) {
// //       pref.status = status;
// //       pref.feedback = feedback;
      
// //       if (status === "approved" && allocatedSubjects.length > 0) {
// //         pref.allocatedSubjects = allocatedSubjects;
        
// //         allocatedSubjects.forEach(subjectId => {
// //           const subject = AppState.subjects.find(s => s.id === subjectId);
// //           if (subject) {
// //             AppState.updateFacultyRemainingHours(facultyId, subject.totalWeeklyClasses);
// //           }
// //         });
// //       }
      
// //       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
// //     }
// //   },
  
// //   updateSemesterDetails: (course, semester, details) => {
// //     if (!AppState.semesterDetails[course]) {
// //       AppState.semesterDetails[course] = {};
// //     }
// //     AppState.semesterDetails[course][semester] = details;
// //     saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
// //   },
  
// //   getSubjectsForCourseAndSemester: (course, semester) => {
// //     const details = AppState.semesterDetails[course]?.[semester];
// //     if (!details) return [];
    
// //     return details.subjects.map(subjectId => 
// //       AppState.subjects.find(s => s.id === subjectId)
// //     ).filter(s => s);
// //   },
  
// //   submitCourseDetails: (facultyId, courses) => {
// //     const coursesWithDeanStatus = courses.map(course => ({
// //       ...course,
// //       deanStatus: "pending",
// //       coordinatorStatus: "pending",
// //       deanFeedback: "",
// //       coordinatorFeedback: ""
// //     }));
    
// //     AppState.courseDetails = AppState.courseDetails.filter(c => c.facultyId !== facultyId);
// //     AppState.courseDetails.push(...coursesWithDeanStatus);
// //     saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    
// //     courses.forEach(course => {
// //       const subject = AppState.subjects.find(s => s.id === course.subjectId);
// //       if (subject) {
// //         const progressKey = `${facultyId}_${course.subjectId}`;
// //         AppState.syllabusProgress[progressKey] = {
// //           facultyId,
// //           facultyName: AppState.getFacultyById(facultyId)?.name,
// //           subjectId: course.subjectId,
// //           subjectName: subject.name,
// //           subjectCode: subject.code,
// //           course: course.course,
// //           semester: course.semester,
// //           sections: course.sections,
// //           totalModules: course.modules,
// //           completedModules: 0,
// //           modules: Array(course.modules).fill(false),
// //           lastUpdated: new Date().toISOString(),
// //           completionPercentage: 0
// //         };
// //       }
// //     });
// //     saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
// //   },
  
// //   updateCourseDetailCoordinatorStatus: (courseId, status, feedback = "") => {
// //     const course = AppState.courseDetails.find(c => c.id === courseId);
// //     if (course) {
// //       course.coordinatorStatus = status;
// //       course.coordinatorFeedback = feedback;
// //       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
// //     }
// //   },
  
// //   updateCourseDetailDeanStatus: (courseId, status, feedback = "") => {
// //     const course = AppState.courseDetails.find(c => c.id === courseId);
// //     if (course) {
// //       course.deanStatus = status;
// //       course.deanFeedback = feedback;
// //       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
      
// //       if (status === "approved") {
// //         AppState.checkSyllabusDiscrepancy(course.facultyId, course.subjectId);
// //       }
// //     }
// //   },
  
// //   checkSyllabusDiscrepancy: (facultyId, subjectId) => {
// //     const facultyProgress = AppState.getSyllabusProgress(facultyId, subjectId);
// //     if (!facultyProgress) return;
    
// //     for (const key in AppState.studentProgress) {
// //       if (key.includes(subjectId)) {
// //         const studentProgress = AppState.studentProgress[key];
// //         const facultyCompleted = facultyProgress.completedModules;
// //         const studentCompleted = studentProgress.completedModules;
// //         const threshold = Math.ceil(facultyProgress.totalModules * 0.1);
        
// //         if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
// //           const issue = {
// //             id: Date.now() + Math.random(),
// //             type: "student_faculty_discrepancy",
// //             subjectId,
// //             subjectName: facultyProgress.subjectName,
// //             facultyProgress: facultyCompleted,
// //             studentProgress: studentCompleted,
// //             facultyId,
// //             studentId: studentProgress.studentId,
// //             timestamp: new Date().toISOString(),
// //             resolved: false
// //           };
          
// //           const exists = AppState.flaggedIssues.some(i => 
// //             i.type === "student_faculty_discrepancy" && 
// //             i.subjectId === subjectId && 
// //             i.facultyId === facultyId &&
// //             i.studentId === studentProgress.studentId &&
// //             !i.resolved
// //           );
          
// //           if (!exists) {
// //             AppState.flaggedIssues.push(issue);
// //             saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
// //           }
// //         }
// //       }
// //     }
// //   },
  
// //   updateSyllabusProgress: (facultyId, subjectId, moduleIndex, completed) => {
// //     const progressKey = `${facultyId}_${subjectId}`;
// //     if (AppState.syllabusProgress[progressKey]) {
// //       const progress = AppState.syllabusProgress[progressKey];
// //       progress.modules[moduleIndex] = completed;
// //       progress.completedModules = progress.modules.filter(m => m).length;
// //       progress.lastUpdated = new Date().toISOString();
// //       progress.completionPercentage = calculateSyllabusProgress(
// //         progress.completedModules, 
// //         progress.totalModules
// //       );
      
// //       saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
// //       AppState.checkSyllabusDiscrepancy(facultyId, subjectId);
// //     }
// //   },
  
// //   updateStudentProgress: (studentId, subjectId, moduleIndex, completed) => {
// //     const key = `${studentId}_${subjectId}`;
// //     if (!AppState.studentProgress[key]) {
// //       const subject = AppState.subjects.find(s => s.id === subjectId);
// //       AppState.studentProgress[key] = {
// //         studentId,
// //         subjectId,
// //         subjectName: subject?.name,
// //         totalModules: subject?.modules || 0,
// //         completedModules: 0,
// //         modules: Array(subject?.modules || 0).fill(false),
// //         lastUpdated: new Date().toISOString(),
// //       };
// //     }
    
// //     const progress = AppState.studentProgress[key];
// //     progress.modules[moduleIndex] = completed;
// //     progress.completedModules = progress.modules.filter(m => m).length;
// //     progress.lastUpdated = new Date().toISOString();
    
// //     saveToStorage(STORAGE_KEYS.STUDENT_PROGRESS, AppState.studentProgress);
    
// //     const facultyProgress = AppState.getSyllabusProgressForSubject(subjectId);
// //     if (facultyProgress) {
// //       const facultyCompleted = facultyProgress.completedModules;
// //       const studentCompleted = progress.completedModules;
// //       const threshold = Math.ceil(progress.totalModules * 0.1);
      
// //       if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
// //         const issue = {
// //           id: Date.now(),
// //           type: "student_faculty_discrepancy",
// //           subjectId,
// //           subjectName: progress.subjectName,
// //           facultyProgress: facultyCompleted,
// //           studentProgress: studentCompleted,
// //           facultyId: facultyProgress.facultyId,
// //           studentId,
// //           timestamp: new Date().toISOString(),
// //           resolved: false
// //         };
        
// //         const exists = AppState.flaggedIssues.some(i => 
// //           i.type === "student_faculty_discrepancy" && 
// //           i.subjectId === subjectId && 
// //           i.facultyId === facultyProgress.facultyId &&
// //           i.studentId === studentId &&
// //           !i.resolved
// //         );
        
// //         if (!exists) {
// //           AppState.flaggedIssues.push(issue);
// //           saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
// //         }
// //       }
// //     }
// //   },
  
// //   getStudentProgress: (studentId, subjectId) => {
// //     const key = `${studentId}_${subjectId}`;
// //     return AppState.studentProgress[key] || null;
// //   },
  
// //   getSyllabusProgressForSubject: (subjectId) => {
// //     for (const key in AppState.syllabusProgress) {
// //       if (key.includes(subjectId)) {
// //         return AppState.syllabusProgress[key];
// //       }
// //     }
// //     return null;
// //   },
  
// //   getSyllabusProgress: (facultyId, subjectId) => {
// //     const progressKey = `${facultyId}_${subjectId}`;
// //     return AppState.syllabusProgress[progressKey] || null;
// //   },
  
// //   updateTimetableConfig: (config) => {
// //     AppState.timetableConfig = config;
// //     saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, config);
// //   },
  
// //   generateTimeSlots: (config) => {
// //     return generateTimeSlotsUtil(config);
// //   },
  
// //   generateTimetable: () => {
// //     console.log("=== GENERATE TIMETABLE CALLED ===");
// //     console.log("Course details:", AppState.courseDetails);
    
// //     // Only include courses approved by dean
// //     const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
// //     console.log("Approved courses:", approvedCourses);
// //     console.log("Approved courses count:", approvedCourses.length);
    
// //     if (approvedCourses.length === 0) {
// //       console.warn("No approved courses found. Cannot generate timetable.");
// //       return [];
// //     }
    
// //     const config = AppState.timetableConfig;
// //     console.log("Timetable config:", config);
    
// //     // Generate time slots with lunch break
// //     const timeSlots = AppState.generateTimeSlots(config);
// //     const validTimeSlots = timeSlots.filter(s => !s.isLunch).map(s => s.time);
// //     console.log("Valid time slots (excluding lunch):", validTimeSlots);
// //     console.log("Lunch slot present:", timeSlots.some(s => s.isLunch));
    
// //     // Generate timetable for each section
// //     const timetable = [];
// //     let id = 1;
    
// //     // Track faculty and room assignments to avoid conflicts
// //     const facultySchedule = {};
// //     const roomSchedule = {};
    
// //     // For each course, semester, and section
// //     COURSES.forEach(course => {
// //       SEMESTERS.forEach(semester => {
// //         SECTIONS.forEach(section => {
// //           // Get approved courses for this combination
// //           const sectionCourses = approvedCourses.filter(c => 
// //             c.course === course && c.semester === semester
// //           );
          
// //           sectionCourses.forEach(courseDetail => {
// //             const subject = AppState.subjects.find(s => s.id === courseDetail.subjectId);
// //             if (!subject) {
// //               console.warn(`Subject not found for ID: ${courseDetail.subjectId}`);
// //               return;
// //             }
            
// //             const faculty = AppState.faculty.find(f => f.id === courseDetail.facultyId);
// //             if (!faculty) {
// //               console.warn(`Faculty not found for ID: ${courseDetail.facultyId}`);
// //               return;
// //             }
            
// //             console.log(`Processing ${subject.name} for ${faculty.name} - ${course} Sem ${semester} Sec ${section}`);
            
// //             // Allocate theory classes
// //             for (let i = 0; i < subject.theoryClassesPerWeek; i++) {
// //               let allocated = false;
// //               let attempts = 0;
              
// //               while (!allocated && attempts < 100) {
// //                 const day = config.days[Math.floor(Math.random() * config.days.length)];
// //                 const timeSlot = Math.floor(Math.random() * validTimeSlots.length);
// //                 const time = validTimeSlots[timeSlot];
                
// //                 const facultyKey = `${day}_${time}_${faculty.id}`;
// //                 if (facultySchedule[facultyKey]) {
// //                   attempts++;
// //                   continue;
// //                 }
                
// //                 // Find available theory room
// //                 let availableRoom = null;
// //                 const theoryRooms = AppState.rooms.filter(r => r.type === "Theory");
                
// //                 for (const room of theoryRooms) {
// //                   const roomKey = `${day}_${time}_${room.name}`;
// //                   if (!roomSchedule[roomKey]) {
// //                     availableRoom = room;
// //                     break;
// //                   }
// //                 }
                
// //                 if (!availableRoom) {
// //                   attempts++;
// //                   continue;
// //                 }
                
// //                 timetable.push({
// //                   id: id++,
// //                   course,
// //                   semester,
// //                   section,
// //                   day,
// //                   time,
// //                   subject: subject.name,
// //                   subjectId: subject.id,
// //                   subjectCode: subject.code,
// //                   facultyId: faculty.id,
// //                   facultyName: faculty.name,
// //                   facultyAvatar: faculty.avatar,
// //                   room: availableRoom.name,
// //                   type: "theory",
// //                   color: faculty.color
// //                 });
                
// //                 facultySchedule[facultyKey] = true;
// //                 roomSchedule[`${day}_${time}_${availableRoom.name}`] = true;
// //                 allocated = true;
// //               }
              
// //               if (!allocated) {
// //                 console.warn(`Could not allocate theory class for ${subject.name} after 100 attempts`);
// //               }
// //             }
            
// //             // Allocate lab periods (consecutive periods)
// //             if (subject.labPeriodsPerWeek > 0) {
// //               for (let i = 0; i < subject.labPeriodsPerWeek; i += 2) {
// //                 let allocated = false;
// //                 let attempts = 0;
                
// //                 while (!allocated && attempts < 100) {
// //                   const day = config.days[Math.floor(Math.random() * config.days.length)];
// //                   const timeSlot = Math.floor(Math.random() * (validTimeSlots.length - 1));
// //                   const time1 = validTimeSlots[timeSlot];
// //                   const time2 = validTimeSlots[timeSlot + 1];
                  
// //                   const facultyKey1 = `${day}_${time1}_${faculty.id}`;
// //                   const facultyKey2 = `${day}_${time2}_${faculty.id}`;
                  
// //                   if (facultySchedule[facultyKey1] || facultySchedule[facultyKey2]) {
// //                     attempts++;
// //                     continue;
// //                   }
                  
// //                   // Find available lab room for both slots
// //                   let availableRoom = null;
// //                   const labRooms = AppState.rooms.filter(r => r.type === "Lab");
                  
// //                   for (const room of labRooms) {
// //                     const roomKey1 = `${day}_${time1}_${room.name}`;
// //                     const roomKey2 = `${day}_${time2}_${room.name}`;
                    
// //                     if (!roomSchedule[roomKey1] && !roomSchedule[roomKey2]) {
// //                       availableRoom = room;
// //                       break;
// //                     }
// //                   }
                  
// //                   if (!availableRoom) {
// //                     attempts++;
// //                     continue;
// //                   }
                  
// //                   const labSlot1 = {
// //                     id: id++,
// //                     course,
// //                     semester,
// //                     section,
// //                     day,
// //                     time: time1,
// //                     subject: `${subject.name} Lab`,
// //                     subjectId: subject.id,
// //                     subjectCode: subject.code,
// //                     facultyId: faculty.id,
// //                     facultyName: faculty.name,
// //                     facultyAvatar: faculty.avatar,
// //                     room: availableRoom.name,
// //                     type: "lab",
// //                     color: faculty.color
// //                   };
                  
// //                   const labSlot2 = {
// //                     ...labSlot1,
// //                     id: id++,
// //                     time: time2
// //                   };
                  
// //                   timetable.push(labSlot1, labSlot2);
// //                   facultySchedule[facultyKey1] = true;
// //                   facultySchedule[facultyKey2] = true;
// //                   roomSchedule[`${day}_${time1}_${availableRoom.name}`] = true;
// //                   roomSchedule[`${day}_${time2}_${availableRoom.name}`] = true;
// //                   allocated = true;
// //                 }
                
// //                 if (!allocated) {
// //                   console.warn(`Could not allocate lab for ${subject.name} after 100 attempts`);
// //                 }
// //               }
// //             }
// //           });
// //         });
// //       });
// //     });
    
// //     console.log(`Generated ${timetable.length} timetable slots`);
// //     AppState.timetable = timetable;
// //     saveToStorage(STORAGE_KEYS.TIMETABLE, timetable);
    
// //     return timetable;
// //   },
  
// //   getFacultySchedule: (facultyId) => {
// //     return AppState.timetable.filter(t => t.facultyId === facultyId);
// //   },
  
// //   getStudentSchedule: (course, semester, section) => {
// //     return AppState.timetable.filter(t => 
// //       t.course === course && 
// //       t.semester === semester && 
// //       t.section === section
// //     );
// //   },
  
// //   checkAllConflicts: () => {
// //     const conflicts = [];
    
// //     for (let i = 0; i < AppState.timetable.length; i++) {
// //       for (let j = i + 1; j < AppState.timetable.length; j++) {
// //         const a = AppState.timetable[i];
// //         const b = AppState.timetable[j];
        
// //         if (a.day === b.day && a.time === b.time) {
// //           if (a.facultyId === b.facultyId) {
// //             conflicts.push({
// //               type: "faculty",
// //               message: `${a.facultyName} assigned to both ${a.subject} (${a.course} Sem ${a.semester} Sec ${a.section}) and ${b.subject} (${b.course} Sem ${b.semester} Sec ${b.section}) at ${a.day} ${a.time}`
// //             });
// //           }
          
// //           if (a.room === b.room) {
// //             conflicts.push({
// //               type: "room",
// //               message: `Room ${a.room} assigned to both ${a.subject} (${a.course} Sem ${a.semester} Sec ${a.section}) and ${b.subject} (${b.course} Sem ${b.semester} Sec ${b.section}) at ${a.day} ${a.time}`
// //             });
// //           }
// //         }
// //       }
// //     }
    
// //     return conflicts;
// //   },
  
// //   resetPreferenceForm: (facultyId) => {
// //     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
// //     if (pref) {
// //       pref.submitted = false;
// //       pref.status = "pending";
// //       pref.feedback = "";
// //       pref.preferences = [];
// //       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
// //     }
// //   },
  
// //   getFlaggedIssues: () => {
// //     return AppState.flaggedIssues.filter(issue => !issue.resolved);
// //   },
  
// //   resolveFlaggedIssue: (issueId) => {
// //     const issue = AppState.flaggedIssues.find(i => i.id === issueId);
// //     if (issue) {
// //       issue.resolved = true;
// //       saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
// //     }
// //   },
  
// //   getPendingDeanApprovals: () => {
// //     return AppState.courseDetails.filter(c => 
// //       c.coordinatorStatus === "approved" && 
// //       c.deanStatus === "pending"
// //     );
// //   },
  
// //   getPendingCoordinatorApprovals: () => {
// //     return AppState.courseDetails.filter(c => 
// //       c.coordinatorStatus === "pending"
// //     );
// //   },
  
// //   initializeStorage: () => {
// //     if (!localStorage.getItem(STORAGE_KEYS.FACULTY)) {
// //       saveToStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.SUBJECTS)) {
// //       saveToStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.SUBJECT_PREFERENCES)) {
// //       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, DEFAULT_SUBJECT_PREFERENCES);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.ROOMS)) {
// //       saveToStorage(STORAGE_KEYS.ROOMS, DEFAULT_ROOMS);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.TIMETABLE_CONFIG)) {
// //       saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.SEMESTER_DETAILS)) {
// //       saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, DEFAULT_SEMESTER_DETAILS);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.FLAGGED_ISSUES)) {
// //       saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, []);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS)) {
// //       saveToStorage(STORAGE_KEYS.STUDENT_PROGRESS, {});
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.DEAN_APPROVALS)) {
// //       saveToStorage(STORAGE_KEYS.DEAN_APPROVALS, {});
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.LEAVE_REQUESTS)) {
// //       saveToStorage(STORAGE_KEYS.LEAVE_REQUESTS, []);
// //     }
// //     if (!localStorage.getItem(STORAGE_KEYS.CALENDAR_EVENTS)) {
// //       saveToStorage(STORAGE_KEYS.CALENDAR_EVENTS, DEFAULT_CALENDAR_EVENTS);
// //     }
// //   },
// // };

// // // Initialize storage on load
// // AppState.initializeStorage();

// // // Make AppState available globally for debugging
// // if (typeof window !== 'undefined') {
// //   window.AppState = AppState;
// // }

// // src/AppState.js
// import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "./utils/storage";
// import { 
//   DEFAULT_FACULTY, 
//   DEFAULT_SUBJECTS, 
//   DEFAULT_SUBJECT_PREFERENCES, 
//   DEFAULT_ROOMS, 
//   DEFAULT_TIMETABLE_CONFIG, 
//   DEFAULT_SEMESTER_DETAILS,
//   DEFAULT_CALENDAR_EVENTS,
//   COURSES,
//   SEMESTERS,
//   SECTIONS
// } from "./data/mockData";

// // Helper function to calculate syllabus progress
// const calculateSyllabusProgress = (completedModules, totalModules) => {
//   return totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
// };

// // Helper function to generate time slots with lunch break
// const generateTimeSlotsUtil = (config) => {
//   const slots = [];
//   const start = new Date(`1970-01-01T${config.startTime}:00`);
//   const end = new Date(`1970-01-01T${config.endTime}:00`);
  
//   let current = new Date(start);
//   let periodNumber = 1;
  
//   // Parse lunch break times
//   const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
//   const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);
  
//   console.log("Generating time slots with config:", config);
//   console.log("Lunch break:", lunchStart, "to", lunchEnd);
  
//   while (current < end) {
//     const timeStr = current.toTimeString().substring(0, 5);
//     const endTime = new Date(current.getTime() + config.classDuration * 60000);
//     const endTimeStr = endTime.toTimeString().substring(0, 5);
    
//     // Check if current time overlaps with lunch break
//     if (current >= lunchStart && current < lunchEnd) {
//       // Add lunch break slot
//       slots.push({
//         time: timeStr,
//         endTime: endTimeStr,
//         period: "LUNCH",
//         isLunch: true,
//         label: "LUNCH BREAK"
//       });
//       // Skip to end of lunch break
//       current = new Date(lunchEnd);
//       console.log("Added lunch slot at:", timeStr);
//     } else {
//       // Add regular class slot
//       slots.push({
//         time: timeStr,
//         endTime: endTimeStr,
//         period: `P${periodNumber}`,
//         isLunch: false,
//         label: `${timeStr} - ${endTimeStr}`
//       });
//       periodNumber++;
//       // Move to next slot (class duration + break)
//       current = new Date(current.getTime() + config.classDuration * 60000 + config.breakDuration * 60000);
//     }
//   }
  
//   console.log("Total time slots generated:", slots.length);
//   console.log("Lunch slots:", slots.filter(s => s.isLunch).length);
//   return slots;
// };

// export const AppState = {
//   // Data stores
//   faculty: loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY),
//   subjects: loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS),
//   subjectPreferences: loadFromStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, DEFAULT_SUBJECT_PREFERENCES),
//   courseDetails: loadFromStorage(STORAGE_KEYS.COURSE_DETAILS, []),
//   timetable: loadFromStorage(STORAGE_KEYS.TIMETABLE, []),
//   syllabusProgress: loadFromStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, {}),
//   rooms: loadFromStorage(STORAGE_KEYS.ROOMS, DEFAULT_ROOMS),
//   timetableConfig: loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG),
//   semesterDetails: loadFromStorage(STORAGE_KEYS.SEMESTER_DETAILS, DEFAULT_SEMESTER_DETAILS),
//   flaggedIssues: loadFromStorage(STORAGE_KEYS.FLAGGED_ISSUES, []),
//   studentProgress: loadFromStorage(STORAGE_KEYS.STUDENT_PROGRESS, {}),
//   deanApprovals: loadFromStorage(STORAGE_KEYS.DEAN_APPROVALS, {}),
  
//   // ============ FACULTY FUNCTIONS ============
//   getFacultyById: (id) => {
//     return AppState.faculty.find(f => f.id === id);
//   },
  
//   getCourseDetailsByFacultyId: (facultyId) => {
//     return AppState.courseDetails.filter(c => c.facultyId === facultyId);
//   },
  
//   updateFacultyRemainingHours: (facultyId, assignedHours) => {
//     const faculty = AppState.faculty.find(f => f.id === facultyId);
//     if (faculty) {
//       faculty.assignedHours += assignedHours;
//       faculty.remainingHours = faculty.maxHours - faculty.assignedHours;
//       saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
//     }
//   },
  
//   // ============ PREFERENCE FUNCTIONS ============
//   getPreferenceByFacultyId: (facultyId) => {
//     return AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//   },
  
//   submitSubjectPreferences: (facultyId, preferences) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = true;
//       pref.preferences = preferences;
//       pref.status = "pending";
//       pref.feedback = "";
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   updatePreferenceStatus: (facultyId, status, feedback = "", allocatedSubjects = []) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.status = status;
//       pref.feedback = feedback;
      
//       if (status === "approved" && allocatedSubjects.length > 0) {
//         pref.allocatedSubjects = allocatedSubjects;
        
//         allocatedSubjects.forEach(subjectId => {
//           const subject = AppState.subjects.find(s => s.id === subjectId);
//           if (subject) {
//             AppState.updateFacultyRemainingHours(facultyId, subject.totalWeeklyClasses);
//           }
//         });
//       }
      
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   resetPreferenceForm: (facultyId) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = false;
//       pref.status = "pending";
//       pref.feedback = "";
//       pref.preferences = [];
//       pref.allocatedSubjects = [];
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   // ============ SEMESTER FUNCTIONS ============
//   updateSemesterDetails: (course, semester, details) => {
//     if (!AppState.semesterDetails[course]) {
//       AppState.semesterDetails[course] = {};
//     }
//     AppState.semesterDetails[course][semester] = details;
//     saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
//   },
  
//   getSubjectsForCourseAndSemester: (course, semester) => {
//     const details = AppState.semesterDetails[course]?.[semester];
//     if (!details) return [];
    
//     return details.subjects.map(subjectId => 
//       AppState.subjects.find(s => s.id === subjectId)
//     ).filter(s => s);
//   },
  
//   getSubjectsForFacultyCourse: (facultyId) => {
//     const faculty = AppState.getFacultyById(facultyId);
//     if (!faculty) return [];
    
//     const semesterDetails = AppState.semesterDetails[faculty.course];
//     if (!semesterDetails) return [];
    
//     const allSubjects = [];
//     for (const semester in semesterDetails) {
//       const subjects = semesterDetails[semester].subjects || [];
//       subjects.forEach(subjectId => {
//         const subject = AppState.subjects.find(s => s.id === subjectId);
//         if (subject && !allSubjects.find(s => s.id === subjectId)) {
//           allSubjects.push(subject);
//         }
//       });
//     }
//     return allSubjects;
//   },
  
//   // ============ COURSE DETAILS FUNCTIONS ============
//   submitCourseDetails: (facultyId, courses) => {
//     const coursesWithStatus = courses.map(course => ({
//       ...course,
//       deanStatus: "pending",
//       coordinatorStatus: "pending",
//       deanFeedback: "",
//       coordinatorFeedback: ""
//     }));
    
//     AppState.courseDetails = AppState.courseDetails.filter(c => c.facultyId !== facultyId);
//     AppState.courseDetails.push(...coursesWithStatus);
//     saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    
//     courses.forEach(course => {
//       const subject = AppState.subjects.find(s => s.id === course.subjectId);
//       if (subject) {
//         const progressKey = `${facultyId}_${course.subjectId}`;
//         AppState.syllabusProgress[progressKey] = {
//           facultyId,
//           facultyName: AppState.getFacultyById(facultyId)?.name,
//           subjectId: course.subjectId,
//           subjectName: subject.name,
//           subjectCode: subject.code,
//           course: course.course,
//           semester: course.semester,
//           sections: course.sections,
//           totalModules: course.modules,
//           completedModules: 0,
//           modules: Array(course.modules).fill(false),
//           lastUpdated: new Date().toISOString(),
//           completionPercentage: 0
//         };
//       }
//     });
//     saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//   },
  
//   updateCourseDetailCoordinatorStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.coordinatorStatus = status;
//       course.coordinatorFeedback = feedback;
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
//     }
//   },
  
//   updateCourseDetailDeanStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.deanStatus = status;
//       course.deanFeedback = feedback;
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
      
//       if (status === "approved") {
//         AppState.checkSyllabusDiscrepancy(course.facultyId, course.subjectId);
//       }
//     }
//   },
  
//   getPendingCoordinatorApprovals: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "pending"
//     );
//   },
  
//   getPendingDeanApprovals: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "approved" && 
//       c.deanStatus === "pending"
//     );
//   },
  
//   // ============ SYLLABUS & PROGRESS FUNCTIONS ============
//   getSyllabusProgress: (facultyId, subjectId) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     return AppState.syllabusProgress[progressKey] || null;
//   },
  
//   getSyllabusProgressForSubject: (subjectId) => {
//     for (const key in AppState.syllabusProgress) {
//       if (key.includes(subjectId)) {
//         return AppState.syllabusProgress[key];
//       }
//     }
//     return null;
//   },
  
//   updateSyllabusProgress: (facultyId, subjectId, moduleIndex, completed) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     if (AppState.syllabusProgress[progressKey]) {
//       const progress = AppState.syllabusProgress[progressKey];
//       progress.modules[moduleIndex] = completed;
//       progress.completedModules = progress.modules.filter(m => m).length;
//       progress.lastUpdated = new Date().toISOString();
//       progress.completionPercentage = calculateSyllabusProgress(
//         progress.completedModules, 
//         progress.totalModules
//       );
      
//       saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//       AppState.checkSyllabusDiscrepancy(facultyId, subjectId);
//     }
//   },
  
//   updateStudentProgress: (studentId, subjectId, moduleIndex, completed) => {
//     const key = `${studentId}_${subjectId}`;
//     if (!AppState.studentProgress[key]) {
//       const subject = AppState.subjects.find(s => s.id === subjectId);
//       AppState.studentProgress[key] = {
//         studentId,
//         subjectId,
//         subjectName: subject?.name,
//         totalModules: subject?.modules || 0,
//         completedModules: 0,
//         modules: Array(subject?.modules || 0).fill(false),
//         lastUpdated: new Date().toISOString(),
//       };
//     }
    
//     const progress = AppState.studentProgress[key];
//     progress.modules[moduleIndex] = completed;
//     progress.completedModules = progress.modules.filter(m => m).length;
//     progress.lastUpdated = new Date().toISOString();
    
//     saveToStorage(STORAGE_KEYS.STUDENT_PROGRESS, AppState.studentProgress);
//     AppState.checkSyllabusDiscrepancyForStudent(studentId, subjectId);
//   },
  
//   getStudentProgress: (studentId, subjectId) => {
//     const key = `${studentId}_${subjectId}`;
//     return AppState.studentProgress[key] || null;
//   },
  
//   checkSyllabusDiscrepancy: (facultyId, subjectId) => {
//     const facultyProgress = AppState.getSyllabusProgress(facultyId, subjectId);
//     if (!facultyProgress) return;
    
//     for (const key in AppState.studentProgress) {
//       if (key.includes(subjectId)) {
//         const studentProgress = AppState.studentProgress[key];
//         const facultyCompleted = facultyProgress.completedModules;
//         const studentCompleted = studentProgress.completedModules;
//         const threshold = Math.ceil(facultyProgress.totalModules * 0.1);
        
//         if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//           const issue = {
//             id: Date.now() + Math.random(),
//             type: "student_faculty_discrepancy",
//             subjectId,
//             subjectName: facultyProgress.subjectName,
//             facultyProgress: facultyCompleted,
//             studentProgress: studentCompleted,
//             facultyId,
//             studentId: studentProgress.studentId,
//             timestamp: new Date().toISOString(),
//             resolved: false
//           };
          
//           const exists = AppState.flaggedIssues.some(i => 
//             i.type === "student_faculty_discrepancy" && 
//             i.subjectId === subjectId && 
//             i.facultyId === facultyId &&
//             i.studentId === studentProgress.studentId &&
//             !i.resolved
//           );
          
//           if (!exists) {
//             AppState.flaggedIssues.push(issue);
//             saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//           }
//         }
//       }
//     }
//   },
  
//   checkSyllabusDiscrepancyForStudent: (studentId, subjectId) => {
//     const studentProgress = AppState.getStudentProgress(studentId, subjectId);
//     if (!studentProgress) return;
    
//     const facultyProgress = AppState.getSyllabusProgressForSubject(subjectId);
//     if (facultyProgress) {
//       const facultyCompleted = facultyProgress.completedModules;
//       const studentCompleted = studentProgress.completedModules;
//       const threshold = Math.ceil(studentProgress.totalModules * 0.1);
      
//       if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//         const issue = {
//           id: Date.now(),
//           type: "student_faculty_discrepancy",
//           subjectId,
//           subjectName: studentProgress.subjectName,
//           facultyProgress: facultyCompleted,
//           studentProgress: studentCompleted,
//           facultyId: facultyProgress.facultyId,
//           studentId,
//           timestamp: new Date().toISOString(),
//           resolved: false
//         };
        
//         const exists = AppState.flaggedIssues.some(i => 
//           i.type === "student_faculty_discrepancy" && 
//           i.subjectId === subjectId && 
//           i.facultyId === facultyProgress.facultyId &&
//           i.studentId === studentId &&
//           !i.resolved
//         );
        
//         if (!exists) {
//           AppState.flaggedIssues.push(issue);
//           saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//         }
//       }
//     }
//   },
  
//   // ============ TIMETABLE FUNCTIONS ============
//   generateTimeSlots: (config) => {
//     return generateTimeSlotsUtil(config);
//   },
  
//   updateTimetableConfig: (config) => {
//     AppState.timetableConfig = config;
//     saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, config);
//   },
  
//   generateTimetable: () => {
//     console.log("=== GENERATE TIMETABLE CALLED ===");
    
//     // Get approved courses
//     const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
//     console.log("Approved courses count:", approvedCourses.length);
    
//     if (approvedCourses.length === 0) {
//       console.warn("No approved courses found");
//       return [];
//     }
    
//     const config = AppState.timetableConfig;
//     console.log("Using config:", config);
    
//     // Generate time slots with lunch break
//     const timeSlots = AppState.generateTimeSlots(config);
//     // Only use non-lunch slots for scheduling classes
//     const validTimeSlots = timeSlots.filter(s => !s.isLunch).map(s => s.time);
    
//     console.log("Total time slots:", timeSlots.length);
//     console.log("Lunch slots:", timeSlots.filter(s => s.isLunch).length);
//     console.log("Valid class slots:", validTimeSlots.length);
    
//     const timetable = [];
//     let id = 1;
//     const facultySchedule = {};
//     const roomSchedule = {};
    
//     // For each course, semester, and section
//     COURSES.forEach(course => {
//       SEMESTERS.forEach(semester => {
//         SECTIONS.forEach(section => {
//           const sectionCourses = approvedCourses.filter(c => 
//             c.course === course && c.semester === semester
//           );
          
//           sectionCourses.forEach(courseDetail => {
//             const subject = AppState.subjects.find(s => s.id === courseDetail.subjectId);
//             if (!subject) {
//               console.warn(`Subject not found: ${courseDetail.subjectId}`);
//               return;
//             }
            
//             const faculty = AppState.faculty.find(f => f.id === courseDetail.facultyId);
//             if (!faculty) {
//               console.warn(`Faculty not found: ${courseDetail.facultyId}`);
//               return;
//             }
            
//             console.log(`Processing ${subject.name} for ${faculty.name} - ${course} Sem ${semester} Sec ${section}`);
            
//             // Allocate theory classes
//             for (let i = 0; i < subject.theoryClassesPerWeek; i++) {
//               let allocated = false;
//               let attempts = 0;
              
//               while (!allocated && attempts < 100) {
//                 const day = config.days[Math.floor(Math.random() * config.days.length)];
//                 const timeSlot = Math.floor(Math.random() * validTimeSlots.length);
//                 const time = validTimeSlots[timeSlot];
                
//                 const facultyKey = `${day}_${time}_${faculty.id}`;
//                 if (facultySchedule[facultyKey]) {
//                   attempts++;
//                   continue;
//                 }
                
//                 let availableRoom = null;
//                 const theoryRooms = AppState.rooms.filter(r => r.type === "Theory");
                
//                 for (const room of theoryRooms) {
//                   const roomKey = `${day}_${time}_${room.name}`;
//                   if (!roomSchedule[roomKey]) {
//                     availableRoom = room;
//                     break;
//                   }
//                 }
                
//                 if (!availableRoom) {
//                   attempts++;
//                   continue;
//                 }
                
//                 timetable.push({
//                   id: id++,
//                   course,
//                   semester,
//                   section,
//                   day,
//                   time,
//                   subject: subject.name,
//                   subjectId: subject.id,
//                   subjectCode: subject.code,
//                   facultyId: faculty.id,
//                   facultyName: faculty.name,
//                   facultyAvatar: faculty.avatar,
//                   room: availableRoom.name,
//                   type: "theory",
//                   color: faculty.color
//                 });
                
//                 facultySchedule[facultyKey] = true;
//                 roomSchedule[`${day}_${time}_${availableRoom.name}`] = true;
//                 allocated = true;
//               }
//             }
            
//             // Allocate lab periods (consecutive periods)
//             if (subject.labPeriodsPerWeek > 0) {
//               for (let i = 0; i < subject.labPeriodsPerWeek; i += 2) {
//                 let allocated = false;
//                 let attempts = 0;
                
//                 while (!allocated && attempts < 100) {
//                   const day = config.days[Math.floor(Math.random() * config.days.length)];
//                   const timeSlot = Math.floor(Math.random() * (validTimeSlots.length - 1));
//                   const time1 = validTimeSlots[timeSlot];
//                   const time2 = validTimeSlots[timeSlot + 1];
                  
//                   const facultyKey1 = `${day}_${time1}_${faculty.id}`;
//                   const facultyKey2 = `${day}_${time2}_${faculty.id}`;
                  
//                   if (facultySchedule[facultyKey1] || facultySchedule[facultyKey2]) {
//                     attempts++;
//                     continue;
//                   }
                  
//                   let availableRoom = null;
//                   const labRooms = AppState.rooms.filter(r => r.type === "Lab");
                  
//                   for (const room of labRooms) {
//                     const roomKey1 = `${day}_${time1}_${room.name}`;
//                     const roomKey2 = `${day}_${time2}_${room.name}`;
                    
//                     if (!roomSchedule[roomKey1] && !roomSchedule[roomKey2]) {
//                       availableRoom = room;
//                       break;
//                     }
//                   }
                  
//                   if (!availableRoom) {
//                     attempts++;
//                     continue;
//                   }
                  
//                   const labSlot1 = {
//                     id: id++,
//                     course,
//                     semester,
//                     section,
//                     day,
//                     time: time1,
//                     subject: `${subject.name} Lab`,
//                     subjectId: subject.id,
//                     subjectCode: subject.code,
//                     facultyId: faculty.id,
//                     facultyName: faculty.name,
//                     facultyAvatar: faculty.avatar,
//                     room: availableRoom.name,
//                     type: "lab",
//                     color: faculty.color
//                   };
                  
//                   const labSlot2 = {
//                     ...labSlot1,
//                     id: id++,
//                     time: time2
//                   };
                  
//                   timetable.push(labSlot1, labSlot2);
//                   facultySchedule[facultyKey1] = true;
//                   facultySchedule[facultyKey2] = true;
//                   roomSchedule[`${day}_${time1}_${availableRoom.name}`] = true;
//                   roomSchedule[`${day}_${time2}_${availableRoom.name}`] = true;
//                   allocated = true;
//                 }
//               }
//             }
//           });
//         });
//       });
//     });
    
//     console.log(`Generated ${timetable.length} timetable slots`);
//     AppState.timetable = timetable;
//     saveToStorage(STORAGE_KEYS.TIMETABLE, timetable);
    
//     return timetable;
//   },
  
//   getFacultySchedule: (facultyId) => {
//     return AppState.timetable.filter(t => t.facultyId === facultyId);
//   },
  
//   getStudentSchedule: (course, semester, section) => {
//     return AppState.timetable.filter(t => 
//       t.course === course && 
//       t.semester === semester && 
//       t.section === section
//     );
//   },
  
//   checkAllConflicts: () => {
//     const conflicts = [];
    
//     for (let i = 0; i < AppState.timetable.length; i++) {
//       for (let j = i + 1; j < AppState.timetable.length; j++) {
//         const a = AppState.timetable[i];
//         const b = AppState.timetable[j];
        
//         if (a.day === b.day && a.time === b.time) {
//           if (a.facultyId === b.facultyId) {
//             conflicts.push({
//               type: "faculty",
//               message: `${a.facultyName} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
          
//           if (a.room === b.room) {
//             conflicts.push({
//               type: "room",
//               message: `Room ${a.room} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
//         }
//       }
//     }
    
//     return conflicts;
//   },
  
//   // ============ FLAGGED ISSUES FUNCTIONS ============
//   getFlaggedIssues: () => {
//     return AppState.flaggedIssues.filter(issue => !issue.resolved);
//   },
  
//   resolveFlaggedIssue: (issueId) => {
//     const issue = AppState.flaggedIssues.find(i => i.id === issueId);
//     if (issue) {
//       issue.resolved = true;
//       saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//     }
//   },
  
//   // ============ INITIALIZATION ============
//   initializeStorage: () => {
//     const keys = [
//       STORAGE_KEYS.FACULTY, 
//       STORAGE_KEYS.SUBJECTS, 
//       STORAGE_KEYS.SUBJECT_PREFERENCES,
//       STORAGE_KEYS.ROOMS, 
//       STORAGE_KEYS.TIMETABLE_CONFIG, 
//       STORAGE_KEYS.SEMESTER_DETAILS,
//       STORAGE_KEYS.FLAGGED_ISSUES, 
//       STORAGE_KEYS.STUDENT_PROGRESS, 
//       STORAGE_KEYS.DEAN_APPROVALS,
//       STORAGE_KEYS.LEAVE_REQUESTS, 
//       STORAGE_KEYS.CALENDAR_EVENTS,
//       STORAGE_KEYS.COURSE_DETAILS,
//       STORAGE_KEYS.TIMETABLE,
//       STORAGE_KEYS.SYLLABUS_PROGRESS
//     ];
    
//     const defaultValues = {
//       [STORAGE_KEYS.FACULTY]: DEFAULT_FACULTY,
//       [STORAGE_KEYS.SUBJECTS]: DEFAULT_SUBJECTS,
//       [STORAGE_KEYS.SUBJECT_PREFERENCES]: DEFAULT_SUBJECT_PREFERENCES,
//       [STORAGE_KEYS.ROOMS]: DEFAULT_ROOMS,
//       [STORAGE_KEYS.TIMETABLE_CONFIG]: DEFAULT_TIMETABLE_CONFIG,
//       [STORAGE_KEYS.SEMESTER_DETAILS]: DEFAULT_SEMESTER_DETAILS,
//       [STORAGE_KEYS.FLAGGED_ISSUES]: [],
//       [STORAGE_KEYS.STUDENT_PROGRESS]: {},
//       [STORAGE_KEYS.DEAN_APPROVALS]: {},
//       [STORAGE_KEYS.LEAVE_REQUESTS]: [],
//       [STORAGE_KEYS.CALENDAR_EVENTS]: DEFAULT_CALENDAR_EVENTS,
//       [STORAGE_KEYS.COURSE_DETAILS]: [],
//       [STORAGE_KEYS.TIMETABLE]: [],
//       [STORAGE_KEYS.SYLLABUS_PROGRESS]: {}
//     };
    
//     keys.forEach(key => {
//       if (!localStorage.getItem(key) && defaultValues[key] !== undefined) {
//         saveToStorage(key, defaultValues[key]);
//       }
//     });
    
//     // Ensure timetable config has proper lunch break
//     const currentConfig = loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG);
//     if (!currentConfig.lunchBreak) {
//       currentConfig.lunchBreak = { start: "12:30", duration: 40 };
//       saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, currentConfig);
//       AppState.timetableConfig = currentConfig;
//     }
//   },
// };

// // Initialize storage on load
// AppState.initializeStorage();

// // Make AppState available globally for debugging
// if (typeof window !== 'undefined') {
//   window.AppState = AppState;
// }

// // src/AppState.js
// import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "./utils/storage";
// import { 
//   DEFAULT_FACULTY, 
//   DEFAULT_SUBJECTS, 
//   DEFAULT_SUBJECT_PREFERENCES, 
//   DEFAULT_ROOMS, 
//   DEFAULT_TIMETABLE_CONFIG, 
//   DEFAULT_SEMESTER_DETAILS,
//   DEFAULT_CALENDAR_EVENTS,
//   COURSES,
//   SEMESTERS,
//   SECTIONS
// } from "./data/mockData";

// // Helper function to calculate syllabus progress
// const calculateSyllabusProgress = (completedModules, totalModules) => {
//   return totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
// };

// // Helper function to generate time slots with lunch break
// const generateTimeSlotsUtil = (config) => {
//   const slots = [];
//   const start = new Date(`1970-01-01T${config.startTime}:00`);
//   const end = new Date(`1970-01-01T${config.endTime}:00`);
  
//   let current = new Date(start);
//   let periodNumber = 1;
  
//   const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
//   const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);
  
//   while (current < end) {
//     const timeStr = current.toTimeString().substring(0, 5);
//     const endTime = new Date(current.getTime() + config.classDuration * 60000);
//     const endTimeStr = endTime.toTimeString().substring(0, 5);
    
//     if (current >= lunchStart && current < lunchEnd) {
//       slots.push({
//         time: timeStr,
//         endTime: endTimeStr,
//         period: "LUNCH",
//         isLunch: true,
//         label: "LUNCH BREAK"
//       });
//       current = new Date(lunchEnd);
//     } else {
//       slots.push({
//         time: timeStr,
//         endTime: endTimeStr,
//         period: `P${periodNumber}`,
//         isLunch: false,
//         label: `${timeStr} - ${endTimeStr}`
//       });
//       periodNumber++;
//       current = new Date(current.getTime() + config.classDuration * 60000 + config.breakDuration * 60000);
//     }
//   }
  
//   return slots;
// };

// export const AppState = {
//   // Data stores
//   faculty: loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY),
//   subjects: loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS),
//   subjectPreferences: loadFromStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, DEFAULT_SUBJECT_PREFERENCES),
//   courseDetails: loadFromStorage(STORAGE_KEYS.COURSE_DETAILS, []),
//   timetable: loadFromStorage(STORAGE_KEYS.TIMETABLE, []),
//   syllabusProgress: loadFromStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, {}),
//   rooms: loadFromStorage(STORAGE_KEYS.ROOMS, DEFAULT_ROOMS),
//   timetableConfig: loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG),
//   semesterDetails: loadFromStorage(STORAGE_KEYS.SEMESTER_DETAILS, DEFAULT_SEMESTER_DETAILS),
//   flaggedIssues: loadFromStorage(STORAGE_KEYS.FLAGGED_ISSUES, []),
//   studentProgress: loadFromStorage(STORAGE_KEYS.STUDENT_PROGRESS, {}),
//   deanApprovals: loadFromStorage(STORAGE_KEYS.DEAN_APPROVALS, {}),
  
//   // ============ FACULTY FUNCTIONS ============
//   getFacultyById: (id) => {
//     return AppState.faculty.find(f => f.id === id);
//   },
  
//   getCourseDetailsByFacultyId: (facultyId) => {
//     return AppState.courseDetails.filter(c => c.facultyId === facultyId);
//   },
  
//   updateFacultyRemainingHours: (facultyId, assignedHours) => {
//     const faculty = AppState.faculty.find(f => f.id === facultyId);
//     if (faculty) {
//       faculty.assignedHours += assignedHours;
//       faculty.remainingHours = faculty.maxHours - faculty.assignedHours;
//       saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
//     }
//   },
  
//   // ============ PREFERENCE FUNCTIONS ============
//   getPreferenceByFacultyId: (facultyId) => {
//     return AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//   },
  
//   submitSubjectPreferences: (facultyId, preferences) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = true;
//       pref.preferences = preferences;
//       pref.status = "pending";
//       pref.feedback = "";
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   updatePreferenceStatus: (facultyId, status, feedback = "", allocatedSubjects = []) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.status = status;
//       pref.feedback = feedback;
      
//       if (status === "approved" && allocatedSubjects.length > 0) {
//         pref.allocatedSubjects = allocatedSubjects;
        
//         allocatedSubjects.forEach(subjectId => {
//           const subject = AppState.subjects.find(s => s.id === subjectId);
//           if (subject) {
//             AppState.updateFacultyRemainingHours(facultyId, subject.totalWeeklyClasses);
//           }
//         });
//       }
      
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   resetPreferenceForm: (facultyId) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = false;
//       pref.status = "pending";
//       pref.feedback = "";
//       pref.preferences = [];
//       pref.allocatedSubjects = [];
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   // ============ SEMESTER FUNCTIONS ============
//   updateSemesterDetails: (course, semester, details) => {
//     if (!AppState.semesterDetails[course]) {
//       AppState.semesterDetails[course] = {};
//     }
//     AppState.semesterDetails[course][semester] = details;
//     saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
//   },
  
//   getSubjectsForCourseAndSemester: (course, semester) => {
//     const details = AppState.semesterDetails[course]?.[semester];
//     if (!details) return [];
    
//     return details.subjects.map(subjectId => 
//       AppState.subjects.find(s => s.id === subjectId)
//     ).filter(s => s && s.approvalStatus === "approved");
//   },
  
//   // ============ COURSE DETAILS FUNCTIONS ============
//   submitCourseDetails: (facultyId, courses) => {
//     const coursesWithStatus = courses.map(course => ({
//       ...course,
//       deanStatus: "pending",
//       coordinatorStatus: "pending",
//       deanFeedback: "",
//       coordinatorFeedback: ""
//     }));
    
//     AppState.courseDetails = AppState.courseDetails.filter(c => c.facultyId !== facultyId);
//     AppState.courseDetails.push(...coursesWithStatus);
//     saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    
//     courses.forEach(course => {
//       const subject = AppState.subjects.find(s => s.id === course.subjectId);
//       if (subject) {
//         const progressKey = `${facultyId}_${course.subjectId}`;
//         AppState.syllabusProgress[progressKey] = {
//           facultyId,
//           facultyName: AppState.getFacultyById(facultyId)?.name,
//           subjectId: course.subjectId,
//           subjectName: subject.name,
//           subjectCode: subject.code,
//           course: course.course,
//           semester: course.semester,
//           sections: course.sections,
//           totalModules: course.modules,
//           completedModules: 0,
//           modules: Array(course.modules).fill(false),
//           lastUpdated: new Date().toISOString(),
//           completionPercentage: 0
//         };
//       }
//     });
//     saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//   },
  
//   updateCourseDetailCoordinatorStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.coordinatorStatus = status;
//       course.coordinatorFeedback = feedback;
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
//     }
//   },
  
//   updateCourseDetailDeanStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.deanStatus = status;
//       course.deanFeedback = feedback;
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
      
//       if (status === "approved") {
//         AppState.checkSyllabusDiscrepancy(course.facultyId, course.subjectId);
//       }
//     }
//   },
  
//   getPendingCoordinatorApprovals: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "pending"
//     );
//   },
  
//   getPendingDeanApprovals: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "approved" && 
//       c.deanStatus === "pending"
//     );
//   },
  
//   // ============ SYLLABUS & PROGRESS FUNCTIONS ============
//   getSyllabusProgress: (facultyId, subjectId) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     return AppState.syllabusProgress[progressKey] || null;
//   },
  
//   updateSyllabusProgress: (facultyId, subjectId, moduleIndex, completed) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     if (AppState.syllabusProgress[progressKey]) {
//       const progress = AppState.syllabusProgress[progressKey];
//       progress.modules[moduleIndex] = completed;
//       progress.completedModules = progress.modules.filter(m => m).length;
//       progress.lastUpdated = new Date().toISOString();
//       progress.completionPercentage = calculateSyllabusProgress(
//         progress.completedModules, 
//         progress.totalModules
//       );
      
//       saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//       AppState.checkSyllabusDiscrepancy(facultyId, subjectId);
//     }
//   },
  
//   updateStudentProgress: (studentId, subjectId, moduleIndex, completed) => {
//     const key = `${studentId}_${subjectId}`;
//     if (!AppState.studentProgress[key]) {
//       const subject = AppState.subjects.find(s => s.id === subjectId);
//       AppState.studentProgress[key] = {
//         studentId,
//         subjectId,
//         subjectName: subject?.name,
//         totalModules: subject?.modules || 0,
//         completedModules: 0,
//         modules: Array(subject?.modules || 0).fill(false),
//         lastUpdated: new Date().toISOString(),
//       };
//     }
    
//     const progress = AppState.studentProgress[key];
//     progress.modules[moduleIndex] = completed;
//     progress.completedModules = progress.modules.filter(m => m).length;
//     progress.lastUpdated = new Date().toISOString();
    
//     saveToStorage(STORAGE_KEYS.STUDENT_PROGRESS, AppState.studentProgress);
//     AppState.checkSyllabusDiscrepancyForStudent(studentId, subjectId);
//   },
  
//   getStudentProgress: (studentId, subjectId) => {
//     const key = `${studentId}_${subjectId}`;
//     return AppState.studentProgress[key] || null;
//   },
  
//   checkSyllabusDiscrepancy: (facultyId, subjectId) => {
//     const facultyProgress = AppState.getSyllabusProgress(facultyId, subjectId);
//     if (!facultyProgress) return;
    
//     for (const key in AppState.studentProgress) {
//       if (key.includes(subjectId)) {
//         const studentProgress = AppState.studentProgress[key];
//         const facultyCompleted = facultyProgress.completedModules;
//         const studentCompleted = studentProgress.completedModules;
//         const threshold = Math.ceil(facultyProgress.totalModules * 0.1);
        
//         if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//           const issue = {
//             id: Date.now() + Math.random(),
//             type: "student_faculty_discrepancy",
//             subjectId,
//             subjectName: facultyProgress.subjectName,
//             facultyProgress: facultyCompleted,
//             studentProgress: studentCompleted,
//             facultyId,
//             studentId: studentProgress.studentId,
//             timestamp: new Date().toISOString(),
//             resolved: false
//           };
          
//           const exists = AppState.flaggedIssues.some(i => 
//             i.type === "student_faculty_discrepancy" && 
//             i.subjectId === subjectId && 
//             i.facultyId === facultyId &&
//             i.studentId === studentProgress.studentId &&
//             !i.resolved
//           );
          
//           if (!exists) {
//             AppState.flaggedIssues.push(issue);
//             saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//           }
//         }
//       }
//     }
//   },
  
//   checkSyllabusDiscrepancyForStudent: (studentId, subjectId) => {
//     const studentProgress = AppState.getStudentProgress(studentId, subjectId);
//     if (!studentProgress) return;
    
//     const facultyProgress = AppState.getSyllabusProgressForSubject(subjectId);
//     if (facultyProgress) {
//       const facultyCompleted = facultyProgress.completedModules;
//       const studentCompleted = studentProgress.completedModules;
//       const threshold = Math.ceil(studentProgress.totalModules * 0.1);
      
//       if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//         const issue = {
//           id: Date.now(),
//           type: "student_faculty_discrepancy",
//           subjectId,
//           subjectName: studentProgress.subjectName,
//           facultyProgress: facultyCompleted,
//           studentProgress: studentCompleted,
//           facultyId: facultyProgress.facultyId,
//           studentId,
//           timestamp: new Date().toISOString(),
//           resolved: false
//         };
        
//         const exists = AppState.flaggedIssues.some(i => 
//           i.type === "student_faculty_discrepancy" && 
//           i.subjectId === subjectId && 
//           i.facultyId === facultyProgress.facultyId &&
//           i.studentId === studentId &&
//           !i.resolved
//         );
        
//         if (!exists) {
//           AppState.flaggedIssues.push(issue);
//           saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//         }
//       }
//     }
//   },
  
//   getSyllabusProgressForSubject: (subjectId) => {
//     for (const key in AppState.syllabusProgress) {
//       if (key.includes(subjectId)) {
//         return AppState.syllabusProgress[key];
//       }
//     }
//     return null;
//   },
  
//   // ============ TIMETABLE FUNCTIONS ============
//   generateTimeSlots: (config) => {
//     return generateTimeSlotsUtil(config);
//   },
  
//   updateTimetableConfig: (config) => {
//     AppState.timetableConfig = config;
//     saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, config);
//   },
  
//   generateTimetable: () => {
//     const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
    
//     if (approvedCourses.length === 0) {
//       console.warn("No approved courses found");
//       return [];
//     }
    
//     const config = AppState.timetableConfig;
//     const timeSlots = AppState.generateTimeSlots(config);
//     const validTimeSlots = timeSlots.filter(s => !s.isLunch).map(s => s.time);
    
//     const timetable = [];
//     let id = 1;
//     const facultySchedule = {};
//     const roomSchedule = {};
    
//     COURSES.forEach(course => {
//       SEMESTERS.forEach(semester => {
//         SECTIONS.forEach(section => {
//           const sectionCourses = approvedCourses.filter(c => 
//             c.course === course && c.semester === semester
//           );
          
//           sectionCourses.forEach(courseDetail => {
//             const subject = AppState.subjects.find(s => s.id === courseDetail.subjectId);
//             if (!subject) return;
            
//             const faculty = AppState.faculty.find(f => f.id === courseDetail.facultyId);
//             if (!faculty) return;
            
//             for (let i = 0; i < subject.theoryClassesPerWeek; i++) {
//               let allocated = false;
//               let attempts = 0;
              
//               while (!allocated && attempts < 100) {
//                 const day = config.days[Math.floor(Math.random() * config.days.length)];
//                 const timeSlot = Math.floor(Math.random() * validTimeSlots.length);
//                 const time = validTimeSlots[timeSlot];
                
//                 const facultyKey = `${day}_${time}_${faculty.id}`;
//                 if (facultySchedule[facultyKey]) {
//                   attempts++;
//                   continue;
//                 }
                
//                 let availableRoom = null;
//                 const theoryRooms = AppState.rooms.filter(r => r.type === "Theory");
                
//                 for (const room of theoryRooms) {
//                   const roomKey = `${day}_${time}_${room.name}`;
//                   if (!roomSchedule[roomKey]) {
//                     availableRoom = room;
//                     break;
//                   }
//                 }
                
//                 if (!availableRoom) {
//                   attempts++;
//                   continue;
//                 }
                
//                 timetable.push({
//                   id: id++,
//                   course,
//                   semester,
//                   section,
//                   day,
//                   time,
//                   subject: subject.name,
//                   subjectId: subject.id,
//                   subjectCode: subject.code,
//                   facultyId: faculty.id,
//                   facultyName: faculty.name,
//                   facultyAvatar: faculty.avatar,
//                   room: availableRoom.name,
//                   type: "theory",
//                   color: faculty.color
//                 });
                
//                 facultySchedule[facultyKey] = true;
//                 roomSchedule[`${day}_${time}_${availableRoom.name}`] = true;
//                 allocated = true;
//               }
//             }
            
//             if (subject.labPeriodsPerWeek > 0) {
//               for (let i = 0; i < subject.labPeriodsPerWeek; i += 2) {
//                 let allocated = false;
//                 let attempts = 0;
                
//                 while (!allocated && attempts < 100) {
//                   const day = config.days[Math.floor(Math.random() * config.days.length)];
//                   const timeSlot = Math.floor(Math.random() * (validTimeSlots.length - 1));
//                   const time1 = validTimeSlots[timeSlot];
//                   const time2 = validTimeSlots[timeSlot + 1];
                  
//                   const facultyKey1 = `${day}_${time1}_${faculty.id}`;
//                   const facultyKey2 = `${day}_${time2}_${faculty.id}`;
                  
//                   if (facultySchedule[facultyKey1] || facultySchedule[facultyKey2]) {
//                     attempts++;
//                     continue;
//                   }
                  
//                   let availableRoom = null;
//                   const labRooms = AppState.rooms.filter(r => r.type === "Lab");
                  
//                   for (const room of labRooms) {
//                     const roomKey1 = `${day}_${time1}_${room.name}`;
//                     const roomKey2 = `${day}_${time2}_${room.name}`;
                    
//                     if (!roomSchedule[roomKey1] && !roomSchedule[roomKey2]) {
//                       availableRoom = room;
//                       break;
//                     }
//                   }
                  
//                   if (!availableRoom) {
//                     attempts++;
//                     continue;
//                   }
                  
//                   timetable.push({
//                     id: id++,
//                     course,
//                     semester,
//                     section,
//                     day,
//                     time: time1,
//                     subject: `${subject.name} Lab`,
//                     subjectId: subject.id,
//                     subjectCode: subject.code,
//                     facultyId: faculty.id,
//                     facultyName: faculty.name,
//                     facultyAvatar: faculty.avatar,
//                     room: availableRoom.name,
//                     type: "lab",
//                     color: faculty.color
//                   });
                  
//                   timetable.push({
//                     id: id++,
//                     course,
//                     semester,
//                     section,
//                     day,
//                     time: time2,
//                     subject: `${subject.name} Lab`,
//                     subjectId: subject.id,
//                     subjectCode: subject.code,
//                     facultyId: faculty.id,
//                     facultyName: faculty.name,
//                     facultyAvatar: faculty.avatar,
//                     room: availableRoom.name,
//                     type: "lab",
//                     color: faculty.color
//                   });
                  
//                   facultySchedule[facultyKey1] = true;
//                   facultySchedule[facultyKey2] = true;
//                   roomSchedule[`${day}_${time1}_${availableRoom.name}`] = true;
//                   roomSchedule[`${day}_${time2}_${availableRoom.name}`] = true;
//                   allocated = true;
//                 }
//               }
//             }
//           });
//         });
//       });
//     });
    
//     AppState.timetable = timetable;
//     saveToStorage(STORAGE_KEYS.TIMETABLE, timetable);
    
//     return timetable;
//   },
  
//   getFacultySchedule: (facultyId) => {
//     return AppState.timetable.filter(t => t.facultyId === facultyId);
//   },
  
//   getStudentSchedule: (course, semester, section) => {
//     return AppState.timetable.filter(t => 
//       t.course === course && 
//       t.semester === semester && 
//       t.section === section
//     );
//   },
  
//   checkAllConflicts: () => {
//     const conflicts = [];
    
//     for (let i = 0; i < AppState.timetable.length; i++) {
//       for (let j = i + 1; j < AppState.timetable.length; j++) {
//         const a = AppState.timetable[i];
//         const b = AppState.timetable[j];
        
//         if (a.day === b.day && a.time === b.time) {
//           if (a.facultyId === b.facultyId) {
//             conflicts.push({
//               type: "faculty",
//               message: `${a.facultyName} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
          
//           if (a.room === b.room) {
//             conflicts.push({
//               type: "room",
//               message: `Room ${a.room} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
//         }
//       }
//     }
    
//     return conflicts;
//   },
  
//   // ============ FLAGGED ISSUES FUNCTIONS ============
//   getFlaggedIssues: () => {
//     return AppState.flaggedIssues.filter(issue => !issue.resolved);
//   },
  
//   resolveFlaggedIssue: (issueId) => {
//     const issue = AppState.flaggedIssues.find(i => i.id === issueId);
//     if (issue) {
//       issue.resolved = true;
//       saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//     }
//   },
  
//   // ============ INITIALIZATION ============
//   initializeStorage: () => {
//     const keys = [
//       STORAGE_KEYS.FACULTY, STORAGE_KEYS.SUBJECTS, STORAGE_KEYS.SUBJECT_PREFERENCES,
//       STORAGE_KEYS.ROOMS, STORAGE_KEYS.TIMETABLE_CONFIG, STORAGE_KEYS.SEMESTER_DETAILS,
//       STORAGE_KEYS.FLAGGED_ISSUES, STORAGE_KEYS.STUDENT_PROGRESS, STORAGE_KEYS.DEAN_APPROVALS,
//       STORAGE_KEYS.LEAVE_REQUESTS, STORAGE_KEYS.CALENDAR_EVENTS, STORAGE_KEYS.COURSE_DETAILS,
//       STORAGE_KEYS.TIMETABLE, STORAGE_KEYS.SYLLABUS_PROGRESS
//     ];
    
//     const defaultValues = {
//       [STORAGE_KEYS.FACULTY]: DEFAULT_FACULTY,
//       [STORAGE_KEYS.SUBJECTS]: DEFAULT_SUBJECTS,
//       [STORAGE_KEYS.SUBJECT_PREFERENCES]: DEFAULT_SUBJECT_PREFERENCES,
//       [STORAGE_KEYS.ROOMS]: DEFAULT_ROOMS,
//       [STORAGE_KEYS.TIMETABLE_CONFIG]: DEFAULT_TIMETABLE_CONFIG,
//       [STORAGE_KEYS.SEMESTER_DETAILS]: DEFAULT_SEMESTER_DETAILS,
//       [STORAGE_KEYS.FLAGGED_ISSUES]: [],
//       [STORAGE_KEYS.STUDENT_PROGRESS]: {},
//       [STORAGE_KEYS.DEAN_APPROVALS]: {},
//       [STORAGE_KEYS.LEAVE_REQUESTS]: [],
//       [STORAGE_KEYS.CALENDAR_EVENTS]: DEFAULT_CALENDAR_EVENTS,
//       [STORAGE_KEYS.COURSE_DETAILS]: [],
//       [STORAGE_KEYS.TIMETABLE]: [],
//       [STORAGE_KEYS.SYLLABUS_PROGRESS]: {}
//     };
    
//     keys.forEach(key => {
//       if (!localStorage.getItem(key) && defaultValues[key] !== undefined) {
//         saveToStorage(key, defaultValues[key]);
//       }
//     });
    
//     const currentConfig = loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG);
//     if (!currentConfig.lunchBreak) {
//       currentConfig.lunchBreak = { start: "12:30", duration: 40 };
//       saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, currentConfig);
//       AppState.timetableConfig = currentConfig;
//     }
    
//     let currentSubjects = loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
//     let needsUpdate = false;
//     const updatedSubjects = currentSubjects.map(subject => {
//       if (!subject.approvalStatus) {
//         needsUpdate = true;
//         return { ...subject, approvalStatus: "approved" };
//       }
//       return subject;
//     });
    
//     if (needsUpdate) {
//       saveToStorage(STORAGE_KEYS.SUBJECTS, updatedSubjects);
//       AppState.subjects = updatedSubjects;
//     }
//   },
// };

// AppState.initializeStorage();

// if (typeof window !== 'undefined') {
//   window.AppState = AppState;
// }

// // src/AppState.js
// import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "./utils/storage";
// import { 
//   DEFAULT_FACULTY, 
//   DEFAULT_SUBJECTS, 
//   DEFAULT_SUBJECT_PREFERENCES, 
//   DEFAULT_ROOMS, 
//   DEFAULT_TIMETABLE_CONFIG, 
//   DEFAULT_SEMESTER_DETAILS,
//   DEFAULT_CALENDAR_EVENTS,
//   COURSES,
//   SEMESTERS,
//   SECTIONS
// } from "./data/mockData";

// // Helper function to calculate syllabus progress
// const calculateSyllabusProgress = (completedModules, totalModules) => {
//   return totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
// };

// // Helper function to generate time slots with lunch break
// const generateTimeSlotsUtil = (config) => {
//   const slots = [];
//   const start = new Date(`1970-01-01T${config.startTime}:00`);
//   const end = new Date(`1970-01-01T${config.endTime}:00`);
  
//   let current = new Date(start);
//   let periodNumber = 1;
  
//   const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
//   const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);
  
//   while (current < end) {
//     const timeStr = current.toTimeString().substring(0, 5);
//     const endTime = new Date(current.getTime() + config.classDuration * 60000);
//     const endTimeStr = endTime.toTimeString().substring(0, 5);
    
//     if (current >= lunchStart && current < lunchEnd) {
//       slots.push({
//         time: timeStr,
//         endTime: endTimeStr,
//         period: "LUNCH",
//         isLunch: true,
//         label: "LUNCH BREAK"
//       });
//       current = new Date(lunchEnd);
//     } else {
//       slots.push({
//         time: timeStr,
//         endTime: endTimeStr,
//         period: `P${periodNumber}`,
//         isLunch: false,
//         label: `${timeStr} - ${endTimeStr}`
//       });
//       periodNumber++;
//       current = new Date(current.getTime() + config.classDuration * 60000 + config.breakDuration * 60000);
//     }
//   }
  
//   return slots;
// };

// export const AppState = {
//   // Data stores
//   faculty: loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY),
//   subjects: loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS),
//   subjectPreferences: loadFromStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, DEFAULT_SUBJECT_PREFERENCES),
//   courseDetails: loadFromStorage(STORAGE_KEYS.COURSE_DETAILS, []),
//   timetable: loadFromStorage(STORAGE_KEYS.TIMETABLE, []),
//   syllabusProgress: loadFromStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, {}),
//   rooms: loadFromStorage(STORAGE_KEYS.ROOMS, DEFAULT_ROOMS),
//   timetableConfig: loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG),
//   semesterDetails: loadFromStorage(STORAGE_KEYS.SEMESTER_DETAILS, DEFAULT_SEMESTER_DETAILS),
//   flaggedIssues: loadFromStorage(STORAGE_KEYS.FLAGGED_ISSUES, []),
//   studentProgress: loadFromStorage(STORAGE_KEYS.STUDENT_PROGRESS, {}),
//   deanApprovals: loadFromStorage(STORAGE_KEYS.DEAN_APPROVALS, {}),
  
//   // ============ FACULTY FUNCTIONS ============
//   getFacultyById: (id) => {
//     return AppState.faculty.find(f => f.id === id);
//   },
  
//   getCourseDetailsByFacultyId: (facultyId) => {
//     return AppState.courseDetails.filter(c => c.facultyId === facultyId);
//   },
  
//   updateFacultyRemainingHours: (facultyId, assignedHours) => {
//     const faculty = AppState.faculty.find(f => f.id === facultyId);
//     if (faculty) {
//       faculty.assignedHours += assignedHours;
//       faculty.remainingHours = faculty.maxHours - faculty.assignedHours;
//       saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
//     }
//   },
  
//   // ============ PREFERENCE FUNCTIONS ============
//   getPreferenceByFacultyId: (facultyId) => {
//     return AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//   },
  
//   submitSubjectPreferences: (facultyId, preferences) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = true;
//       pref.preferences = preferences;
//       pref.status = "pending";
//       pref.feedback = "";
//       pref.submittedAt = new Date().toISOString();
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   updatePreferenceStatus: (facultyId, status, feedback = "", allocatedSubjects = []) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.status = status;
//       pref.feedback = feedback;
      
//       if (status === "allocated" && allocatedSubjects.length > 0) {
//         pref.allocatedSubjects = allocatedSubjects;
//         pref.allocatedAt = new Date().toISOString();
        
//         allocatedSubjects.forEach(subjectId => {
//           const subject = AppState.subjects.find(s => s.id === subjectId);
//           if (subject) {
//             AppState.updateFacultyRemainingHours(facultyId, subject.totalWeeklyClasses);
//           }
//         });
//       }
      
//       if (status === "approved") {
//         pref.approvedAt = new Date().toISOString();
//         pref.approvedBy = "dean";
//       }
      
//       if (status === "rejected") {
//         pref.rejectedAt = new Date().toISOString();
//       }
      
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   resetPreferenceForm: (facultyId) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = false;
//       pref.status = "pending";
//       pref.feedback = "";
//       pref.preferences = [];
//       pref.allocatedSubjects = [];
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   // ============ SEMESTER FUNCTIONS ============
//   updateSemesterDetails: (course, semester, details) => {
//     if (!AppState.semesterDetails[course]) {
//       AppState.semesterDetails[course] = {};
//     }
//     AppState.semesterDetails[course][semester] = details;
//     saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
//   },
  
//   getSubjectsForCourseAndSemester: (course, semester) => {
//     const details = AppState.semesterDetails[course]?.[semester];
//     if (!details) return [];
    
//     return details.subjects.map(subjectId => 
//       AppState.subjects.find(s => s.id === subjectId)
//     ).filter(s => s && s.approvalStatus === "approved");
//   },
  
//   // ============ COURSE DETAILS FUNCTIONS ============
//   submitCourseDetails: (facultyId, courses) => {
//     const coursesWithStatus = courses.map(course => ({
//       ...course,
//       deanStatus: "pending",
//       coordinatorStatus: "pending",
//       deanFeedback: "",
//       coordinatorFeedback: "",
//       submittedAt: new Date().toISOString()
//     }));
    
//     AppState.courseDetails = AppState.courseDetails.filter(c => c.facultyId !== facultyId);
//     AppState.courseDetails.push(...coursesWithStatus);
//     saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    
//     courses.forEach(course => {
//       const subject = AppState.subjects.find(s => s.id === course.subjectId);
//       if (subject) {
//         const progressKey = `${facultyId}_${course.subjectId}`;
//         AppState.syllabusProgress[progressKey] = {
//           facultyId,
//           facultyName: AppState.getFacultyById(facultyId)?.name,
//           subjectId: course.subjectId,
//           subjectName: subject.name,
//           subjectCode: subject.code,
//           course: course.course,
//           semester: course.semester,
//           sections: course.sections,
//           totalModules: course.modules,
//           completedModules: 0,
//           modules: Array(course.modules).fill(false),
//           lastUpdated: new Date().toISOString(),
//           completionPercentage: 0
//         };
//       }
//     });
//     saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//   },
  
//   updateCourseDetailCoordinatorStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.coordinatorStatus = status;
//       course.coordinatorFeedback = feedback;
//       if (status === "reviewed") {
//         course.reviewedAt = new Date().toISOString();
//       }
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
//     }
//   },
  
//   updateCourseDetailDeanStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.deanStatus = status;
//       course.deanFeedback = feedback;
//       if (status === "approved") {
//         course.approvedAt = new Date().toISOString();
//         AppState.checkSyllabusDiscrepancy(course.facultyId, course.subjectId);
//       }
//       if (status === "rejected") {
//         course.rejectedAt = new Date().toISOString();
//       }
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
//     }
//   },
  
//   getPendingCoordinatorReviews: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "pending"
//     );
//   },
  
//   getPendingDeanCourseApprovals: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "reviewed" && 
//       c.deanStatus === "pending"
//     );
//   },
  
//   getPendingDeanPreferenceApprovals: () => {
//     return AppState.subjectPreferences.filter(p => 
//       p.status === "allocated"
//     );
//   },
  
//   getPendingSubjectApprovals: () => {
//     return AppState.subjects.filter(s => s.approvalStatus === "pending");
//   },
  
//   getApprovedSubjects: () => {
//     return AppState.subjects.filter(s => s.approvalStatus === "approved");
//   },
  
//   getRejectedSubjects: () => {
//     return AppState.subjects.filter(s => s.approvalStatus === "rejected");
//   },
  
//   // Alias for backward compatibility
//   getPendingDeanApprovals: () => {
//     return AppState.getPendingDeanCourseApprovals();
//   },
  
//   // ============ SYLLABUS & PROGRESS FUNCTIONS ============
//   getSyllabusProgress: (facultyId, subjectId) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     return AppState.syllabusProgress[progressKey] || null;
//   },
  
//   updateSyllabusProgress: (facultyId, subjectId, moduleIndex, completed) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     if (AppState.syllabusProgress[progressKey]) {
//       const progress = AppState.syllabusProgress[progressKey];
//       progress.modules[moduleIndex] = completed;
//       progress.completedModules = progress.modules.filter(m => m).length;
//       progress.lastUpdated = new Date().toISOString();
//       progress.completionPercentage = calculateSyllabusProgress(
//         progress.completedModules, 
//         progress.totalModules
//       );
      
//       saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//       AppState.checkSyllabusDiscrepancy(facultyId, subjectId);
//     }
//   },
  
//   updateStudentProgress: (studentId, subjectId, moduleIndex, completed) => {
//     const key = `${studentId}_${subjectId}`;
//     if (!AppState.studentProgress[key]) {
//       const subject = AppState.subjects.find(s => s.id === subjectId);
//       AppState.studentProgress[key] = {
//         studentId,
//         subjectId,
//         subjectName: subject?.name,
//         totalModules: subject?.modules || 0,
//         completedModules: 0,
//         modules: Array(subject?.modules || 0).fill(false),
//         lastUpdated: new Date().toISOString(),
//       };
//     }
    
//     const progress = AppState.studentProgress[key];
//     progress.modules[moduleIndex] = completed;
//     progress.completedModules = progress.modules.filter(m => m).length;
//     progress.lastUpdated = new Date().toISOString();
    
//     saveToStorage(STORAGE_KEYS.STUDENT_PROGRESS, AppState.studentProgress);
//     AppState.checkSyllabusDiscrepancyForStudent(studentId, subjectId);
//   },
  
//   getStudentProgress: (studentId, subjectId) => {
//     const key = `${studentId}_${subjectId}`;
//     return AppState.studentProgress[key] || null;
//   },
  
//   checkSyllabusDiscrepancy: (facultyId, subjectId) => {
//     const facultyProgress = AppState.getSyllabusProgress(facultyId, subjectId);
//     if (!facultyProgress) return;
    
//     for (const key in AppState.studentProgress) {
//       if (key.includes(subjectId)) {
//         const studentProgress = AppState.studentProgress[key];
//         const facultyCompleted = facultyProgress.completedModules;
//         const studentCompleted = studentProgress.completedModules;
//         const threshold = Math.ceil(facultyProgress.totalModules * 0.1);
        
//         if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//           const issue = {
//             id: Date.now() + Math.random(),
//             type: "student_faculty_discrepancy",
//             subjectId,
//             subjectName: facultyProgress.subjectName,
//             facultyProgress: facultyCompleted,
//             studentProgress: studentCompleted,
//             facultyId,
//             studentId: studentProgress.studentId,
//             timestamp: new Date().toISOString(),
//             resolved: false
//           };
          
//           const exists = AppState.flaggedIssues.some(i => 
//             i.type === "student_faculty_discrepancy" && 
//             i.subjectId === subjectId && 
//             i.facultyId === facultyId &&
//             i.studentId === studentProgress.studentId &&
//             !i.resolved
//           );
          
//           if (!exists) {
//             AppState.flaggedIssues.push(issue);
//             saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//           }
//         }
//       }
//     }
//   },
  
//   checkSyllabusDiscrepancyForStudent: (studentId, subjectId) => {
//     const studentProgress = AppState.getStudentProgress(studentId, subjectId);
//     if (!studentProgress) return;
    
//     const facultyProgress = AppState.getSyllabusProgressForSubject(subjectId);
//     if (facultyProgress) {
//       const facultyCompleted = facultyProgress.completedModules;
//       const studentCompleted = studentProgress.completedModules;
//       const threshold = Math.ceil(studentProgress.totalModules * 0.1);
      
//       if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//         const issue = {
//           id: Date.now(),
//           type: "student_faculty_discrepancy",
//           subjectId,
//           subjectName: studentProgress.subjectName,
//           facultyProgress: facultyCompleted,
//           studentProgress: studentCompleted,
//           facultyId: facultyProgress.facultyId,
//           studentId,
//           timestamp: new Date().toISOString(),
//           resolved: false
//         };
        
//         const exists = AppState.flaggedIssues.some(i => 
//           i.type === "student_faculty_discrepancy" && 
//           i.subjectId === subjectId && 
//           i.facultyId === facultyProgress.facultyId &&
//           i.studentId === studentId &&
//           !i.resolved
//         );
        
//         if (!exists) {
//           AppState.flaggedIssues.push(issue);
//           saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//         }
//       }
//     }
//   },
  
//   getSyllabusProgressForSubject: (subjectId) => {
//     for (const key in AppState.syllabusProgress) {
//       if (key.includes(subjectId)) {
//         return AppState.syllabusProgress[key];
//       }
//     }
//     return null;
//   },
  
//   // ============ TIMETABLE FUNCTIONS ============
//   generateTimeSlots: (config) => {
//     return generateTimeSlotsUtil(config);
//   },
  
//   updateTimetableConfig: (config) => {
//     AppState.timetableConfig = config;
//     saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, config);
//   },
  
//   generateTimetable: () => {
//     console.log("=== GENERATING TIMETABLE ===");
//     const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
    
//     if (approvedCourses.length === 0) {
//       console.warn("No approved courses found");
//       return [];
//     }
    
//     const config = AppState.timetableConfig;
//     const timeSlots = AppState.generateTimeSlots(config);
//     const validTimeSlots = timeSlots.filter(s => !s.isLunch).map(s => s.time);
    
//     const timetable = [];
//     let id = 1;
//     const facultySchedule = {};
//     const roomSchedule = {};
    
//     COURSES.forEach(course => {
//       SEMESTERS.forEach(semester => {
//         SECTIONS.forEach(section => {
//           const sectionCourses = approvedCourses.filter(c => 
//             c.course === course && c.semester === semester
//           );
          
//           sectionCourses.forEach(courseDetail => {
//             const subject = AppState.subjects.find(s => s.id === courseDetail.subjectId);
//             if (!subject) return;
            
//             const faculty = AppState.faculty.find(f => f.id === courseDetail.facultyId);
//             if (!faculty) return;
            
//             for (let i = 0; i < subject.theoryClassesPerWeek; i++) {
//               let allocated = false;
//               let attempts = 0;
              
//               while (!allocated && attempts < 100) {
//                 const day = config.days[Math.floor(Math.random() * config.days.length)];
//                 const timeSlot = Math.floor(Math.random() * validTimeSlots.length);
//                 const time = validTimeSlots[timeSlot];
                
//                 const facultyKey = `${day}_${time}_${faculty.id}`;
//                 if (facultySchedule[facultyKey]) {
//                   attempts++;
//                   continue;
//                 }
                
//                 let availableRoom = null;
//                 const theoryRooms = AppState.rooms.filter(r => r.type === "Theory");
                
//                 for (const room of theoryRooms) {
//                   const roomKey = `${day}_${time}_${room.name}`;
//                   if (!roomSchedule[roomKey]) {
//                     availableRoom = room;
//                     break;
//                   }
//                 }
                
//                 if (!availableRoom) {
//                   attempts++;
//                   continue;
//                 }
                
//                 timetable.push({
//                   id: id++,
//                   course,
//                   semester,
//                   section,
//                   day,
//                   time,
//                   subject: subject.name,
//                   subjectId: subject.id,
//                   subjectCode: subject.code,
//                   facultyId: faculty.id,
//                   facultyName: faculty.name,
//                   facultyAvatar: faculty.avatar,
//                   room: availableRoom.name,
//                   type: "theory",
//                   color: faculty.color
//                 });
                
//                 facultySchedule[facultyKey] = true;
//                 roomSchedule[`${day}_${time}_${availableRoom.name}`] = true;
//                 allocated = true;
//               }
//             }
            
//             if (subject.labPeriodsPerWeek > 0) {
//               for (let i = 0; i < subject.labPeriodsPerWeek; i += 2) {
//                 let allocated = false;
//                 let attempts = 0;
                
//                 while (!allocated && attempts < 100) {
//                   const day = config.days[Math.floor(Math.random() * config.days.length)];
//                   const timeSlot = Math.floor(Math.random() * (validTimeSlots.length - 1));
//                   const time1 = validTimeSlots[timeSlot];
//                   const time2 = validTimeSlots[timeSlot + 1];
                  
//                   const facultyKey1 = `${day}_${time1}_${faculty.id}`;
//                   const facultyKey2 = `${day}_${time2}_${faculty.id}`;
                  
//                   if (facultySchedule[facultyKey1] || facultySchedule[facultyKey2]) {
//                     attempts++;
//                     continue;
//                   }
                  
//                   let availableRoom = null;
//                   const labRooms = AppState.rooms.filter(r => r.type === "Lab");
                  
//                   for (const room of labRooms) {
//                     const roomKey1 = `${day}_${time1}_${room.name}`;
//                     const roomKey2 = `${day}_${time2}_${room.name}`;
                    
//                     if (!roomSchedule[roomKey1] && !roomSchedule[roomKey2]) {
//                       availableRoom = room;
//                       break;
//                     }
//                   }
                  
//                   if (!availableRoom) {
//                     attempts++;
//                     continue;
//                   }
                  
//                   timetable.push({
//                     id: id++,
//                     course,
//                     semester,
//                     section,
//                     day,
//                     time: time1,
//                     subject: `${subject.name} Lab`,
//                     subjectId: subject.id,
//                     subjectCode: subject.code,
//                     facultyId: faculty.id,
//                     facultyName: faculty.name,
//                     facultyAvatar: faculty.avatar,
//                     room: availableRoom.name,
//                     type: "lab",
//                     color: faculty.color
//                   });
                  
//                   timetable.push({
//                     id: id++,
//                     course,
//                     semester,
//                     section,
//                     day,
//                     time: time2,
//                     subject: `${subject.name} Lab`,
//                     subjectId: subject.id,
//                     subjectCode: subject.code,
//                     facultyId: faculty.id,
//                     facultyName: faculty.name,
//                     facultyAvatar: faculty.avatar,
//                     room: availableRoom.name,
//                     type: "lab",
//                     color: faculty.color
//                   });
                  
//                   facultySchedule[facultyKey1] = true;
//                   facultySchedule[facultyKey2] = true;
//                   roomSchedule[`${day}_${time1}_${availableRoom.name}`] = true;
//                   roomSchedule[`${day}_${time2}_${availableRoom.name}`] = true;
//                   allocated = true;
//                 }
//               }
//             }
//           });
//         });
//       });
//     });
    
//     AppState.timetable = timetable;
//     saveToStorage(STORAGE_KEYS.TIMETABLE, timetable);
    
//     console.log(`Generated ${timetable.length} timetable slots`);
//     return timetable;
//   },
  
//   getFacultySchedule: (facultyId) => {
//     return AppState.timetable.filter(t => t.facultyId === facultyId);
//   },
  
//   getStudentSchedule: (course, semester, section) => {
//     return AppState.timetable.filter(t => 
//       t.course === course && 
//       t.semester === semester && 
//       t.section === section
//     );
//   },
  
//   checkAllConflicts: () => {
//     const conflicts = [];
    
//     for (let i = 0; i < AppState.timetable.length; i++) {
//       for (let j = i + 1; j < AppState.timetable.length; j++) {
//         const a = AppState.timetable[i];
//         const b = AppState.timetable[j];
        
//         if (a.day === b.day && a.time === b.time) {
//           if (a.facultyId === b.facultyId) {
//             conflicts.push({
//               type: "faculty",
//               message: `${a.facultyName} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
          
//           if (a.room === b.room) {
//             conflicts.push({
//               type: "room",
//               message: `Room ${a.room} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
//         }
//       }
//     }
    
//     return conflicts;
//   },
  
//   // ============ FLAGGED ISSUES FUNCTIONS ============
//   getFlaggedIssues: () => {
//     return AppState.flaggedIssues.filter(issue => !issue.resolved);
//   },
  
//   resolveFlaggedIssue: (issueId) => {
//     const issue = AppState.flaggedIssues.find(i => i.id === issueId);
//     if (issue) {
//       issue.resolved = true;
//       saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//     }
//   },
  
//   // ============ INITIALIZATION ============
//   initializeStorage: () => {
//     const keys = [
//       STORAGE_KEYS.FACULTY, STORAGE_KEYS.SUBJECTS, STORAGE_KEYS.SUBJECT_PREFERENCES,
//       STORAGE_KEYS.ROOMS, STORAGE_KEYS.TIMETABLE_CONFIG, STORAGE_KEYS.SEMESTER_DETAILS,
//       STORAGE_KEYS.FLAGGED_ISSUES, STORAGE_KEYS.STUDENT_PROGRESS, STORAGE_KEYS.DEAN_APPROVALS,
//       STORAGE_KEYS.LEAVE_REQUESTS, STORAGE_KEYS.CALENDAR_EVENTS, STORAGE_KEYS.COURSE_DETAILS,
//       STORAGE_KEYS.TIMETABLE, STORAGE_KEYS.SYLLABUS_PROGRESS, STORAGE_KEYS.FACULTY_SUBMISSIONS,
//       STORAGE_KEYS.PREFERENCE_SETTINGS, STORAGE_KEYS.FACULTY_PREFERENCE_FORM
//     ];
    
//     const defaultValues = {
//       [STORAGE_KEYS.FACULTY]: DEFAULT_FACULTY,
//       [STORAGE_KEYS.SUBJECTS]: DEFAULT_SUBJECTS,
//       [STORAGE_KEYS.SUBJECT_PREFERENCES]: DEFAULT_SUBJECT_PREFERENCES,
//       [STORAGE_KEYS.ROOMS]: DEFAULT_ROOMS,
//       [STORAGE_KEYS.TIMETABLE_CONFIG]: DEFAULT_TIMETABLE_CONFIG,
//       [STORAGE_KEYS.SEMESTER_DETAILS]: DEFAULT_SEMESTER_DETAILS,
//       [STORAGE_KEYS.FLAGGED_ISSUES]: [],
//       [STORAGE_KEYS.STUDENT_PROGRESS]: {},
//       [STORAGE_KEYS.DEAN_APPROVALS]: {},
//       [STORAGE_KEYS.LEAVE_REQUESTS]: [],
//       [STORAGE_KEYS.CALENDAR_EVENTS]: DEFAULT_CALENDAR_EVENTS,
//       [STORAGE_KEYS.COURSE_DETAILS]: [],
//       [STORAGE_KEYS.TIMETABLE]: [],
//       [STORAGE_KEYS.SYLLABUS_PROGRESS]: {},
//       [STORAGE_KEYS.FACULTY_SUBMISSIONS]: [],
//       [STORAGE_KEYS.PREFERENCE_SETTINGS]: {
//         requireOneCoreOneMajorOneMinor: true,
//         requireDifferentSemesters: false,
//         maxPreferencesPerFaculty: 3,
//         minPreferencesRequired: 3,
//         allowSameSemester: true,
//         allowSameType: false,
//         requireDifferentSubjects: true
//       },
//       [STORAGE_KEYS.FACULTY_PREFERENCE_FORM]: {}
//     };
    
//     keys.forEach(key => {
//       if (!localStorage.getItem(key) && defaultValues[key] !== undefined) {
//         saveToStorage(key, defaultValues[key]);
//       }
//     });
    
//     const currentConfig = loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG);
//     if (!currentConfig.lunchBreak) {
//       currentConfig.lunchBreak = { start: "12:30", duration: 40 };
//       saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, currentConfig);
//       AppState.timetableConfig = currentConfig;
//     }
    
//     let currentSubjects = loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
//     let needsUpdate = false;
//     const updatedSubjects = currentSubjects.map(subject => {
//       if (!subject.approvalStatus) {
//         needsUpdate = true;
//         return { ...subject, approvalStatus: "approved" };
//       }
//       return subject;
//     });
    
//     if (needsUpdate) {
//       saveToStorage(STORAGE_KEYS.SUBJECTS, updatedSubjects);
//       AppState.subjects = updatedSubjects;
//     }
//   },
// };

// AppState.initializeStorage();

// if (typeof window !== 'undefined') {
//   window.AppState = AppState;
// }

// // src/AppState.js
// import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "./utils/storage";
// import { 
//   DEFAULT_FACULTY, 
//   DEFAULT_SUBJECTS, 
//   DEFAULT_SUBJECT_PREFERENCES, 
//   DEFAULT_ROOMS, 
//   DEFAULT_TIMETABLE_CONFIG, 
//   DEFAULT_SEMESTER_DETAILS,
//   DEFAULT_CALENDAR_EVENTS,
//   COURSES,
//   SEMESTERS,
//   SECTIONS
// } from "./data/mockData";

// // Helper function to calculate syllabus progress
// const calculateSyllabusProgress = (completedModules, totalModules) => {
//   return totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
// };

// // Helper function to generate time slots with lunch break and breaks after every 2 classes
// const generateTimeSlotsUtil = (config) => {
//   const slots = [];
//   const start = new Date(`1970-01-01T${config.startTime}:00`);
//   const end = new Date(`1970-01-01T${config.endTime}:00`);
  
//   let current = new Date(start);
//   let periodNumber = 1;
//   let classesBeforeBreak = 0;
//   let lunchAdded = false;
  
//   const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
//   const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);
  
//   while (current < end) {
//     const timeStr = current.toTimeString().substring(0, 5);
//     const endTime = new Date(current.getTime() + config.classDuration * 60000);
//     const endTimeStr = endTime.toTimeString().substring(0, 5);
    
//     // Check for lunch break
//     if (!lunchAdded && current >= lunchStart && current < lunchEnd) {
//       slots.push({
//         time: timeStr,
//         endTime: lunchEnd.toTimeString().substring(0, 5),
//         period: "LUNCH",
//         isLunch: true,
//         isBreak: false,
//         label: "LUNCH BREAK"
//       });
//       current = new Date(lunchEnd);
//       lunchAdded = true;
//       classesBeforeBreak = 0;
//       continue;
//     }
    
//     // Add class
//     if (endTime <= end) {
//       slots.push({
//         time: timeStr,
//         endTime: endTimeStr,
//         period: `P${periodNumber}`,
//         isLunch: false,
//         isBreak: false,
//         label: `${timeStr} - ${endTimeStr}`
//       });
//       periodNumber++;
//       classesBeforeBreak++;
//       current = new Date(endTime);
      
//       // Add break after every 2 classes
//       if (classesBeforeBreak === 2 && config.breakDuration > 0) {
//         const breakStart = new Date(current);
//         const breakEnd = new Date(current.getTime() + config.breakDuration * 60000);
        
//         let shouldAddBreak = false;
//         if (!lunchAdded && breakEnd <= lunchStart) {
//           shouldAddBreak = true;
//         } else if (lunchAdded && breakEnd <= end) {
//           shouldAddBreak = true;
//         }
        
//         if (shouldAddBreak) {
//           slots.push({
//             time: breakStart.toTimeString().substring(0, 5),
//             endTime: breakEnd.toTimeString().substring(0, 5),
//             period: "BREAK",
//             isLunch: false,
//             isBreak: true,
//             label: "SHORT BREAK"
//           });
//           current = breakEnd;
//           classesBeforeBreak = 0;
//         } else {
//           classesBeforeBreak = 0;
//         }
//       }
//     } else {
//       break;
//     }
//   }
  
//   return slots;
// };

// export const AppState = {
//   // Data stores
//   faculty: [],
//   subjects: [],
//   subjectPreferences: [],
//   courseDetails: [],
//   timetable: [],
//   syllabusProgress: {},
//   rooms: [],
//   timetableConfig: {},
//   semesterDetails: {},
//   flaggedIssues: [],
//   studentProgress: {},
//   deanApprovals: {},
  
//   // Initialize all data
//   init: () => {
//     AppState.faculty = loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
//     AppState.subjects = loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
//     AppState.subjectPreferences = loadFromStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, DEFAULT_SUBJECT_PREFERENCES);
//     AppState.courseDetails = loadFromStorage(STORAGE_KEYS.COURSE_DETAILS, []);
//     AppState.timetable = loadFromStorage(STORAGE_KEYS.TIMETABLE, []);
//     AppState.syllabusProgress = loadFromStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, {});
//     AppState.rooms = loadFromStorage(STORAGE_KEYS.ROOMS, DEFAULT_ROOMS);
//     AppState.timetableConfig = loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG);
//     AppState.semesterDetails = loadFromStorage(STORAGE_KEYS.SEMESTER_DETAILS, DEFAULT_SEMESTER_DETAILS);
//     AppState.flaggedIssues = loadFromStorage(STORAGE_KEYS.FLAGGED_ISSUES, []);
//     AppState.studentProgress = loadFromStorage(STORAGE_KEYS.STUDENT_PROGRESS, {});
//     AppState.deanApprovals = loadFromStorage(STORAGE_KEYS.DEAN_APPROVALS, {});
    
//     // Ensure faculty data is valid
//     if (!AppState.faculty || AppState.faculty.length === 0) {
//       AppState.faculty = DEFAULT_FACULTY;
//       saveToStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
//     }
//   },
  
//   // ============ FACULTY FUNCTIONS ============
//   getFacultyById: (id) => {
//     return AppState.faculty.find(f => f.id === id);
//   },
  
//   getFacultyByEmail: (email) => {
//     return AppState.faculty.find(f => f.email === email);
//   },
  
//   getCourseDetailsByFacultyId: (facultyId) => {
//     return AppState.courseDetails.filter(c => c.facultyId === facultyId);
//   },
  
//   updateFacultyRemainingHours: (facultyId, assignedHours) => {
//     const faculty = AppState.faculty.find(f => f.id === facultyId);
//     if (faculty) {
//       faculty.assignedHours += assignedHours;
//       faculty.remainingHours = faculty.maxHours - faculty.assignedHours;
//       saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
//     }
//   },
  
//   // ============ PREFERENCE FUNCTIONS ============
//   getPreferenceByFacultyId: (facultyId) => {
//     return AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//   },
  
//   submitSubjectPreferences: (facultyId, preferences) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = true;
//       pref.preferences = preferences;
//       pref.status = "pending";
//       pref.feedback = "";
//       pref.submittedAt = new Date().toISOString();
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   updatePreferenceStatus: (facultyId, status, feedback = "", allocatedSubjects = []) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.status = status;
//       pref.feedback = feedback;
      
//       if (status === "allocated" && allocatedSubjects.length > 0) {
//         pref.allocatedSubjects = allocatedSubjects;
//         pref.allocatedAt = new Date().toISOString();
        
//         allocatedSubjects.forEach(subjectId => {
//           const subject = AppState.subjects.find(s => s.id === subjectId);
//           if (subject) {
//             AppState.updateFacultyRemainingHours(facultyId, subject.totalWeeklyClasses);
//           }
//         });
//       }
      
//       if (status === "approved") {
//         pref.approvedAt = new Date().toISOString();
//         pref.approvedBy = "dean";
//       }
      
//       if (status === "rejected") {
//         pref.rejectedAt = new Date().toISOString();
//       }
      
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   resetPreferenceForm: (facultyId) => {
//     const pref = AppState.subjectPreferences.find(p => p.facultyId === facultyId);
//     if (pref) {
//       pref.submitted = false;
//       pref.status = "pending";
//       pref.feedback = "";
//       pref.preferences = [];
//       pref.allocatedSubjects = [];
//       saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
//     }
//   },
  
//   // ============ SEMESTER FUNCTIONS ============
//   updateSemesterDetails: (course, semester, details) => {
//     if (!AppState.semesterDetails[course]) {
//       AppState.semesterDetails[course] = {};
//     }
//     AppState.semesterDetails[course][semester] = details;
//     saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
//   },
  
//   getSubjectsForCourseAndSemester: (course, semester) => {
//     const details = AppState.semesterDetails[course]?.[semester];
//     if (!details) return [];
    
//     return details.subjects.map(subjectId => 
//       AppState.subjects.find(s => s.id === subjectId)
//     ).filter(s => s && s.approvalStatus === "approved");
//   },
  
//   // ============ COURSE DETAILS FUNCTIONS ============
//   submitCourseDetails: (facultyId, courses) => {
//     const coursesWithStatus = courses.map(course => ({
//       ...course,
//       deanStatus: "pending",
//       coordinatorStatus: "pending",
//       deanFeedback: "",
//       coordinatorFeedback: "",
//       submittedAt: new Date().toISOString()
//     }));
    
//     AppState.courseDetails = AppState.courseDetails.filter(c => c.facultyId !== facultyId);
//     AppState.courseDetails.push(...coursesWithStatus);
//     saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    
//     courses.forEach(course => {
//       const subject = AppState.subjects.find(s => s.id === course.subjectId);
//       if (subject) {
//         const progressKey = `${facultyId}_${course.subjectId}`;
//         AppState.syllabusProgress[progressKey] = {
//           facultyId,
//           facultyName: AppState.getFacultyById(facultyId)?.name,
//           subjectId: course.subjectId,
//           subjectName: subject.name,
//           subjectCode: subject.code,
//           course: course.course,
//           semester: course.semester,
//           sections: course.sections,
//           totalModules: course.modules,
//           completedModules: 0,
//           modules: Array(course.modules).fill(false),
//           lastUpdated: new Date().toISOString(),
//           completionPercentage: 0
//         };
//       }
//     });
//     saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//   },
  
//   updateCourseDetailCoordinatorStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.coordinatorStatus = status;
//       course.coordinatorFeedback = feedback;
//       if (status === "reviewed") {
//         course.reviewedAt = new Date().toISOString();
//       }
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
//     }
//   },
  
//   updateCourseDetailDeanStatus: (courseId, status, feedback = "") => {
//     const course = AppState.courseDetails.find(c => c.id === courseId);
//     if (course) {
//       course.deanStatus = status;
//       course.deanFeedback = feedback;
//       if (status === "approved") {
//         course.approvedAt = new Date().toISOString();
//         AppState.checkSyllabusDiscrepancy(course.facultyId, course.subjectId);
//       }
//       if (status === "rejected") {
//         course.rejectedAt = new Date().toISOString();
//       }
//       saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
//     }
//   },
  
//   getPendingCoordinatorReviews: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "pending"
//     );
//   },
  
//   getPendingDeanCourseApprovals: () => {
//     return AppState.courseDetails.filter(c => 
//       c.coordinatorStatus === "reviewed" && 
//       c.deanStatus === "pending"
//     );
//   },
  
//   getPendingDeanPreferenceApprovals: () => {
//     return AppState.subjectPreferences.filter(p => 
//       p.status === "allocated"
//     );
//   },
  
//   getPendingSubjectApprovals: () => {
//     return AppState.subjects.filter(s => s.approvalStatus === "pending");
//   },
  
//   getApprovedSubjects: () => {
//     return AppState.subjects.filter(s => s.approvalStatus === "approved");
//   },
  
//   getRejectedSubjects: () => {
//     return AppState.subjects.filter(s => s.approvalStatus === "rejected");
//   },
  
//   // Alias for backward compatibility
//   getPendingDeanApprovals: () => {
//     return AppState.getPendingDeanCourseApprovals();
//   },
  
//   // ============ SYLLABUS & PROGRESS FUNCTIONS ============
//   getSyllabusProgress: (facultyId, subjectId) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     return AppState.syllabusProgress[progressKey] || null;
//   },
  
//   updateSyllabusProgress: (facultyId, subjectId, moduleIndex, completed) => {
//     const progressKey = `${facultyId}_${subjectId}`;
//     if (AppState.syllabusProgress[progressKey]) {
//       const progress = AppState.syllabusProgress[progressKey];
//       progress.modules[moduleIndex] = completed;
//       progress.completedModules = progress.modules.filter(m => m).length;
//       progress.lastUpdated = new Date().toISOString();
//       progress.completionPercentage = calculateSyllabusProgress(
//         progress.completedModules, 
//         progress.totalModules
//       );
      
//       saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
//       AppState.checkSyllabusDiscrepancy(facultyId, subjectId);
//     }
//   },
  
//   updateStudentProgress: (studentId, subjectId, moduleIndex, completed) => {
//     const key = `${studentId}_${subjectId}`;
//     if (!AppState.studentProgress[key]) {
//       const subject = AppState.subjects.find(s => s.id === subjectId);
//       AppState.studentProgress[key] = {
//         studentId,
//         subjectId,
//         subjectName: subject?.name,
//         totalModules: subject?.modules || 0,
//         completedModules: 0,
//         modules: Array(subject?.modules || 0).fill(false),
//         lastUpdated: new Date().toISOString(),
//       };
//     }
    
//     const progress = AppState.studentProgress[key];
//     progress.modules[moduleIndex] = completed;
//     progress.completedModules = progress.modules.filter(m => m).length;
//     progress.lastUpdated = new Date().toISOString();
    
//     saveToStorage(STORAGE_KEYS.STUDENT_PROGRESS, AppState.studentProgress);
//     AppState.checkSyllabusDiscrepancyForStudent(studentId, subjectId);
//   },
  
//   getStudentProgress: (studentId, subjectId) => {
//     const key = `${studentId}_${subjectId}`;
//     return AppState.studentProgress[key] || null;
//   },
  
//   checkSyllabusDiscrepancy: (facultyId, subjectId) => {
//     const facultyProgress = AppState.getSyllabusProgress(facultyId, subjectId);
//     if (!facultyProgress) return;
    
//     for (const key in AppState.studentProgress) {
//       if (key.includes(subjectId)) {
//         const studentProgress = AppState.studentProgress[key];
//         const facultyCompleted = facultyProgress.completedModules;
//         const studentCompleted = studentProgress.completedModules;
//         const threshold = Math.ceil(facultyProgress.totalModules * 0.1);
        
//         if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//           const issue = {
//             id: Date.now() + Math.random(),
//             type: "student_faculty_discrepancy",
//             subjectId,
//             subjectName: facultyProgress.subjectName,
//             facultyProgress: facultyCompleted,
//             studentProgress: studentCompleted,
//             facultyId,
//             studentId: studentProgress.studentId,
//             timestamp: new Date().toISOString(),
//             resolved: false
//           };
          
//           const exists = AppState.flaggedIssues.some(i => 
//             i.type === "student_faculty_discrepancy" && 
//             i.subjectId === subjectId && 
//             i.facultyId === facultyId &&
//             i.studentId === studentProgress.studentId &&
//             !i.resolved
//           );
          
//           if (!exists) {
//             AppState.flaggedIssues.push(issue);
//             saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//           }
//         }
//       }
//     }
//   },
  
//   checkSyllabusDiscrepancyForStudent: (studentId, subjectId) => {
//     const studentProgress = AppState.getStudentProgress(studentId, subjectId);
//     if (!studentProgress) return;
    
//     const facultyProgress = AppState.getSyllabusProgressForSubject(subjectId);
//     if (facultyProgress) {
//       const facultyCompleted = facultyProgress.completedModules;
//       const studentCompleted = studentProgress.completedModules;
//       const threshold = Math.ceil(studentProgress.totalModules * 0.1);
      
//       if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
//         const issue = {
//           id: Date.now(),
//           type: "student_faculty_discrepancy",
//           subjectId,
//           subjectName: studentProgress.subjectName,
//           facultyProgress: facultyCompleted,
//           studentProgress: studentCompleted,
//           facultyId: facultyProgress.facultyId,
//           studentId,
//           timestamp: new Date().toISOString(),
//           resolved: false
//         };
        
//         const exists = AppState.flaggedIssues.some(i => 
//           i.type === "student_faculty_discrepancy" && 
//           i.subjectId === subjectId && 
//           i.facultyId === facultyProgress.facultyId &&
//           i.studentId === studentId &&
//           !i.resolved
//         );
        
//         if (!exists) {
//           AppState.flaggedIssues.push(issue);
//           saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//         }
//       }
//     }
//   },
  
//   getSyllabusProgressForSubject: (subjectId) => {
//     for (const key in AppState.syllabusProgress) {
//       if (key.includes(subjectId)) {
//         return AppState.syllabusProgress[key];
//       }
//     }
//     return null;
//   },
  
//   // ============ TIMETABLE FUNCTIONS ============
//   generateTimeSlots: (config) => {
//     return generateTimeSlotsUtil(config);
//   },
  
//   updateTimetableConfig: (config) => {
//     AppState.timetableConfig = config;
//     saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, config);
//   },
  
//   generateTimetable: () => {
//   console.log("=== GENERATING TIMETABLE (Conflict-free & Gap-free) ===");

//   // ------------------------------------------------------------------
//   // Step 1: Build a list of all required teaching sessions
//   // ------------------------------------------------------------------
//   const buildSessionList = (approvedCourses) => {
//     const sessions = [];
//     for (const courseDetail of approvedCourses) {
//       const subject = AppState.subjects.find(s => s.id === courseDetail.subjectId);
//       if (!subject) continue;
//       const faculty = AppState.faculty.find(f => f.id === courseDetail.facultyId);
//       if (!faculty) continue;

//       const sections = courseDetail.sections || SECTIONS;

//       for (const section of sections) {
//         // Theory sessions (each is one slot)
//         for (let i = 0; i < subject.theoryClassesPerWeek; i++) {
//           sessions.push({
//             id: `${courseDetail.id}_theory_${section}_${i}`,
//             course: courseDetail.course,
//             semester: courseDetail.semester,
//             section,
//             subjectId: subject.id,
//             subjectName: subject.name,
//             subjectCode: subject.code,
//             facultyId: faculty.id,
//             facultyName: faculty.name,
//             facultyAvatar: faculty.avatar,
//             color: faculty.color,
//             type: 'theory',
//           });
//         }
//         // Lab sessions (each lab period is one slot, but they need to be paired consecutively)
//         for (let i = 0; i < subject.labPeriodsPerWeek; i++) {
//           sessions.push({
//             id: `${courseDetail.id}_lab_${section}_${i}`,
//             course: courseDetail.course,
//             semester: courseDetail.semester,
//             section,
//             subjectId: subject.id,
//             subjectName: subject.name,
//             subjectCode: subject.code,
//             facultyId: faculty.id,
//             facultyName: faculty.name,
//             facultyAvatar: faculty.avatar,
//             color: faculty.color,
//             type: 'lab',
//           });
//         }
//       }
//     }
//     return sessions;
//   };

//   // ------------------------------------------------------------------
//   // Step 2: Sort sessions heuristically (labs first, then by faculty workload)
//   // ------------------------------------------------------------------
//   const sortSessions = (sessions) => {
//     // Count total sessions per faculty
//     const facultyCount = {};
//     sessions.forEach(s => { facultyCount[s.facultyId] = (facultyCount[s.facultyId] || 0) + 1; });
//     return [...sessions].sort((a, b) => {
//       if (a.type !== b.type) return a.type === 'lab' ? -1 : 1;
//       return (facultyCount[b.facultyId] || 0) - (facultyCount[a.facultyId] || 0);
//     });
//   };

//   // ------------------------------------------------------------------
//   // Get approved courses
//   // ------------------------------------------------------------------
//   const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
//   if (approvedCourses.length === 0) {
//     console.warn("No approved courses found");
//     return [];
//   }

//   const config = AppState.timetableConfig;
//   const days = config.days;

//   // Generate all time slots of the day (including lunch and breaks)
//   const allTimeSlots = AppState.generateTimeSlots(config);
//   // Keep only the teaching slots (exclude lunch and short breaks)
//   const teachingSlots = allTimeSlots.filter(s => !s.isLunch && !s.isBreak);
//   // teachingSlots is an array of objects: { time, period, endTime, ... }

//   // ------------------------------------------------------------------
//   // Build and sort session list
//   // ------------------------------------------------------------------
//   let sessions = buildSessionList(approvedCourses);
//   const totalTeachingSlots = days.length * teachingSlots.length;
//   const totalSessionsNeeded = sessions.length;

//   console.log(`Total teaching slots available: ${totalTeachingSlots}`);
//   console.log(`Total sessions to schedule: ${totalSessionsNeeded}`);

//   // If there are fewer slots than sessions, we cannot schedule everything.
//   // We'll still try, but may leave sessions unscheduled (should not happen with balanced data).
//   if (totalSessionsNeeded > totalTeachingSlots) {
//     console.error(`Not enough teaching slots! Need ${totalSessionsNeeded}, have ${totalTeachingSlots}`);
//   }

//   sessions = sortSessions(sessions);

//   // ------------------------------------------------------------------
//   // Data structures to track occupancy
//   // ------------------------------------------------------------------
//   const facultyOccupancy = {};   // key: `${day}_${time}_${facultyId}`
//   const roomOccupancy = {};      // key: `${day}_${time}_${roomName}`

//   // Helper to find an available theory room at a given (day, time)
//   const getAvailableTheoryRoom = (day, time) => {
//     const theoryRooms = AppState.rooms.filter(r => r.type === "Theory");
//     return theoryRooms.find(r => !roomOccupancy[`${day}_${time}_${r.name}`]);
//   };

//   // Helper to find a lab room free for two consecutive slots
//   const getAvailableLabRoom = (day, time1, time2) => {
//     const labRooms = AppState.rooms.filter(r => r.type === "Lab");
//     return labRooms.find(r => !roomOccupancy[`${day}_${time1}_${r.name}`] && !roomOccupancy[`${day}_${time2}_${r.name}`]);
//   };

//   // ------------------------------------------------------------------
//   // Step 3 & 4: Fill every teaching slot sequentially
//   // ------------------------------------------------------------------
//   const timetable = [];
//   let sessionIdx = 0;   // index of the next session to try

//   // Iterate over each day and each teaching slot in order
//   for (let d = 0; d < days.length; d++) {
//     const day = days[d];
//     for (let s = 0; s < teachingSlots.length; s++) {
//       const slot = teachingSlots[s];
//       const time = slot.time;

//       // If we have already scheduled all sessions, break out (but we should fill remaining slots with free periods)
//       if (sessionIdx >= sessions.length) {
//         // No more sessions to assign – fill with free period to avoid gaps
//         timetable.push({
//           id: Date.now() + Math.random(),
//           subject: "Free Period",
//           subjectCode: "FREE",
//           facultyName: "None",
//           facultyId: null,
//           room: "N/A",
//           type: "free",
//           color: "#cccccc",
//           day,
//           time,
//           course: "",
//           semester: "",
//           section: "",
//         });
//         continue;
//       }

//       let assigned = false;
//       // Try to assign the current session; if conflict, try the next one (simple linear probe)
//       for (let i = sessionIdx; i < sessions.length && !assigned; i++) {
//         const session = sessions[i];
//         if (session.assigned) continue; // should not happen because we remove assigned ones

//         if (session.type === 'lab') {
//           // Lab requires two consecutive teaching slots
//           const nextSlot = teachingSlots[s + 1];
//           if (!nextSlot) continue; // no next slot available for this lab
//           const time2 = nextSlot.time;
//           const facultyKey1 = `${day}_${time}_${session.facultyId}`;
//           const facultyKey2 = `${day}_${time2}_${session.facultyId}`;
//           if (facultyOccupancy[facultyKey1] || facultyOccupancy[facultyKey2]) continue;

//           const room = getAvailableLabRoom(day, time, time2);
//           if (!room) continue;

//           // Allocate lab (two consecutive slots)
//           timetable.push({
//             id: Date.now() + Math.random(),
//             course: session.course,
//             semester: session.semester,
//             section: session.section,
//             day,
//             time,
//             subject: session.subjectName,
//             subjectId: session.subjectId,
//             subjectCode: session.subjectCode,
//             facultyId: session.facultyId,
//             facultyName: session.facultyName,
//             facultyAvatar: session.facultyAvatar,
//             room: room.name,
//             type: "lab",
//             color: session.color,
//           });
//           timetable.push({
//             id: Date.now() + Math.random(),
//             course: session.course,
//             semester: session.semester,
//             section: session.section,
//             day,
//             time: time2,
//             subject: session.subjectName,
//             subjectId: session.subjectId,
//             subjectCode: session.subjectCode,
//             facultyId: session.facultyId,
//             facultyName: session.facultyName,
//             facultyAvatar: session.facultyAvatar,
//             room: room.name,
//             type: "lab",
//             color: session.color,
//           });

//           // Mark occupancy
//           facultyOccupancy[facultyKey1] = true;
//           facultyOccupancy[facultyKey2] = true;
//           roomOccupancy[`${day}_${time}_${room.name}`] = true;
//           roomOccupancy[`${day}_${time2}_${room.name}`] = true;

//           // Remove this session from the list (swap with last and pop)
//           sessions[i] = sessions[sessions.length - 1];
//           sessions.pop();
//           assigned = true;
//           // Skip the next teaching slot because we already used it
//           s++; // increment outer slot counter
//           break;
//         } else {
//           // Theory session (single slot)
//           const facultyKey = `${day}_${time}_${session.facultyId}`;
//           if (facultyOccupancy[facultyKey]) continue;

//           const room = getAvailableTheoryRoom(day, time);
//           if (!room) continue;

//           timetable.push({
//             id: Date.now() + Math.random(),
//             course: session.course,
//             semester: session.semester,
//             section: session.section,
//             day,
//             time,
//             subject: session.subjectName,
//             subjectId: session.subjectId,
//             subjectCode: session.subjectCode,
//             facultyId: session.facultyId,
//             facultyName: session.facultyName,
//             facultyAvatar: session.facultyAvatar,
//             room: room.name,
//             type: "theory",
//             color: session.color,
//           });

//           facultyOccupancy[facultyKey] = true;
//           roomOccupancy[`${day}_${time}_${room.name}`] = true;

//           // Remove session
//           sessions[i] = sessions[sessions.length - 1];
//           sessions.pop();
//           assigned = true;
//           break;
//         }
//       }

//       if (!assigned) {
//         // No session could be placed at this slot – insert a free period to avoid gaps
//         timetable.push({
//           id: Date.now() + Math.random(),
//           subject: "Free Period",
//           subjectCode: "FREE",
//           facultyName: "None",
//           facultyId: null,
//           room: "N/A",
//           type: "free",
//           color: "#cccccc",
//           day,
//           time,
//           course: "",
//           semester: "",
//           section: "",
//         });
//       }
//     }
//   }

//   // If any sessions remain unscheduled (shouldn't happen with correct data), add them as free periods
//   if (sessions.length > 0) {
//     console.warn(`${sessions.length} sessions could not be scheduled. They will be ignored.`);
//   }

//   AppState.timetable = timetable;
//   saveToStorage(STORAGE_KEYS.TIMETABLE, timetable);
//   console.log(`Generated ${timetable.length} timetable slots (includes free periods if needed)`);
//   return timetable;
// },
  
//   getFacultySchedule: (facultyId) => {
//     return AppState.timetable.filter(t => t.facultyId === facultyId);
//   },
  
//   getStudentSchedule: (course, semester, section) => {
//     return AppState.timetable.filter(t => 
//       t.course === course && 
//       t.semester === semester && 
//       t.section === section
//     );
//   },
  
//   checkAllConflicts: () => {
//     const conflicts = [];
    
//     for (let i = 0; i < AppState.timetable.length; i++) {
//       for (let j = i + 1; j < AppState.timetable.length; j++) {
//         const a = AppState.timetable[i];
//         const b = AppState.timetable[j];
        
//         if (a.day === b.day && a.time === b.time) {
//           if (a.facultyId === b.facultyId) {
//             conflicts.push({
//               type: "faculty",
//               message: `${a.facultyName} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
          
//           if (a.room === b.room) {
//             conflicts.push({
//               type: "room",
//               message: `Room ${a.room} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
//             });
//           }
//         }
//       }
//     }
    
//     return conflicts;
//   },
  
//   // ============ FLAGGED ISSUES FUNCTIONS ============
//   getFlaggedIssues: () => {
//     return AppState.flaggedIssues.filter(issue => !issue.resolved);
//   },
  
//   resolveFlaggedIssue: (issueId) => {
//     const issue = AppState.flaggedIssues.find(i => i.id === issueId);
//     if (issue) {
//       issue.resolved = true;
//       saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
//     }
//   },
  
//   // ============ INITIALIZATION ============
//   initializeStorage: () => {
//     const keys = [
//       STORAGE_KEYS.FACULTY, STORAGE_KEYS.SUBJECTS, STORAGE_KEYS.SUBJECT_PREFERENCES,
//       STORAGE_KEYS.ROOMS, STORAGE_KEYS.TIMETABLE_CONFIG, STORAGE_KEYS.SEMESTER_DETAILS,
//       STORAGE_KEYS.FLAGGED_ISSUES, STORAGE_KEYS.STUDENT_PROGRESS, STORAGE_KEYS.DEAN_APPROVALS,
//       STORAGE_KEYS.LEAVE_REQUESTS, STORAGE_KEYS.CALENDAR_EVENTS, STORAGE_KEYS.COURSE_DETAILS,
//       STORAGE_KEYS.TIMETABLE, STORAGE_KEYS.SYLLABUS_PROGRESS, STORAGE_KEYS.FACULTY_SUBMISSIONS,
//       STORAGE_KEYS.PREFERENCE_SETTINGS, STORAGE_KEYS.FACULTY_PREFERENCE_FORM
//     ];
    
//     const defaultValues = {
//       [STORAGE_KEYS.FACULTY]: DEFAULT_FACULTY,
//       [STORAGE_KEYS.SUBJECTS]: DEFAULT_SUBJECTS,
//       [STORAGE_KEYS.SUBJECT_PREFERENCES]: DEFAULT_SUBJECT_PREFERENCES,
//       [STORAGE_KEYS.ROOMS]: DEFAULT_ROOMS,
//       [STORAGE_KEYS.TIMETABLE_CONFIG]: DEFAULT_TIMETABLE_CONFIG,
//       [STORAGE_KEYS.SEMESTER_DETAILS]: DEFAULT_SEMESTER_DETAILS,
//       [STORAGE_KEYS.FLAGGED_ISSUES]: [],
//       [STORAGE_KEYS.STUDENT_PROGRESS]: {},
//       [STORAGE_KEYS.DEAN_APPROVALS]: {},
//       [STORAGE_KEYS.LEAVE_REQUESTS]: [],
//       [STORAGE_KEYS.CALENDAR_EVENTS]: DEFAULT_CALENDAR_EVENTS,
//       [STORAGE_KEYS.COURSE_DETAILS]: [],
//       [STORAGE_KEYS.TIMETABLE]: [],
//       [STORAGE_KEYS.SYLLABUS_PROGRESS]: {},
//       [STORAGE_KEYS.FACULTY_SUBMISSIONS]: [],
//       [STORAGE_KEYS.PREFERENCE_SETTINGS]: {
//         requireOneCoreOneMajorOneMinor: true,
//         requireDifferentSemesters: false,
//         maxPreferencesPerFaculty: 3,
//         minPreferencesRequired: 3,
//         allowSameSemester: true,
//         allowSameType: false,
//         requireDifferentSubjects: true
//       },
//       [STORAGE_KEYS.FACULTY_PREFERENCE_FORM]: {}
//     };
    
//     keys.forEach(key => {
//       if (!localStorage.getItem(key) && defaultValues[key] !== undefined) {
//         saveToStorage(key, defaultValues[key]);
//       }
//     });
    
//     // Ensure faculty is properly loaded
//     const facultyData = loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
//     if (facultyData && facultyData.length > 0) {
//       AppState.faculty = facultyData;
//     } else {
//       AppState.faculty = DEFAULT_FACULTY;
//       saveToStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
//     }
    
//     const currentConfig = loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG);
//     if (!currentConfig.lunchBreak) {
//       currentConfig.lunchBreak = { start: "12:30", duration: 40 };
//       saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, currentConfig);
//       AppState.timetableConfig = currentConfig;
//     }
    
//     let currentSubjects = loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
//     let needsUpdate = false;
//     const updatedSubjects = currentSubjects.map(subject => {
//       if (!subject.approvalStatus) {
//         needsUpdate = true;
//         return { ...subject, approvalStatus: "approved" };
//       }
//       return subject;
//     });
    
//     if (needsUpdate) {
//       saveToStorage(STORAGE_KEYS.SUBJECTS, updatedSubjects);
//       AppState.subjects = updatedSubjects;
//     }
//   },
// };

// // Initialize AppState
// AppState.init();
// AppState.initializeStorage();

// if (typeof window !== 'undefined') {
//   window.AppState = AppState;
// }

// src/AppState.js
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "./utils/storage";
import {
  generateAllTimetables,
  buildTimetableCourseRowsFromAllocations,
  resolveSectionsForGeneration,
} from "./utils/timetableGenerator";
import { buildTimetableGenerationReport } from "./utils/timetableReport";
import { repairCourseDetailSectionsFromAllocations } from "./services/demoAutofill";
import { uiError, uiSuccess, uiWarning } from "./utils/uiNotify";

import { 
  MOCK_USERS,
  DEFAULT_FACULTY, 
  DEFAULT_SUBJECTS, 
  DEFAULT_SUBJECT_PREFERENCES, 
  DEFAULT_ROOMS, 
  DEFAULT_TIMETABLE_CONFIG, 
  DEFAULT_SEMESTER_DETAILS,
  DEFAULT_CALENDAR_EVENTS,
  DEFAULT_FORM_STATUS,
  COURSES,
  SEMESTERS,
  SECTIONS,
  SOCSE_FACULTY_SEED_VERSION,
} from "./data/mockData";
import { buildSocseSubjectPreferences } from "./data/socseFacultySeed";
import * as allocationRepo from "./services/allocationRepository";
import * as allocationEngine from "./services/allocationEngine";
import { notifyDean, notifyFaculty } from "./services/allocationNotifications";
import * as sectionAlloc from "./services/sectionAllocation";
import * as semesterRegistry from "./services/semesterRegistry";
import { runDemoFacultyAutofill } from "./services/demoAutofill";
import { syncBlockedWindowLabels } from "./utils/timetableBlockedSlots";

const SOCSE_SEED_STORAGE_KEY = "acadplan_faculty_seed_version";

// Helper function to calculate syllabus progress
const calculateSyllabusProgress = (completedModules, totalModules) => {
  return totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
};

// Helper function to generate time slots with lunch break and breaks after every 2 classes
const generateTimeSlotsUtil = (config) => {
  const slots = [];
  const start = new Date(`1970-01-01T${config.startTime}:00`);
  const end = new Date(`1970-01-01T${config.endTime}:00`);
  
  let current = new Date(start);
  let periodNumber = 1;
  let classesBeforeBreak = 0;
  let lunchAdded = false;
  
  const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
  const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);
  
  while (current < end) {
    const timeStr = current.toTimeString().substring(0, 5);
    const endTime = new Date(current.getTime() + config.classDuration * 60000);
    const endTimeStr = endTime.toTimeString().substring(0, 5);
    
    // Check for lunch break
    if (!lunchAdded && current >= lunchStart && current < lunchEnd) {
      slots.push({
        time: timeStr,
        endTime: lunchEnd.toTimeString().substring(0, 5),
        period: "LUNCH",
        isLunch: true,
        isBreak: false,
        label: "LUNCH BREAK"
      });
      current = new Date(lunchEnd);
      lunchAdded = true;
      classesBeforeBreak = 0;
      continue;
    }
    
    // Add class
    if (endTime <= end) {
      slots.push({
        time: timeStr,
        endTime: endTimeStr,
        period: `P${periodNumber}`,
        isLunch: false,
        isBreak: false,
        label: `${timeStr} - ${endTimeStr}`
      });
      periodNumber++;
      classesBeforeBreak++;
      current = new Date(endTime);
      
      // Add break after every 2 classes
      if (classesBeforeBreak === 2 && config.breakDuration > 0) {
        const breakStart = new Date(current);
        const breakEnd = new Date(current.getTime() + config.breakDuration * 60000);
        
        let shouldAddBreak = false;
        if (!lunchAdded && breakEnd <= lunchStart) {
          shouldAddBreak = true;
        } else if (lunchAdded && breakEnd <= end) {
          shouldAddBreak = true;
        }
        
        if (shouldAddBreak) {
          slots.push({
            time: breakStart.toTimeString().substring(0, 5),
            endTime: breakEnd.toTimeString().substring(0, 5),
            period: "BREAK",
            isLunch: false,
            isBreak: true,
            label: "SHORT BREAK"
          });
          current = breakEnd;
          classesBeforeBreak = 0;
        } else {
          classesBeforeBreak = 0;
        }
      }
    } else {
      break;
    }
  }
  
  return slots;
};

const validateTimetableIntegrity = (timetable = []) => {
  const sectionSlot = new Set();
  const facultySlot = new Set();
  const roomSlot = new Set();

  for (const row of timetable) {
    const sectionKey = `${row.course}_${row.semester}_${row.section}_${row.day}_${row.time}`;
    if (sectionSlot.has(sectionKey)) {
      return { ok: false, reason: `Section overlap at ${sectionKey}` };
    }
    sectionSlot.add(sectionKey);

    const facultyKey = `${row.facultyId}_${row.day}_${row.time}`;
    if (facultySlot.has(facultyKey)) {
      return { ok: false, reason: `Faculty overlap at ${facultyKey}` };
    }
    facultySlot.add(facultyKey);

    const roomKey = `${row.room}_${row.day}_${row.time}`;
    if (roomSlot.has(roomKey)) {
      return { ok: false, reason: `Room overlap at ${roomKey}` };
    }
    roomSlot.add(roomKey);
  }

  return { ok: true };
};

const syncFacultyAndDerivedData = (faculty, timetable, subjectPreferences) => {
  const defaultById = new Map(DEFAULT_FACULTY.map((f) => [f.id, f]));
  const syncedFaculty = faculty.map((f) => {
    const seed = defaultById.get(f.id);
    if (!seed) return f;
    return {
      ...f,
      name: seed.name,
      avatar: seed.avatar,
      designation: seed.designation,
      specialization: seed.specialization,
      email: seed.email,
      dept: seed.dept,
      course: seed.course,
    };
  });

  const facultyById = new Map(syncedFaculty.map((f) => [f.id, f]));
  const syncedTimetable = timetable.map((slot) => {
    const facultyRow = facultyById.get(slot.facultyId);
    if (!facultyRow) return slot;
    return {
      ...slot,
      facultyName: facultyRow.name,
      facultyAvatar: facultyRow.avatar || slot.facultyAvatar,
    };
  });

  const syncedPreferences = subjectPreferences.map((pref) => {
    const facultyRow = facultyById.get(pref.facultyId);
    if (!facultyRow) return pref;
    return {
      ...pref,
      facultyName: facultyRow.name,
      avatar: facultyRow.avatar,
    };
  });

  return { syncedFaculty, syncedTimetable, syncedPreferences };
};

const syncLoggedInUserProfile = (facultyById) => {
  const savedUserRaw = localStorage.getItem("acadplan_user");
  if (!savedUserRaw) return;
  try {
    const savedUser = JSON.parse(savedUserRaw);
    let updated = { ...savedUser };

    if (savedUser.role === "faculty" || savedUser.role === "visiting_faculty") {
      const faculty = facultyById.get(savedUser.id);
      if (faculty) {
        updated = { ...updated, name: faculty.name, avatar: faculty.avatar, designation: faculty.designation, email: faculty.email };
      }
    } else if (savedUser.role === "admin") {
      const dean = MOCK_USERS.find((u) => u.role === "admin" && u.id === savedUser.id);
      if (dean) updated = { ...updated, name: dean.name, avatar: dean.avatar };
    }

    localStorage.setItem("acadplan_user", JSON.stringify(updated));
  } catch {
    // Ignore malformed saved user payloads.
  }
};


const ALLOCATION_MIGRATION_KEY = "acadplan_allocation_workflow_v2";
const SUBJECT_PENDING_MIGRATION_KEY = "acadplan_subjects_require_dean_v1";
const SEMESTER_WORKFLOW_MIGRATION_KEY = "acadplan_semester_workflow_v1";

export const AppState = {
  // Data stores
  faculty: [],
  subjects: [],
  subjectPreferences: [],
  allocationCycles: [],
  subjectAllocations: [],
  courseDetails: [],
  timetable: [],
  timetableGenerationMeta: null,
  syllabusProgress: {},
  rooms: [],
  timetableConfig: {},
  semesterDetails: {},
  flaggedIssues: [],
  studentProgress: {},
  deanApprovals: {},
  
  // Initialize all data
  init: () => {
    // One-time migrate from legacy dummy faculty IDs to SoCSE roster (also refreshes semester defaults + prefs).
    const needSocseFacultyReseed =
      typeof localStorage !== "undefined" &&
      localStorage.getItem(SOCSE_SEED_STORAGE_KEY) !== SOCSE_FACULTY_SEED_VERSION;

    AppState.faculty = needSocseFacultyReseed
      ? DEFAULT_FACULTY
      : loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
    AppState.subjects = loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
    AppState.subjectPreferences = needSocseFacultyReseed
      ? DEFAULT_SUBJECT_PREFERENCES
      : loadFromStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, DEFAULT_SUBJECT_PREFERENCES);
    AppState.courseDetails = loadFromStorage(STORAGE_KEYS.COURSE_DETAILS, []);
    AppState.timetable = needSocseFacultyReseed
      ? []
      : loadFromStorage(STORAGE_KEYS.TIMETABLE, []);
    AppState.timetableGenerationMeta = loadFromStorage(
      STORAGE_KEYS.TIMETABLE_GENERATION_META,
      null
    );
    AppState.syllabusProgress = loadFromStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, {});
    AppState.rooms = loadFromStorage(STORAGE_KEYS.ROOMS, DEFAULT_ROOMS);
    AppState.timetableConfig = syncBlockedWindowLabels(
      loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG),
      AppState.subjects,
      { course: "BTech", semester: 4 }
    );
    AppState.semesterDetails = needSocseFacultyReseed
      ? DEFAULT_SEMESTER_DETAILS
      : loadFromStorage(STORAGE_KEYS.SEMESTER_DETAILS, DEFAULT_SEMESTER_DETAILS);
    AppState.flaggedIssues = loadFromStorage(STORAGE_KEYS.FLAGGED_ISSUES, []);
    AppState.studentProgress = loadFromStorage(STORAGE_KEYS.STUDENT_PROGRESS, {});
    AppState.deanApprovals = loadFromStorage(STORAGE_KEYS.DEAN_APPROVALS, {});
    
    // Ensure faculty data is valid
    if (!AppState.faculty || AppState.faculty.length === 0) {
      AppState.faculty = DEFAULT_FACULTY;
      saveToStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
    }

    if (needSocseFacultyReseed && typeof localStorage !== "undefined") {
      localStorage.setItem(SOCSE_SEED_STORAGE_KEY, SOCSE_FACULTY_SEED_VERSION);
      saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
      saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
      saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
      saveToStorage(STORAGE_KEYS.TIMETABLE, AppState.timetable);
    }

    // Migration: keep saved data aligned with latest seed names/avatars.
    const { syncedFaculty, syncedTimetable, syncedPreferences } = syncFacultyAndDerivedData(
      AppState.faculty,
      AppState.timetable,
      AppState.subjectPreferences
    );
    AppState.faculty = syncedFaculty;
    AppState.timetable = syncedTimetable;
    AppState.subjectPreferences = syncedPreferences;
    saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
    saveToStorage(STORAGE_KEYS.TIMETABLE, AppState.timetable);
    saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
    syncLoggedInUserProfile(new Map(AppState.faculty.map((f) => [f.id, f])));

    // Prevent stale/legacy invalid timetables from being displayed.
    const timetableIntegrity = validateTimetableIntegrity(AppState.timetable);
    if (!timetableIntegrity.ok) {
      console.warn(`Clearing invalid stored timetable: ${timetableIntegrity.reason}`);
      AppState.timetable = [];
      saveToStorage(STORAGE_KEYS.TIMETABLE, []);
    }

    AppState.allocationCycles = allocationRepo.loadCycles([]);
    AppState.subjectAllocations = allocationRepo.loadSubjectAllocations([]);
    AppState.migrateAllocationWorkflow();
    AppState.migrateSubjectAndSemesterWorkflow();
  },

  migrateSubjectAndSemesterWorkflow() {
    if (typeof localStorage === "undefined") return;

    if (localStorage.getItem(SUBJECT_PENDING_MIGRATION_KEY) !== "done") {
      AppState.subjects = DEFAULT_SUBJECTS.map((s) => ({ ...s }));
      saveToStorage(STORAGE_KEYS.SUBJECTS, AppState.subjects);
      localStorage.setItem(SUBJECT_PENDING_MIGRATION_KEY, "done");
    }

    if (localStorage.getItem(SEMESTER_WORKFLOW_MIGRATION_KEY) !== "done") {
      let changed = false;
      for (const course of Object.keys(AppState.semesterDetails || {})) {
        for (const semester of Object.keys(AppState.semesterDetails[course] || {})) {
          const cfg = AppState.semesterDetails[course][semester];
          if (!cfg) continue;
          if (!cfg.subjectListStatus) {
            cfg.subjectListStatus = "draft";
            changed = true;
          }
          if (!cfg.sectionMappingStatus) {
            cfg.sectionMappingStatus = cfg.sectionSubjects ? "pending_dean" : "locked";
            changed = true;
          }
          if (cfg.sectionMappingStatus === "approved" && !cfg.sectionMappingApprovedAt) {
            cfg.sectionMappingStatus = cfg.sectionSubjects ? "pending_dean" : "locked";
            changed = true;
          }
          if (cfg.subjectListStatus === "approved" && !cfg.subjectListApprovedAt) {
            cfg.subjectListStatus = "pending_dean";
            changed = true;
          }
        }
      }
      if (changed) {
        saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
      }
      localStorage.setItem(SEMESTER_WORKFLOW_MIGRATION_KEY, "done");
    }
  },

  getAllocationContext(course = "BTech") {
    return {
      cycles: AppState.allocationCycles,
      allocations: AppState.subjectAllocations,
      subjectPreferences: AppState.subjectPreferences,
      subjects: AppState.subjects,
      faculty: AppState.faculty,
      semesterDetails: AppState.semesterDetails,
      course,
    };
  },

  getSectionNamesForSemester(course, semester) {
    return sectionAlloc.getSectionNames(AppState.semesterDetails, course, semester);
  },

  getSemestersForCourse(course = "BTech") {
    return semesterRegistry.getSemestersForCourse(AppState.semesterDetails, course, SEMESTERS);
  },

  getCycleAcademicSemester(cycle, course = "BTech") {
    if (cycle?.academicSemester != null) return Number(cycle.academicSemester);
    const numeric = Number(cycle?.semester);
    if (!Number.isNaN(numeric) && numeric > 0 && numeric <= 12) return numeric;
    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    if (formStatus.activeAcademicSemester != null) return Number(formStatus.activeAcademicSemester);
    return semesterRegistry.getDefaultSemesterForCourse(AppState.semesterDetails, course, SEMESTERS);
  },

  addSemesterForCourse(course, semesterNum) {
    const sem = parseInt(semesterNum, 10);
    if (Number.isNaN(sem) || sem < 1 || sem > 12) {
      return { ok: false, error: "Enter a valid semester number (1–12)" };
    }
    const existing = AppState.semesterDetails?.[course]?.[sem];
    if (existing) {
      return { ok: false, error: `Semester ${sem} already exists for ${course}` };
    }
    const inheritFrom = AppState.semesterDetails?.[course]?.[sem - 1] ||
      AppState.semesterDetails?.[course]?.[AppState.getSemestersForCourse(course).slice(-1)[0]];
    AppState.updateSemesterDetails(course, sem, semesterRegistry.createEmptySemesterConfig(sem, inheritFrom));
    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    formStatus.activeAcademicSemester = sem;
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);
    window.dispatchEvent(new Event("storage"));
    return { ok: true, semester: sem };
  },

  getSubjectCapacitySummary(subjectId, schoolId = "SoCSE", semester = "2025", course = "BTech") {
    return sectionAlloc.getSubjectCapacitySummary(
      AppState.subjectAllocations,
      AppState.semesterDetails,
      course,
      semester,
      subjectId,
      schoolId
    );
  },

  getAvailableSubjectIdsForPreferences(faculty, cycle = null) {
    const active = cycle || AppState.getActiveCycle();
    const course = faculty?.course || "BTech";
    const semester = active?.semester || "2025";
    const schoolId = faculty?.school || "SoCSE";

    let pool = [];
    if (active?.subjectPool?.length) {
      pool = [...active.subjectPool];
    } else {
      pool = sectionAlloc.getUnionSubjectIdsForSemester(AppState.semesterDetails, course, semester);
    }

    if (pool.length === 0) {
      pool = AppState.subjects
        .filter((s) => s.approvalStatus === "approved" && s.course === course)
        .map((s) => s.id);
    }

    return sectionAlloc.getSubjectsWithRemainingCapacity(
      pool,
      AppState.subjectAllocations,
      AppState.semesterDetails,
      course,
      semester,
      schoolId
    );
  },

  persistAllocationData() {
    allocationRepo.saveCycles(AppState.allocationCycles);
    allocationRepo.saveSubjectAllocations(AppState.subjectAllocations);
    saveToStorage(STORAGE_KEYS.SUBJECT_PREFERENCES, AppState.subjectPreferences);
    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);
    allocationRepo.notifyChange();
  },

  normalizePreferenceRecord(pref, facultyRow) {
    return {
      id: pref.id,
      facultyId: pref.facultyId,
      facultyName: pref.facultyName || facultyRow?.name || "",
      avatar: pref.avatar || facultyRow?.avatar || "",
      status: pref.status || "pending",
      submitted: pref.submitted ?? false,
      feedback: pref.feedback || "",
      preferences: Array.isArray(pref.preferences) ? pref.preferences : [],
      lockedAllocations: pref.lockedAllocations || [],
      provisionalSubjectIds: pref.provisionalSubjectIds || [],
      provisionalAllocations: pref.provisionalAllocations || [],
      cycleId: pref.cycleId ?? null,
      cycleNumber: pref.cycleNumber ?? 1,
      refloatEligible: pref.refloatEligible ?? false,
      schoolId: pref.schoolId || facultyRow?.school || "SoCSE",
      submittedAt: pref.submittedAt,
      approvedAt: pref.approvedAt,
      approvedBy: pref.approvedBy,
      rejectedAt: pref.rejectedAt,
      allocatedSubjects: pref.allocatedSubjects,
    };
  },

  migrateAllocationWorkflow() {
    if (typeof localStorage === "undefined") return;

    const migrateSectionsOnAllocations = () => {
      const sections = sectionAlloc.getSectionNames(AppState.semesterDetails, "BTech", "2025");
      AppState.subjectAllocations = AppState.subjectAllocations.map((a) => {
        if (a.section) return a;
        const idx = AppState.subjectAllocations.filter(
          (x) => x.subjectId === a.subjectId && x.status === a.status
        ).indexOf(a);
        return { ...a, section: sections[idx % sections.length] || "A" };
      });
    };

    if (localStorage.getItem(ALLOCATION_MIGRATION_KEY) === "done") {
      AppState.subjectPreferences = AppState.subjectPreferences.map((pref) => {
        const facultyRow = AppState.faculty.find((f) => f.id === pref.facultyId);
        return AppState.normalizePreferenceRecord(pref, facultyRow);
      });
      migrateSectionsOnAllocations();
      return;
    }

    const facultyById = new Map(AppState.faculty.map((f) => [f.id, f]));
    const perFaculty = new Map();

    for (const pref of AppState.subjectPreferences) {
      if (pref.facultyId != null && Array.isArray(pref.preferences)) {
        perFaculty.set(pref.facultyId, pref);
      }
    }

    if (perFaculty.size === 0) {
      const rebuilt = buildSocseSubjectPreferences(AppState.faculty).map((p) =>
        AppState.normalizePreferenceRecord(p, facultyById.get(p.facultyId))
      );
      AppState.subjectPreferences = rebuilt;
    } else {
      AppState.subjectPreferences = [...perFaculty.values()].map((pref) =>
        AppState.normalizePreferenceRecord(pref, facultyById.get(pref.facultyId))
      );
    }

    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    const approvedSubjectIds = AppState.subjects
      .filter((s) => s.approvalStatus === "approved")
      .map((s) => s.id);

    if (AppState.allocationCycles.length === 0 && approvedSubjectIds.length > 0) {
      const cycleId = allocationRepo.generateId("cycle");
      AppState.allocationCycles = [
        {
          id: cycleId,
          schoolId: "SoCSE",
          semester: formStatus.semester || "2025",
          cycleNumber: 1,
          parentCycleId: null,
          status: formStatus.isFloated ? "active" : "closed",
          subjectPool: approvedSubjectIds,
          deadline: formStatus.deadline,
          allocationVersion: 1,
          createdAt: new Date().toISOString(),
          createdBy: "migration",
        },
      ];
      formStatus.activeCycleId = cycleId;
      formStatus.allocationVersion = 1;
    }

    for (const pref of AppState.subjectPreferences) {
      const activeCycle = AppState.allocationCycles[AppState.allocationCycles.length - 1];
      if (activeCycle && !pref.cycleId) {
        pref.cycleId = activeCycle.id;
        pref.cycleNumber = activeCycle.cycleNumber;
      }
      if (pref.status === "approved" && (pref.preferences || []).length > 0) {
        const cycleId = pref.cycleId || activeCycle?.id;
        for (const choice of pref.preferences) {
          if (!pref.lockedAllocations.some((l) => l.subjectId === choice.subjectId)) {
            pref.lockedAllocations.push({ subjectId: choice.subjectId, cycleId, lockedAt: pref.approvedAt || new Date().toISOString() });
          }
          const subject = AppState.subjects.find((s) => s.id === choice.subjectId);
          const exists = AppState.subjectAllocations.some(
            (a) => a.subjectId === choice.subjectId && a.status === "locked" && a.facultyId === pref.facultyId
          );
          if (!exists && subject) {
            const sections = sectionAlloc.getSectionNames(AppState.semesterDetails, "BTech", formStatus.semester || "2025");
            AppState.subjectAllocations.push({
              id: allocationRepo.generateId("alloc"),
              subjectId: choice.subjectId,
              facultyId: pref.facultyId,
              section: sections[0] || "A",
              cycleId,
              schoolId: pref.schoolId || "SoCSE",
              semester: formStatus.semester || "2025",
              hours: subject.totalWeeklyClasses || 0,
              status: "locked",
              allocatedBy: { role: "dean", id: "migration" },
              allocatedAt: pref.approvedAt || new Date().toISOString(),
            });
          }
        }
      }
    }

    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);
    AppState.persistAllocationData();
    localStorage.setItem(ALLOCATION_MIGRATION_KEY, "done");
  },

  getActiveCycle() {
    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    if (formStatus.activeCycleId) {
      return AppState.allocationCycles.find((c) => c.id === formStatus.activeCycleId) || null;
    }
    return AppState.allocationCycles.find((c) => c.status === "active" || c.status === "refloat") || null;
  },

  startAllocationCycle({
    schoolId = "SoCSE",
    semester = "2025",
    academicSemester = null,
    subjectIds,
    deadline,
    createdBy = "director",
    course = "BTech",
  }) {
    const acadSem =
      academicSemester != null
        ? Number(academicSemester)
        : semesterRegistry.getDefaultSemesterForCourse(AppState.semesterDetails, course, SEMESTERS);
    const cycleId = allocationRepo.generateId("cycle");
    const cycle = {
      id: cycleId,
      schoolId,
      semester,
      academicSemester: acadSem,
      course,
      cycleNumber: 1,
      parentCycleId: null,
      status: "active",
      subjectPool: subjectIds,
      deadline,
      allocationVersion: 1,
      createdAt: new Date().toISOString(),
      createdBy,
    };
    AppState.allocationCycles = [cycle];
    AppState.subjectAllocations = [];

    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    formStatus.activeCycleId = cycleId;
    formStatus.allocationVersion = 1;
    formStatus.isFloated = true;
    formStatus.deadline = deadline;
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);

    AppState.subjectPreferences = AppState.subjectPreferences.map((pref) => {
      const facultyRow = AppState.faculty.find((f) => f.id === pref.facultyId);
      return {
        ...AppState.normalizePreferenceRecord(pref, facultyRow),
        cycleId,
        cycleNumber: 1,
        status: "pending",
        submitted: false,
        preferences: [],
        lockedAllocations: pref.lockedAllocations || [],
        provisionalSubjectIds: [],
        refloatEligible: false,
        feedback: "",
      };
    });

    AppState.persistAllocationData();
    return cycle;
  },

  refreshAllocationConflicts(cycleId) {
    const conflicts = allocationEngine.detectOverlappingPreferences(cycleId, AppState.getAllocationContext());
    allocationRepo.saveAllocationConflicts(conflicts);
    if (conflicts.length > 0) {
      notifyDean({
        type: "preference_conflict_detected",
        cycleId,
        message: `${conflicts.length} subject(s) have overlapping faculty preferences.`,
        severity: "medium",
      });
    }
    return conflicts;
  },
  
  // ============ FACULTY FUNCTIONS ============
  getFacultyById: (id) => {
    return AppState.faculty.find(f => f.id === id);
  },
  
  getFacultyByEmail: (email) => {
    return AppState.faculty.find(f => f.email === email);
  },
  
  getCourseDetailsByFacultyId: (facultyId) => {
    return AppState.courseDetails.filter(c => c.facultyId === facultyId);
  },
  
  updateFacultyRemainingHours: (facultyId, assignedHours) => {
    const faculty = AppState.faculty.find(f => f.id === facultyId);
    if (faculty) {
      faculty.assignedHours += assignedHours;
      faculty.remainingHours = faculty.maxHours - faculty.assignedHours;
      saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
    }
  },
  
  // ============ PREFERENCE & ALLOCATION FUNCTIONS ============
  getPreferenceByFacultyId: (facultyId) => {
    return AppState.subjectPreferences.find((p) => p.facultyId === facultyId);
  },

  getLockedSubjectIdsForFaculty: (facultyId) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    if (!pref) return [];
    return (pref.lockedAllocations || []).map((l) => l.subjectId);
  },

  getLockedAllocationEntriesForFaculty: (facultyId) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    if (!pref) return [];
    return pref.lockedAllocations || [];
  },

  getPreferenceWorkflowState: (facultyId) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const cycle = pref?.cycleId
      ? AppState.allocationCycles.find((c) => c.id === pref.cycleId)
      : AppState.getActiveCycle();
    const lockedIds = AppState.getLockedSubjectIdsForFaculty(facultyId);
    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    return { pref, cycle, lockedSubjectIds: lockedIds, formStatus };
  },

  submitSubjectPreferences: (facultyId, preferences, cycleId = null) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const cycle = cycleId
      ? AppState.allocationCycles.find((c) => c.id === cycleId)
      : AppState.getActiveCycle();
    if (!pref || !cycle) return { ok: false, error: "No active allocation cycle" };

    const faculty = AppState.getFacultyById(facultyId);
    const course = faculty?.course || cycle.course || "BTech";
    const allocSem = AppState.getCycleAcademicSemester(cycle, course);
    const pool = new Set(cycle.subjectPool || []);
    const invalid = [];
    for (const p of preferences) {
      if (!pool.has(p.subjectId)) {
        invalid.push(p);
        continue;
      }
      if (
        sectionAlloc.isSubjectFullyAllocated(
          AppState.subjectAllocations,
          AppState.semesterDetails,
          course,
          allocSem,
          p.subjectId,
          cycle.schoolId
        )
      ) {
        invalid.push(p);
      }
    }
    if (invalid.length > 0) {
      return { ok: false, error: "Preferences include fully allocated or unavailable subjects" };
    }

    const settings = loadFromStorage(STORAGE_KEYS.PREFERENCE_SETTINGS, {});
    const minRequired =
      cycle.minPreferencesRequired ??
      (pool.size === 1 ? 1 : settings.minPreferencesRequired || 3);

    if (preferences.length < minRequired) {
      return { ok: false, error: `Select at least ${minRequired} preference(s)` };
    }

    pref.submitted = true;
    pref.preferences = preferences;
    pref.status = "pending";
    pref.feedback = "";
    pref.provisionalSubjectIds = [];
    pref.cycleId = cycle.id;
    pref.cycleNumber = cycle.cycleNumber;
    pref.refloatEligible = false;
    pref.submittedAt = new Date().toISOString();

    AppState.refreshAllocationConflicts(cycle.id);
    AppState.persistAllocationData();
    return { ok: true };
  },

  proposeSubjectsForFaculty: (facultyId, subjectIds, meta = {}) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const cycle = AppState.getActiveCycle();
    if (!pref || !cycle) return { ok: false, error: "Missing preference or cycle" };

    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    if (meta.expectedVersion != null && formStatus.allocationVersion !== meta.expectedVersion) {
      return { ok: false, error: "Allocation was updated by another user. Please refresh." };
    }

    const ctx = AppState.getAllocationContext(cycle.course || "BTech");
    const validation = allocationEngine.validateSubjectAssignments(facultyId, subjectIds, ctx, cycle);
    if (!validation.ok) {
      return { ok: false, error: validation.errors.join("; ") };
    }

    AppState.subjectAllocations = AppState.subjectAllocations.filter(
      (a) => !(a.facultyId === facultyId && a.status === "provisional")
    );

    const provisional = [];
    for (const { subjectId, section, subject } of validation.assignments) {
      AppState.subjectAllocations.push({
        id: allocationRepo.generateId("alloc"),
        subjectId,
        facultyId,
        section,
        cycleId: cycle.id,
        schoolId: cycle.schoolId,
        semester: cycle.semester,
        hours: subject?.totalWeeklyClasses || 0,
        status: "provisional",
        allocatedBy: { role: meta.role || "coordinator", id: meta.userId || "coordinator" },
        allocatedAt: new Date().toISOString(),
      });
      provisional.push({ subjectId, section });
    }

    pref.provisionalAllocations = provisional;
    pref.provisionalSubjectIds = subjectIds;
    pref.status = "pending_dean";
    formStatus.allocationVersion = (formStatus.allocationVersion || 0) + 1;
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);
    AppState.persistAllocationData();
    return { ok: true, version: formStatus.allocationVersion };
  },

  lockSingleSectionAssignment: (facultyId, subjectId, section, meta = {}) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const cycle = AppState.getActiveCycle() || AppState.allocationCycles.find((c) => c.id === pref?.cycleId);
    if (!pref || !cycle) return { ok: false, error: "Missing preference or cycle" };

    const course = cycle.course || "BTech";
    const allocSem = AppState.getCycleAcademicSemester(cycle, course);
    const subject = AppState.subjects.find((s) => s.id === subjectId);
    if (!subject) return { ok: false, error: "Subject not found" };

    const existingForSlot = sectionAlloc.lockedInScope(AppState.subjectAllocations, {
      schoolId: cycle.schoolId,
      semester: allocSem,
      subjectId,
      section,
    });
    if (existingForSlot.some((a) => a.facultyId === facultyId)) {
      return { ok: true, alreadyLocked: true };
    }
    if (existingForSlot.length >= sectionAlloc.MAX_COINSTRUCTORS_PER_SECTION_SLOT) {
      return { ok: false, error: `${subject.name} section ${section} already has the maximum co-instructors` };
    }

    const faculty = AppState.getFacultyById(facultyId);
    const can = sectionAlloc.canFacultyTakeSubjectSection(
      faculty,
      subject,
      AppState.subjectAllocations,
      cycle.schoolId,
      allocSem,
      section
    );
    if (!can.ok) return { ok: false, error: `${subject.name}: ${can.reason}` };

    const hours = subject.totalWeeklyClasses || 0;
    AppState.subjectAllocations.push({
      id: allocationRepo.generateId("alloc"),
      subjectId,
      facultyId,
      section,
      cycleId: cycle.id,
      schoolId: cycle.schoolId,
      semester: allocSem,
      hours,
      status: "locked",
      allocatedBy: { role: meta.role || "dean", id: meta.userId || "dean" },
      allocatedAt: new Date().toISOString(),
    });

    const lockKey = (l) => l.subjectId === subjectId && l.section === section;
    if (!pref.lockedAllocations.some(lockKey)) {
      pref.lockedAllocations.push({
        subjectId,
        section,
        cycleId: cycle.id,
        lockedAt: new Date().toISOString(),
      });
    }
    AppState.updateFacultyRemainingHours(facultyId, hours);
    return { ok: true, subjectId, section };
  },

  lockSubjectsForFaculty: (facultyId, subjectIds, meta = {}) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const cycle = AppState.getActiveCycle() || AppState.allocationCycles.find((c) => c.id === pref?.cycleId);
    if (!pref || !cycle) return { ok: false, error: "Missing preference or cycle" };

    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    const ctx = AppState.getAllocationContext(cycle.course || "BTech");
    const lockedNow = [];
    const course = cycle.course || "BTech";
    const allocSem = AppState.getCycleAcademicSemester(cycle, course);

    const provisionalEntries = pref.provisionalAllocations?.length
      ? pref.provisionalAllocations
      : (pref.provisionalSubjectIds || subjectIds).map((subjectId) => ({ subjectId, section: null }));

    const toLock = provisionalEntries.filter((e) => subjectIds.includes(e.subjectId));

    for (const entry of toLock) {
      let { subjectId, section } = entry;
      const subject = AppState.subjects.find((s) => s.id === subjectId);
      if (!subject) continue;

      if (!section) {
        section = sectionAlloc.pickNextSectionForSubject(
          AppState.subjectAllocations,
          AppState.semesterDetails,
          course,
          allocSem,
          subjectId,
          facultyId,
          cycle.schoolId
        );
      }
      if (!section) {
        return { ok: false, error: `${subject.name}: no section capacity remaining` };
      }

      const one = AppState.lockSingleSectionAssignment(facultyId, subjectId, section, meta);
      if (!one.ok) return one;
      lockedNow.push({ subjectId, section });
    }

    pref.provisionalSubjectIds = [];
    pref.provisionalAllocations = [];
    const snapshot = allocationEngine.getAllocationSnapshot(cycle.id, ctx);
    const openSubjects = snapshot.unallocated;

    if (openSubjects.length === 0) {
      pref.status = "approved";
      pref.approvedAt = new Date().toISOString();
      pref.approvedBy = meta.role || "dean";
    } else {
      pref.status = "partially_approved";
    }

    formStatus.allocationVersion = (formStatus.allocationVersion || 0) + 1;
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);
    AppState.persistAllocationData();
    return { ok: true, locked: lockedNow };
  },

  confirmPartialAllocation: (facultyId, subjectIds = null, meta = {}) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const toLock = subjectIds?.length ? subjectIds : pref?.provisionalSubjectIds || [];
    if (!toLock.length) {
      return { ok: false, error: "No subjects to confirm" };
    }
    const result = AppState.lockSubjectsForFaculty(facultyId, toLock, meta);
    if (result.ok) {
      const cycle = AppState.getActiveCycle() || AppState.allocationCycles.find((c) => c.id === pref?.cycleId);
      if (cycle) AppState.triggerRefloatIfNeeded(cycle.id);
    }
    return result;
  },

  triggerRefloatIfNeeded: (cycleId) => {
    const cycle = AppState.allocationCycles.find((c) => c.id === cycleId);
    if (!cycle) return { refloated: false };

    const closeCheck = allocationEngine.canCloseCycle(cycleId, AppState.getAllocationContext(cycle.course || "BTech"));
    if (closeCheck.canClose) {
      cycle.status = "closed";
      AppState.persistAllocationData();
      return { refloated: false, closed: true };
    }

    if (closeCheck.reason === "blocked_no_eligible_faculty") {
      cycle.status = "blocked";
      notifyDean({
        type: "allocation_blocked_no_eligible_faculty",
        cycleId,
        message: "No eligible faculty remain for unassigned subjects. Manual resolution required.",
        severity: "high",
      });
      AppState.persistAllocationData();
      return { refloated: false, blocked: true };
    }

    const settings = loadFromStorage(STORAGE_KEYS.PREFERENCE_SETTINGS, {});
    const openPool = allocationEngine.getSubjectsWithOpenCapacity(cycleId, AppState.getAllocationContext(cycle.course || "BTech"));
    const refloat = allocationEngine.buildRefloatCycle(cycle, openPool, settings);
    if (refloat.blocked) {
      cycle.status = "blocked";
      notifyDean({
        type: "allocation_blocked_no_eligible_faculty",
        cycleId,
        message: "Maximum re-float cycles reached. Manual resolution required.",
        severity: "high",
      });
      AppState.persistAllocationData();
      return { refloated: false, blocked: true, reason: refloat.reason };
    }

    cycle.status = "closed";
    const newCycle = refloat.cycle;
    AppState.allocationCycles.push(newCycle);

    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, DEFAULT_FORM_STATUS);
    formStatus.activeCycleId = newCycle.id;
    formStatus.allocationVersion = (formStatus.allocationVersion || 0) + 1;
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);

    const eligible = allocationEngine.getEligibleFacultyForRefloat(
      newCycle.subjectPool,
      cycleId,
      AppState.getAllocationContext(cycle.course || "BTech")
    );

    for (const pref of AppState.subjectPreferences) {
      if (eligible.includes(pref.facultyId)) {
        pref.cycleId = newCycle.id;
        pref.cycleNumber = newCycle.cycleNumber;
        pref.status = "refloat_open";
        pref.submitted = false;
        pref.refloatEligible = true;
        pref.provisionalSubjectIds = [];
        pref.preferences = (pref.preferences || []).filter((p) =>
          newCycle.subjectPool.includes(p.subjectId)
        );
        notifyFaculty(pref.facultyId, {
          type: "refloat_cycle_opened",
          cycleId: newCycle.id,
          message: `Preference re-float opened for ${newCycle.subjectPool.length} remaining subject(s).`,
        });
      }
    }

    notifyDean({
      type: "refloat_cycle_opened",
      cycleId: newCycle.id,
      message: `Re-float cycle #${newCycle.cycleNumber} started for ${newCycle.subjectPool.length} subject(s).`,
    });

    AppState.refreshAllocationConflicts(newCycle.id);
    AppState.persistAllocationData();
    return { refloated: true, cycle: newCycle, eligibleFaculty: eligible };
  },

  updatePreferenceStatus: (facultyId, status, feedback = "", allocatedSubjects = []) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    if (!pref) return;

    const cycle = AppState.getActiveCycle() || AppState.allocationCycles.find((c) => c.id === pref.cycleId);
    const course = AppState.getFacultyById(facultyId)?.course || cycle?.course || "BTech";

    if (status === "rejected") {
      pref.status = status;
      pref.feedback = feedback || "Preference rejected by Dean.";
      pref.rejectedAt = new Date().toISOString();
      const rejectedSubs = (pref.preferences || []).map((p) => p.subjectId);
      for (const subjectId of rejectedSubs) {
        const summary = AppState.getSubjectCapacitySummary(subjectId, cycle?.schoolId, cycle?.semester, course);
        if (summary.fullyAllocated) {
          pref.feedback = `All sections for one or more subjects are already allocated. Please select from remaining available subjects.`;
        }
      }
      AppState.persistAllocationData();
      notifyFaculty(facultyId, { type: "preference_rejected", message: pref.feedback });
      return;
    }

    if (status === "approved" && allocatedSubjects.length > 0) {
      AppState.lockSubjectsForFaculty(facultyId, allocatedSubjects, { role: "dean" });
      if (cycle) AppState.triggerRefloatIfNeeded(cycle.id);
      return;
    }

    if (status === "approved") {
      const subjectIds = (pref.preferences || []).map((p) => p.subjectId);
      const ctx = AppState.getAllocationContext(course);
      const validation = allocationEngine.validateSubjectAssignments(facultyId, subjectIds, ctx, cycle);
      if (!validation.ok) {
        pref.status = "rejected";
        pref.feedback = validation.errors.join("; ");
        pref.rejectedAt = new Date().toISOString();
        AppState.persistAllocationData();
        notifyFaculty(facultyId, { type: "preference_rejected", message: pref.feedback });
        return;
      }
      AppState.lockSubjectsForFaculty(facultyId, subjectIds, { role: "dean" });
      if (cycle) AppState.triggerRefloatIfNeeded(cycle.id);
      return;
    }

    pref.status = status;
    pref.feedback = feedback;

    if (status === "allocated" && allocatedSubjects.length > 0) {
      AppState.lockSubjectsForFaculty(facultyId, allocatedSubjects, { role: "coordinator" });
    }

    AppState.persistAllocationData();
  },

  resetPreferenceForm: (facultyId, options = {}) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const cycle = AppState.getActiveCycle();
    if (!pref) return;

    if (options.fullReset) {
      pref.submitted = false;
      pref.status = "pending";
      pref.feedback = "";
      pref.preferences = [];
      pref.provisionalSubjectIds = [];
      pref.lockedAllocations = [];
      pref.refloatEligible = false;
      if (cycle) {
        pref.cycleId = cycle.id;
        pref.cycleNumber = cycle.cycleNumber;
      }
    } else {
      pref.submitted = false;
      pref.status = pref.refloatEligible ? "refloat_open" : "pending";
      pref.feedback = "";
      pref.preferences = [];
      pref.provisionalSubjectIds = [];
    }

    AppState.persistAllocationData();
  },

  resetAllocationSemester: () => {
    AppState.allocationCycles = [];
    AppState.subjectAllocations = [];
    allocationRepo.saveAllocationConflicts([]);
    const formStatus = { ...DEFAULT_FORM_STATUS, activeCycleId: null, allocationVersion: 0 };
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);

    AppState.subjectPreferences = buildSocseSubjectPreferences(AppState.faculty).map((p) => {
      const facultyRow = AppState.faculty.find((f) => f.id === p.facultyId);
      return AppState.normalizePreferenceRecord(
        { ...p, lockedAllocations: [], provisionalSubjectIds: [] },
        facultyRow
      );
    });

    AppState.faculty = AppState.faculty.map((f) => ({
      ...f,
      assignedHours: 0,
      remainingHours: f.maxHours,
    }));
    saveToStorage(STORAGE_KEYS.FACULTY, AppState.faculty);
    AppState.persistAllocationData();
  },

  getPendingCoordinatorAllocations: () => {
    return AppState.subjectPreferences.filter(
      (p) => p.submitted && p.status === "pending"
    );
  },
  
  // ============ SEMESTER FUNCTIONS ============
  updateSemesterDetails: (course, semester, details) => {
    if (!AppState.semesterDetails[course]) {
      AppState.semesterDetails[course] = {};
    }
    const prev = AppState.semesterDetails[course][semester] || {};
    AppState.semesterDetails[course][semester] = { ...prev, ...details };
    saveToStorage(STORAGE_KEYS.SEMESTER_DETAILS, AppState.semesterDetails);
    window.dispatchEvent(new Event("storage"));
  },

  submitSemesterSubjectListForDean: (course, semester) => {
    const prev = AppState.semesterDetails[course]?.[semester] || {};
    AppState.updateSemesterDetails(course, semester, {
      ...prev,
      subjectListStatus: "pending_dean",
      subjectListSubmittedAt: new Date().toISOString(),
      sectionMappingStatus: prev.sectionMappingStatus || "locked",
    });
    window.dispatchEvent(new Event("storage"));
  },

  approveSemesterSubjectList: (course, semester) => {
    const prev = AppState.semesterDetails[course]?.[semester] || {};
    AppState.updateSemesterDetails(course, semester, {
      ...prev,
      subjectListStatus: "approved",
      subjectListApprovedAt: new Date().toISOString(),
      sectionMappingStatus: "open",
      subjectListFeedback: "",
    });
    window.dispatchEvent(new Event("storage"));
  },

  rejectSemesterSubjectList: (course, semester, feedback) => {
    const prev = AppState.semesterDetails[course]?.[semester] || {};
    AppState.updateSemesterDetails(course, semester, {
      ...prev,
      subjectListStatus: "rejected",
      subjectListFeedback: feedback,
    });
    window.dispatchEvent(new Event("storage"));
  },

  saveSectionSubjectMapping: (course, semester, sectionSubjects, { submitForDean = false } = {}) => {
    const prev = AppState.semesterDetails[course]?.[semester] || {};
    AppState.updateSemesterDetails(course, semester, {
      ...prev,
      sectionSubjects,
      sectionMappingStatus: submitForDean ? "pending_dean" : prev.sectionMappingStatus === "approved" ? "approved" : "open",
      sectionMappingSubmittedAt: submitForDean ? new Date().toISOString() : prev.sectionMappingSubmittedAt,
    });
    window.dispatchEvent(new Event("storage"));
  },

  approveSectionMapping: (course, semester) => {
    const prev = AppState.semesterDetails[course]?.[semester] || {};
    AppState.updateSemesterDetails(course, semester, {
      ...prev,
      sectionMappingStatus: "approved",
      sectionMappingApprovedAt: new Date().toISOString(),
      sectionMappingFeedback: "",
    });
    window.dispatchEvent(new Event("storage"));
  },

  rejectSectionMapping: (course, semester, feedback) => {
    const prev = AppState.semesterDetails[course]?.[semester] || {};
    AppState.updateSemesterDetails(course, semester, {
      ...prev,
      sectionMappingStatus: "open",
      sectionMappingFeedback: feedback,
    });
    window.dispatchEvent(new Event("storage"));
  },

  getPendingSemesterSubjectLists: () => {
    const pending = [];
    for (const course of Object.keys(AppState.semesterDetails || {})) {
      for (const semester of Object.keys(AppState.semesterDetails[course] || {})) {
        const cfg = AppState.semesterDetails[course][semester];
        if (cfg?.subjectListStatus === "pending_dean") {
          pending.push({ course, semester, ...cfg });
        }
      }
    }
    return pending;
  },

  getPendingSectionMappings: () => {
    const pending = [];
    for (const course of Object.keys(AppState.semesterDetails || {})) {
      for (const semester of Object.keys(AppState.semesterDetails[course] || {})) {
        const cfg = AppState.semesterDetails[course][semester];
        if (cfg?.sectionMappingStatus === "pending_dean") {
          pending.push({ course, semester, ...cfg });
        }
      }
    }
    return pending;
  },

  runDemoFacultyAutofill: () => runDemoFacultyAutofill(AppState),

  getSemesterSubjectPool: (course, semester) => {
    const union = sectionAlloc.getUnionSubjectIdsForSemester(AppState.semesterDetails, course, semester);
    if (union.length > 0) return union;
    const cfg = AppState.semesterDetails[course]?.[semester];
    return cfg?.subjects || AppState.subjects.filter((s) => s.approvalStatus === "approved").map((s) => s.id);
  },

  refloatPreferencesForFaculty: (facultyIds, reason = "") => {
    const cycle = AppState.getActiveCycle();
    if (!cycle) return { ok: false, error: "No active cycle" };
    const openPool = AppState.getAvailableSubjectIdsForPreferences(null, cycle);
    if (openPool.length === 0) return { ok: false, error: "No subjects with remaining capacity" };

    for (const facultyId of facultyIds) {
      const pref = AppState.getPreferenceByFacultyId(facultyId);
      if (!pref) continue;
      pref.status = "refloat_open";
      pref.submitted = false;
      pref.refloatEligible = true;
      pref.feedback = reason || "Please select from remaining available subjects.";
      pref.preferences = [];
      notifyFaculty(facultyId, { type: "refloat_cycle_opened", message: pref.feedback });
    }
    cycle.subjectPool = [...new Set([...(cycle.subjectPool || []), ...openPool])];
    AppState.persistAllocationData();
    window.dispatchEvent(new Event("storage"));
    return { ok: true, pool: openPool };
  },
  
  getSubjectsForCourseAndSemester: (course, semester, section = null) => {
    // Student-facing source of truth: dean-approved course details.
    const approved = AppState.courseDetails.filter((c) => {
      if (c.course !== course || c.semester !== semester || c.deanStatus !== "approved") return false;
      if (!section) return true;
      return (c.sections || []).includes(section);
    });

    const uniqueSubjectIds = [...new Set(approved.map((c) => c.subjectId))];
    return uniqueSubjectIds
      .map((subjectId) => AppState.subjects.find((s) => s.id === subjectId))
      .filter((s) => s && s.approvalStatus === "approved");
  },

  getStudentVisibleSubjects: (course, semester, section) => {
    const schedule = AppState.getStudentSchedule(course, semester, section);
    if (!schedule || schedule.length === 0) return [];
    return AppState.getSubjectsForCourseAndSemester(course, semester, section);
  },
  
  // ============ COURSE DETAILS FUNCTIONS ============
  submitCourseDetails: (facultyId, courses) => {
    const coursesWithStatus = courses.map(course => ({
      ...course,
      deanStatus: "pending",
      coordinatorStatus: "pending",
      deanFeedback: "",
      coordinatorFeedback: "",
      submittedAt: new Date().toISOString()
    }));
    
    AppState.courseDetails = AppState.courseDetails.filter(c => c.facultyId !== facultyId);
    AppState.courseDetails.push(...coursesWithStatus);
    saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    
    courses.forEach(course => {
      const subject = AppState.subjects.find(s => s.id === course.subjectId);
      if (subject) {
        const progressKey = `${facultyId}_${course.subjectId}`;
        AppState.syllabusProgress[progressKey] = {
          facultyId,
          facultyName: AppState.getFacultyById(facultyId)?.name,
          subjectId: course.subjectId,
          subjectName: subject.name,
          subjectCode: subject.code,
          course: course.course,
          semester: course.semester,
          sections: course.sections,
          totalModules: course.modules,
          completedModules: 0,
          modules: Array(course.modules).fill(false),
          lastUpdated: new Date().toISOString(),
          completionPercentage: 0
        };
      }
    });
    saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
  },
  
  updateCourseDetailCoordinatorStatus: (courseId, status, feedback = "") => {
    const course = AppState.courseDetails.find(c => c.id === courseId);
    if (course) {
      course.coordinatorStatus = status;
      course.coordinatorFeedback = feedback;
      if (status === "reviewed") {
        course.reviewedAt = new Date().toISOString();
      }
      saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    }
  },
  
  updateCourseDetailDeanStatus: (courseId, status, feedback = "") => {
    const course = AppState.courseDetails.find(c => c.id === courseId);
    if (course) {
      course.deanStatus = status;
      course.deanFeedback = feedback;
      if (status === "approved") {
        course.approvedAt = new Date().toISOString();
        AppState.checkSyllabusDiscrepancy(course.facultyId, course.subjectId);
      }
      if (status === "rejected") {
        course.rejectedAt = new Date().toISOString();
      }
      saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);
    }
  },
  
  getPendingCoordinatorReviews: () => {
    return AppState.courseDetails.filter(c => 
      c.coordinatorStatus === "pending"
    );
  },
  
  getPendingDeanCourseApprovals: () => {
    return AppState.courseDetails.filter(c => 
      c.coordinatorStatus === "reviewed" && 
      c.deanStatus === "pending"
    );
  },
  
  getPendingDeanPreferenceApprovals: () => {
    return AppState.subjectPreferences.filter(
      (p) => p.status === "pending_dean" || p.status === "allocated"
    );
  },
  
  getPendingSubjectApprovals: () => {
    return AppState.subjects.filter(s => s.approvalStatus === "pending");
  },
  
  getApprovedSubjects: () => {
    return AppState.subjects.filter(s => s.approvalStatus === "approved");
  },
  
  getRejectedSubjects: () => {
    return AppState.subjects.filter(s => s.approvalStatus === "rejected");
  },
  
  // Alias for backward compatibility
  getPendingDeanApprovals: () => {
    return AppState.getPendingDeanCourseApprovals();
  },
  
  // ============ SYLLABUS & PROGRESS FUNCTIONS ============
  getSyllabusProgress: (facultyId, subjectId) => {
    const progressKey = `${facultyId}_${subjectId}`;
    return AppState.syllabusProgress[progressKey] || null;
  },
  
  // Calculate conflict severity based on difference percentage
  calculateConflictSeverity: (facultyProgress, avgStudentProgress, totalModules) => {
    const difference = Math.abs(facultyProgress - avgStudentProgress);
    const percentageDiff = totalModules > 0 ? (difference / totalModules) * 100 : 0;
    
    // Increased thresholds to reduce false alerts
    if (percentageDiff >= 40) {
      return { level: "critical", percentage: percentageDiff, action: "Immediate meeting with Dean required" };
    } else if (percentageDiff >= 30) {
      return { level: "high", percentage: percentageDiff, action: "Dean review and explanation required" };
    } else if (percentageDiff >= 20) {
      return { level: "medium", percentage: percentageDiff, action: "Faculty explanation recommended" };
    }
    return { level: "low", percentage: percentageDiff, action: "Monitor only - No action needed" };
  },
  
  // Check and raise syllabus conflict alert for dean
  checkAndRaiseSyllabusConflict: (facultyId, subjectId) => {
    const facultyProgress = AppState.getSyllabusProgress(facultyId, subjectId);
    if (!facultyProgress) return null;
    
    // Collect all student progress for this subject
    let totalStudentProgress = 0;
    let studentCount = 0;
    const studentDetails = [];
    
    for (const key in AppState.studentProgress) {
      if (key.includes(subjectId)) {
        const studentProgress = AppState.studentProgress[key];
        totalStudentProgress += studentProgress.completedModules;
        studentCount++;
        studentDetails.push({
          studentId: studentProgress.studentId,
          progress: studentProgress.completedModules
        });
      }
    }
    
    // Only check if there are at least 3 students (to avoid noise)
    if (studentCount < 3) return null;
    
    const avgStudentProgress = totalStudentProgress / studentCount;
    const facultyCompleted = facultyProgress.completedModules;
    const totalModules = facultyProgress.totalModules;
    
    // Calculate severity
    const severity = AppState.calculateConflictSeverity(facultyCompleted, avgStudentProgress, totalModules);
    
    // Only raise alert for medium, high, or critical severity
    if (severity.level !== "low") {
      // Check if unresolved conflict already exists
      const existingConflict = AppState.flaggedIssues.find(issue => 
        issue.type === "syllabus_conflict" && 
        issue.subjectId === subjectId && 
        issue.facultyId === facultyId &&
        !issue.resolved
      );
      
      // If conflict exists but severity changed, update it
      if (existingConflict) {
        if (existingConflict.severity !== severity.level || 
            existingConflict.facultyProgress !== facultyCompleted ||
            Math.abs(existingConflict.averageStudentProgress - avgStudentProgress) > 0.5) {
          
          // Update existing conflict
          existingConflict.severity = severity.level;
          existingConflict.severityPercentage = severity.percentage;
          existingConflict.facultyProgress = facultyCompleted;
          existingConflict.averageStudentProgress = avgStudentProgress;
          existingConflict.requiredAction = severity.action;
          existingConflict.lastUpdated = new Date().toISOString();
          
          saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
          
          // Update dean notification
          AppState.updateDeanNotification(existingConflict);
        }
        return existingConflict;
      }
      
      // Only create new conflict if difference is significant (avoid noise)
      if (severity.percentage >= 20) {
        const conflict = {
          id: Date.now() + Math.random(),
          type: "syllabus_conflict",
          subjectId,
          subjectName: facultyProgress.subjectName,
          facultyId,
          facultyName: facultyProgress.facultyName,
          facultyProgress: facultyCompleted,
          averageStudentProgress: avgStudentProgress,
          totalModules,
          severity: severity.level,
          severityPercentage: severity.percentage,
          requiredAction: severity.action,
          studentsAffected: studentCount,
          studentDetails: studentDetails,
          timestamp: new Date().toISOString(),
          lastUpdated: new Date().toISOString(),
          resolved: false,
          resolution: null,
          facultyResponse: null,
          deanAction: null
        };
        
        AppState.flaggedIssues.push(conflict);
        saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
        
        // Create dean notification
        AppState.createDeanNotification(conflict);
        
        return conflict;
      }
    }
    
    return null;
  },
  
  // Create notification for dean
  createDeanNotification: (conflict) => {
    const notifications = loadFromStorage('acadplan_dean_notifications', []);
    
    const notification = {
      id: Date.now(),
      conflictId: conflict.id,
      subjectName: conflict.subjectName,
      facultyName: conflict.facultyName,
      severity: conflict.severity,
      severityPercentage: conflict.severityPercentage,
      message: `${conflict.severity.toUpperCase()} severity conflict detected in ${conflict.subjectName}. Faculty progress: ${conflict.facultyProgress}/${conflict.totalModules} modules, Student average: ${conflict.averageStudentProgress.toFixed(1)}/${conflict.totalModules} modules. Difference: ${conflict.severityPercentage.toFixed(1)}%. ${conflict.requiredAction}`,
      timestamp: conflict.timestamp,
      read: false,
      actionTaken: false
    };
    
    notifications.push(notification);
    saveToStorage('acadplan_dean_notifications', notifications);
    window.dispatchEvent(new Event('storage'));
  },
  
  // Update dean notification
  updateDeanNotification: (conflict) => {
    const notifications = loadFromStorage('acadplan_dean_notifications', []);
    const notification = notifications.find(n => n.conflictId === conflict.id);
    if (notification) {
      notification.severity = conflict.severity;
      notification.severityPercentage = conflict.severityPercentage;
      notification.message = `${conflict.severity.toUpperCase()} severity conflict detected in ${conflict.subjectName}. Faculty progress: ${conflict.facultyProgress}/${conflict.totalModules} modules, Student average: ${conflict.averageStudentProgress.toFixed(1)}/${conflict.totalModules} modules. Difference: ${conflict.severityPercentage.toFixed(1)}%. ${conflict.requiredAction}`;
      notification.lastUpdated = conflict.lastUpdated;
      saveToStorage('acadplan_dean_notifications', notifications);
    }
  },
  
  // Faculty response to conflict
  facultyRespondToConflict: (conflictId, responseType, explanation) => {
    const issue = AppState.flaggedIssues.find(i => i.id === conflictId);
    if (issue) {
      issue.facultyResponse = {
        responseType: responseType, // 'explanation' or 'meeting_requested'
        explanation: explanation,
        respondedAt: new Date().toISOString()
      };
      saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
      
      // Update dean notification
      const notifications = loadFromStorage('acadplan_dean_notifications', []);
      const notification = notifications.find(n => n.conflictId === conflictId);
      if (notification) {
        notification.facultyResponded = true;
        notification.facultyResponseType = responseType;
        notification.facultyExplanation = explanation;
        notification.facultyRespondedAt = new Date().toISOString();
        saveToStorage('acadplan_dean_notifications', notifications);
      }
      
      window.dispatchEvent(new Event('storage'));
      return true;
    }
    return false;
  },
  
  // Dean action on conflict
  deanResolveConflict: (conflictId, action, notes) => {
    const issue = AppState.flaggedIssues.find(i => i.id === conflictId);
    if (issue) {
      issue.deanAction = {
        action: action, // 'approved', 'warning_issued', 'meeting_scheduled', 'investigation'
        notes: notes,
        actionedAt: new Date().toISOString()
      };
      issue.resolved = true;
      issue.resolution = action;
      issue.resolvedAt = new Date().toISOString();
      saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
      
      // Update notification
      const notifications = loadFromStorage('acadplan_dean_notifications', []);
      const notificationIndex = notifications.findIndex(n => n.conflictId === conflictId);
      if (notificationIndex !== -1) {
        notifications[notificationIndex].actionTaken = true;
        notifications[notificationIndex].deanAction = action;
        notifications[notificationIndex].deanNotes = notes;
        notifications[notificationIndex].resolvedAt = new Date().toISOString();
        saveToStorage('acadplan_dean_notifications', notifications);
      }
      
      window.dispatchEvent(new Event('storage'));
      return true;
    }
    return false;
  },
  
  // Get unresolved syllabus conflicts
  getUnresolvedSyllabusConflicts: () => {
    return AppState.flaggedIssues.filter(issue => 
      issue.type === "syllabus_conflict" && !issue.resolved
    );
  },
  
  // Get conflicts by severity
  getConflictsBySeverity: (severity) => {
    return AppState.flaggedIssues.filter(issue => 
      issue.type === "syllabus_conflict" && issue.severity === severity && !issue.resolved
    );
  },
  
  // Get dean notifications
  getDeanNotifications: () => {
    return loadFromStorage('acadplan_dean_notifications', []);
  },

  getSyllabusCompletionEvents: () => {
    return loadFromStorage(STORAGE_KEYS.SYLLABUS_COMPLETION_EVENTS, []);
  },

  getPendingSyllabusCompletionEvents: () => {
    return AppState.getSyllabusCompletionEvents().filter((e) => !e.actionTaken);
  },

  evaluateSyllabusCompletionForScope: (subjectId, course, semester, section) => {
    const progressRows = Object.values(AppState.syllabusProgress).filter((p) =>
      p.subjectId === subjectId &&
      p.course === course &&
      p.semester === semester &&
      (p.sections || []).includes(section)
    );
    if (progressRows.length === 0) return null;

    const facultyComplete = progressRows.every((p) => p.completedModules >= p.totalModules);
    const studentUsers = MOCK_USERS.filter((u) =>
      u.role === "student" && u.course === course && u.semester === semester && u.section === section
    );
    const studentProgressRows = studentUsers
      .map((u) => AppState.studentProgress[`${u.id}_${subjectId}`])
      .filter(Boolean);

    const allStudentsComplete =
      studentUsers.length > 0 &&
      studentProgressRows.length === studentUsers.length &&
      studentProgressRows.every((p) => p.totalModules > 0 && p.completedModules >= p.totalModules);

    const avgStudentCompletion = studentProgressRows.length > 0
      ? studentProgressRows.reduce((sum, p) => sum + (p.totalModules > 0 ? (p.completedModules / p.totalModules) * 100 : 0), 0) / studentProgressRows.length
      : 0;

    const thresholdMet = avgStudentCompletion >= 80;
    const isCompleted = facultyComplete && (allStudentsComplete || thresholdMet);
    if (!isCompleted) return null;

    const subject = AppState.subjects.find((s) => s.id === subjectId);
    return {
      eventKey: `${subjectId}_${course}_${semester}_${section}`,
      subjectId,
      subjectName: subject?.name || subjectId,
      course,
      semester,
      section,
      facultyNames: progressRows.map((p) => p.facultyName).join(", "),
      completionTimestamp: new Date().toISOString(),
      summary: `Faculty completed all modules and student confirmation is ${allStudentsComplete ? "100%" : `${avgStudentCompletion.toFixed(1)}%`}.`,
      avgStudentCompletion,
      allStudentsComplete,
      actionTaken: false,
      deanNotified: true,
    };
  },

  processSyllabusCompletionTriggers: (subjectId) => {
    const approvedScopes = AppState.courseDetails
      .filter((c) => c.deanStatus === "approved" && c.subjectId === subjectId)
      .flatMap((c) => (c.sections || []).map((sec) => ({
        subjectId: c.subjectId,
        course: c.course,
        semester: c.semester,
        section: sec,
      })));

    if (approvedScopes.length === 0) return;
    const events = AppState.getSyllabusCompletionEvents();
    let updated = false;

    approvedScopes.forEach((scope) => {
      const completion = AppState.evaluateSyllabusCompletionForScope(
        scope.subjectId,
        scope.course,
        scope.semester,
        scope.section
      );
      if (!completion) return;

      const existing = events.find((e) => e.eventKey === completion.eventKey);
      if (existing) return;

      events.push(completion);
      updated = true;

      const notifications = loadFromStorage("acadplan_dean_notifications", []);
      notifications.push({
        id: Date.now() + Math.random(),
        type: "syllabus_completed",
        eventKey: completion.eventKey,
        subjectName: completion.subjectName,
        facultyName: completion.facultyNames,
        message: `Syllabus Completed for ${completion.subjectName} (${completion.course} Sem ${completion.semester} Sec ${completion.section}).`,
        progressSummary: completion.summary,
        timestamp: completion.completionTimestamp,
        read: false,
        actionTaken: false,
      });
      saveToStorage("acadplan_dean_notifications", notifications);
    });

    if (updated) {
      saveToStorage(STORAGE_KEYS.SYLLABUS_COMPLETION_EVENTS, events);
      window.dispatchEvent(new Event("storage"));
    }
  },

  removeCompletedSubjectsAndRegenerate: (eventKeys = []) => {
    if (!eventKeys || eventKeys.length === 0) return { ok: false, message: "No subjects selected." };

    const events = AppState.getSyllabusCompletionEvents();
    const selected = events.filter((e) => eventKeys.includes(e.eventKey));
    if (selected.length === 0) return { ok: false, message: "No matching completion events found." };

    const removedSubjectIds = new Set(selected.map((e) => e.subjectId));
    const remainingCourses = AppState.courseDetails.filter(
      (c) => c.deanStatus === "approved" && !removedSubjectIds.has(c.subjectId)
    );
    const regenerated = generateAllTimetables(
      remainingCourses,
      AppState.faculty,
      AppState.rooms,
      AppState.timetableConfig,
      null,
      [],
      AppState.semesterDetails
    );
    if (!regenerated) {
      return { ok: false, message: "Regeneration failed after subject removal." };
    }

    AppState.timetable = regenerated;
    saveToStorage(STORAGE_KEYS.TIMETABLE, regenerated);

    const updatedEvents = events.map((e) =>
      eventKeys.includes(e.eventKey)
        ? { ...e, actionTaken: true, action: "removed_and_regenerated", actionTimestamp: new Date().toISOString() }
        : e
    );
    saveToStorage(STORAGE_KEYS.SYLLABUS_COMPLETION_EVENTS, updatedEvents);

    const notifications = loadFromStorage("acadplan_dean_notifications", []);
    notifications.forEach((n) => {
      if (eventKeys.includes(n.eventKey)) {
        n.actionTaken = true;
        n.read = true;
        n.deanAction = "removed_and_regenerated";
        n.resolvedAt = new Date().toISOString();
      }
    });
    saveToStorage("acadplan_dean_notifications", notifications);
    window.dispatchEvent(new Event("storage"));
    return { ok: true, message: "Timetable regenerated after removing completed subjects." };
  },
  
  // Mark dean notification as read
  markDeanNotificationAsRead: (notificationId) => {
    const notifications = loadFromStorage('acadplan_dean_notifications', []);
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      saveToStorage('acadplan_dean_notifications', notifications);
      window.dispatchEvent(new Event('storage'));
    }
  },
  
  updateSyllabusProgress: (facultyId, subjectId, moduleIndex, completed) => {
    const progressKey = `${facultyId}_${subjectId}`;
    if (AppState.syllabusProgress[progressKey]) {
      const progress = AppState.syllabusProgress[progressKey];
      progress.modules[moduleIndex] = completed;
      progress.completedModules = progress.modules.filter(m => m).length;
      progress.lastUpdated = new Date().toISOString();
      progress.completionPercentage = calculateSyllabusProgress(
        progress.completedModules, 
        progress.totalModules
      );
      
      saveToStorage(STORAGE_KEYS.SYLLABUS_PROGRESS, AppState.syllabusProgress);
      
      // Check for student-faculty discrepancy (individual)
      AppState.checkSyllabusDiscrepancy(facultyId, subjectId);
      
      // Check and raise syllabus conflict alert for dean (aggregate)
      AppState.checkAndRaiseSyllabusConflict(facultyId, subjectId);
      AppState.processSyllabusCompletionTriggers(subjectId);
    }
  },
  
  updateStudentProgress: (studentId, subjectId, moduleIndex, completed) => {
    const key = `${studentId}_${subjectId}`;
    if (!AppState.studentProgress[key]) {
      const subject = AppState.subjects.find(s => s.id === subjectId);
      AppState.studentProgress[key] = {
        studentId,
        subjectId,
        subjectName: subject?.name,
        totalModules: subject?.modules || 0,
        completedModules: 0,
        modules: Array(subject?.modules || 0).fill(false),
        lastUpdated: new Date().toISOString(),
      };
    }
    
    const progress = AppState.studentProgress[key];
    progress.modules[moduleIndex] = completed;
    progress.completedModules = progress.modules.filter(m => m).length;
    progress.lastUpdated = new Date().toISOString();
    
    saveToStorage(STORAGE_KEYS.STUDENT_PROGRESS, AppState.studentProgress);
    
    // Check for student-faculty discrepancy (individual)
    AppState.checkSyllabusDiscrepancyForStudent(studentId, subjectId);
    
    // Find faculty for this subject and check aggregate conflict
    const facultyProgress = AppState.getSyllabusProgressForSubject(subjectId);
    if (facultyProgress) {
      AppState.checkAndRaiseSyllabusConflict(facultyProgress.facultyId, subjectId);
    }
    AppState.processSyllabusCompletionTriggers(subjectId);
  },
  
  getStudentProgress: (studentId, subjectId) => {
    const key = `${studentId}_${subjectId}`;
    return AppState.studentProgress[key] || null;
  },
  
  checkSyllabusDiscrepancy: (facultyId, subjectId) => {
    const facultyProgress = AppState.getSyllabusProgress(facultyId, subjectId);
    if (!facultyProgress) return;
    
    for (const key in AppState.studentProgress) {
      if (key.includes(subjectId)) {
        const studentProgress = AppState.studentProgress[key];
        const facultyCompleted = facultyProgress.completedModules;
        const studentCompleted = studentProgress.completedModules;
        const threshold = Math.ceil(facultyProgress.totalModules * 0.1);
        
        if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
          const issue = {
            id: Date.now() + Math.random(),
            type: "student_faculty_discrepancy",
            subjectId,
            subjectName: facultyProgress.subjectName,
            facultyProgress: facultyCompleted,
            studentProgress: studentCompleted,
            facultyId,
            studentId: studentProgress.studentId,
            timestamp: new Date().toISOString(),
            resolved: false
          };
          
          const exists = AppState.flaggedIssues.some(i => 
            i.type === "student_faculty_discrepancy" && 
            i.subjectId === subjectId && 
            i.facultyId === facultyId &&
            i.studentId === studentProgress.studentId &&
            !i.resolved
          );
          
          if (!exists) {
            AppState.flaggedIssues.push(issue);
            saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
          }
        }
      }
    }
  },
  
  checkSyllabusDiscrepancyForStudent: (studentId, subjectId) => {
    const studentProgress = AppState.getStudentProgress(studentId, subjectId);
    if (!studentProgress) return;
    
    const facultyProgress = AppState.getSyllabusProgressForSubject(subjectId);
    if (facultyProgress) {
      const facultyCompleted = facultyProgress.completedModules;
      const studentCompleted = studentProgress.completedModules;
      const threshold = Math.ceil(studentProgress.totalModules * 0.1);
      
      if (Math.abs(facultyCompleted - studentCompleted) > threshold) {
        const issue = {
          id: Date.now(),
          type: "student_faculty_discrepancy",
          subjectId,
          subjectName: studentProgress.subjectName,
          facultyProgress: facultyCompleted,
          studentProgress: studentCompleted,
          facultyId: facultyProgress.facultyId,
          studentId,
          timestamp: new Date().toISOString(),
          resolved: false
        };
        
        const exists = AppState.flaggedIssues.some(i => 
          i.type === "student_faculty_discrepancy" && 
          i.subjectId === subjectId && 
          i.facultyId === facultyProgress.facultyId &&
          i.studentId === studentId &&
          !i.resolved
        );
        
        if (!exists) {
          AppState.flaggedIssues.push(issue);
          saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
        }
      }
    }
  },
  
  getSyllabusProgressForSubject: (subjectId) => {
    for (const key in AppState.syllabusProgress) {
      if (key.includes(subjectId)) {
        return AppState.syllabusProgress[key];
      }
    }
    return null;
  },
  
  // ============ TIMETABLE FUNCTIONS ============
  generateTimeSlots: (config) => {
    return generateTimeSlotsUtil(config);
  },
  
  updateTimetableConfig: (config) => {
    const synced = syncBlockedWindowLabels(config, AppState.subjects, {
      course: "BTech",
      semester: 4,
    });
    AppState.timetableConfig = synced;
    saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, synced);
  },
  
  generateTimetable: () => {
  console.log("=== GENERATING TIMETABLE WITH CSP (PER SECTION) ===");
  AppState.courseDetails = repairCourseDetailSectionsFromAllocations(
    AppState.courseDetails,
    AppState.subjectAllocations
  );
  saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);

  const approvedCourses = buildTimetableCourseRowsFromAllocations(
    AppState.courseDetails.filter((c) => c.deanStatus === "approved"),
    AppState.subjectAllocations
  );
  if (approvedCourses.length === 0) {
    console.warn("No approved courses found");
    return [];
  }

  const config = AppState.timetableConfig;
  const rooms = AppState.rooms;
  const faculty = AppState.faculty;

  // --- Feasibility check: total required hours vs available slots ---
  const totalWeeklyHours = approvedCourses.reduce((sum, c) => {
    const theory = Number(c.theoryClassesPerWeek ?? 0);
    const lab = Number(c.labPeriodsPerWeek ?? 0);
    return sum + theory + lab;
  }, 0);

  const totalAvailableSlots = (() => {
    const start = new Date(`1970-01-01T${config.startTime}:00`);
    const end = new Date(`1970-01-01T${config.endTime}:00`);
    let slots = 0;
    let current = start;
    let classesBeforeBreak = 0;
    let afterLunch = false;
    const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
    const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);
    while (current < end) {
      const classEnd = new Date(current.getTime() + config.classDuration * 60000);
      const overlapsLunch = !afterLunch && classEnd > lunchStart && current < lunchEnd;
      if (overlapsLunch) {
        current = lunchEnd;
        afterLunch = true;
        classesBeforeBreak = 0;
        continue;
      }

      if (classEnd > end) break;
      slots++;
      current = classEnd;
      classesBeforeBreak++;
      if (classesBeforeBreak === 2 && config.breakDuration > 0) {
        current = new Date(current.getTime() + config.breakDuration * 60000);
        classesBeforeBreak = 0;
      }
    }
    return slots * 5; // 5 days
  })();

  if (totalWeeklyHours > totalAvailableSlots) {
    alert(`Warning: Total required teaching hours (${totalWeeklyHours}) exceed available time slots (${totalAvailableSlots}). Please increase class duration or reduce subjects.`);
    return [];
  }
  // --- End feasibility check ---

  // Generate the timetable using the CSP‑based per‑section scheduler
  const generatedTimetable = generateAllTimetables(
    approvedCourses,
    faculty,
    rooms,
    config,
    null,
    [],
    AppState.semesterDetails
  );
  if (!generatedTimetable || generatedTimetable.length === 0) {
    // Clear stale data so UI never keeps showing an old invalid timetable.
    AppState.timetable = [];
    saveToStorage(STORAGE_KEYS.TIMETABLE, []);
    uiError(
      "Failed to generate a conflict‑free timetable. Please adjust constraints (e.g., increase class duration, reduce workload, add more rooms/faculty)."
    );
    return [];
  }

  AppState.timetable = generatedTimetable;
  saveToStorage(STORAGE_KEYS.TIMETABLE, generatedTimetable);
  AppState.saveTimetableGenerationReport(
    generatedTimetable,
    { course: "all", semester: "all", section: "all" },
    approvedCourses.length
  );
  uiSuccess(`Timetable generated successfully with ${generatedTimetable.length} slots!`);
  return generatedTimetable;
},

  saveTimetableGenerationReport: (slots, filters, approvedCourseCount) => {
    const report = buildTimetableGenerationReport({
      slots,
      filters: filters || { course: "all", semester: "all", section: "all" },
      config: AppState.timetableConfig,
      semesterDetails: AppState.semesterDetails,
      approvedCourseCount: approvedCourseCount ?? 0,
    });
    AppState.timetableGenerationMeta = report;
    saveToStorage(STORAGE_KEYS.TIMETABLE_GENERATION_META, report);
    return report;
  },

  getTimetableGenerationReport: () => AppState.timetableGenerationMeta,

  // inside AppState.js
  getTimetableSectionsForCourseSemester: (course, semester) => {
    return sectionAlloc.getDirectorConfiguredSectionNames(
      AppState.semesterDetails,
      course,
      semester
    ) || sectionAlloc.getSectionNames(AppState.semesterDetails, course, semester);
  },

  generateTimetableForFilters: (filters, config) => {
    console.log("=== GENERATING TIMETABLE WITH FILTERS ===", filters);
    AppState.courseDetails = repairCourseDetailSectionsFromAllocations(
      AppState.courseDetails,
      AppState.subjectAllocations
    );
    saveToStorage(STORAGE_KEYS.COURSE_DETAILS, AppState.courseDetails);

    const allApprovedCourses = buildTimetableCourseRowsFromAllocations(
      AppState.courseDetails.filter((c) => c.deanStatus === "approved"),
      AppState.subjectAllocations
    );

    if (filters.course !== "all" && filters.semester !== "all") {
      const secs = AppState.getTimetableSectionsForCourseSemester(
        filters.course,
        parseInt(filters.semester, 10)
      );
      console.log(`Timetable sections for ${filters.course} Sem ${filters.semester}:`, secs);
    }

    // Apply filters
    let coursesToGenerate = allApprovedCourses;
    if (filters.course !== "all") {
      coursesToGenerate = coursesToGenerate.filter(c => c.course === filters.course);
    }
    if (filters.semester !== "all") {
      coursesToGenerate = coursesToGenerate.filter(c => c.semester === parseInt(filters.semester));
    }
    if (filters.section !== "all") {
      coursesToGenerate = coursesToGenerate.filter(c => c.sections?.includes(filters.section));
    }

    if (coursesToGenerate.length === 0) {
      uiWarning("No approved courses match the selected filters.");
      return [];
    }

    // Use existing timetable as locked occupancy for incremental generation.
    // Target all director-configured sections (not only sections on course rows).
    const targetSectionSet = new Set();
    const courseSemPairs = new Set(
      coursesToGenerate.map((c) => `${c.course}|${c.semester}`)
    );
    for (const pair of courseSemPairs) {
      const [courseName, semStr] = pair.split("|");
      const semesterNum = parseInt(semStr, 10);
      const sections = resolveSectionsForGeneration(
        AppState.semesterDetails,
        courseName,
        semesterNum,
        allApprovedCourses,
        filters
      );
      for (const sec of sections) {
        if (filters.section !== "all" && sec !== filters.section) continue;
        targetSectionSet.add(`${courseName}_${semesterNum}_${sec}`);
      }
    }
    const lockedEntries = AppState.timetable.filter(
      (slot) => !targetSectionSet.has(`${slot.course}_${slot.semester}_${slot.section}`)
    );

    // Use the CSP generator for each combination
    const allTimetables = generateAllTimetables(
      coursesToGenerate,
      AppState.faculty,
      AppState.rooms,
      config,
      filters,
      lockedEntries,
      AppState.semesterDetails
    );
    if (!allTimetables || allTimetables.length === 0) {
      uiError("Failed to generate conflict-free timetable. Adjust constraints.");
      return [];
    }

    const isFullGeneration =
      filters.course === "all" &&
      filters.semester === "all" &&
      filters.section === "all";

    const finalTimetable = (() => {
      if (isFullGeneration) return allTimetables;
      const generatedScopes = new Set(
        allTimetables.map((slot) => `${slot.course}_${slot.semester}_${slot.section}`)
      );
      const retained = AppState.timetable.filter(
        (slot) => !generatedScopes.has(`${slot.course}_${slot.semester}_${slot.section}`)
      );
      return [...retained, ...allTimetables];
    })();

    AppState.timetable = finalTimetable;
    saveToStorage(STORAGE_KEYS.TIMETABLE, finalTimetable);
    AppState.saveTimetableGenerationReport(
      finalTimetable,
      filters,
      allApprovedCourses.length
    );

    return AppState.timetable;
  },
  
  getFacultySchedule: (facultyId) => {
    return AppState.timetable.filter(t => t.facultyId === facultyId);
  },
  
  getStudentSchedule: (course, semester, section) => {
    return AppState.timetable.filter(t => 
      t.course === course && 
      t.semester === semester && 
      t.section === section
    );
  },
  
  checkAllConflicts: () => {
    const conflicts = [];
    
    for (let i = 0; i < AppState.timetable.length; i++) {
      for (let j = i + 1; j < AppState.timetable.length; j++) {
        const a = AppState.timetable[i];
        const b = AppState.timetable[j];
        
        if (a.day === b.day && a.time === b.time) {
          if (a.course === b.course && a.semester === b.semester && a.section === b.section) {
            conflicts.push({
              type: "section",
              message: `${a.course} Sem ${a.semester} Sec ${a.section} has parallel classes (${a.subject} and ${b.subject}) at ${a.day} ${a.time}`
            });
          }

          if (a.facultyId === b.facultyId) {
            conflicts.push({
              type: "faculty",
              message: `${a.facultyName} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
            });
          }
          
          if (a.room === b.room) {
            conflicts.push({
              type: "room",
              message: `Room ${a.room} assigned to both ${a.subject} and ${b.subject} at ${a.day} ${a.time}`
            });
          }
        }
      }
    }
    
    return conflicts;
  },
  
  // ============ FLAGGED ISSUES FUNCTIONS ============
  getFlaggedIssues: () => {
    return AppState.flaggedIssues.filter(issue => !issue.resolved);
  },
  
  resolveFlaggedIssue: (issueId) => {
    const issue = AppState.flaggedIssues.find(i => i.id === issueId);
    if (issue) {
      issue.resolved = true;
      saveToStorage(STORAGE_KEYS.FLAGGED_ISSUES, AppState.flaggedIssues);
    }
  },
  
  // ============ INITIALIZATION ============
  initializeStorage: () => {
    const keys = [
      STORAGE_KEYS.FACULTY, STORAGE_KEYS.SUBJECTS, STORAGE_KEYS.SUBJECT_PREFERENCES,
      STORAGE_KEYS.ROOMS, STORAGE_KEYS.TIMETABLE_CONFIG, STORAGE_KEYS.SEMESTER_DETAILS,
      STORAGE_KEYS.FLAGGED_ISSUES, STORAGE_KEYS.STUDENT_PROGRESS, STORAGE_KEYS.DEAN_APPROVALS,
      STORAGE_KEYS.LEAVE_REQUESTS, STORAGE_KEYS.CALENDAR_EVENTS, STORAGE_KEYS.COURSE_DETAILS,
      STORAGE_KEYS.TIMETABLE, STORAGE_KEYS.SYLLABUS_PROGRESS, STORAGE_KEYS.FACULTY_SUBMISSIONS,
      STORAGE_KEYS.PREFERENCE_SETTINGS, STORAGE_KEYS.FACULTY_PREFERENCE_FORM
    ];
    
    const defaultValues = {
      [STORAGE_KEYS.FACULTY]: DEFAULT_FACULTY,
      [STORAGE_KEYS.SUBJECTS]: DEFAULT_SUBJECTS,
      [STORAGE_KEYS.SUBJECT_PREFERENCES]: DEFAULT_SUBJECT_PREFERENCES,
      [STORAGE_KEYS.ROOMS]: DEFAULT_ROOMS,
      [STORAGE_KEYS.TIMETABLE_CONFIG]: DEFAULT_TIMETABLE_CONFIG,
      [STORAGE_KEYS.SEMESTER_DETAILS]: DEFAULT_SEMESTER_DETAILS,
      [STORAGE_KEYS.FLAGGED_ISSUES]: [],
      [STORAGE_KEYS.STUDENT_PROGRESS]: {},
      [STORAGE_KEYS.DEAN_APPROVALS]: {},
      [STORAGE_KEYS.LEAVE_REQUESTS]: [],
      [STORAGE_KEYS.CALENDAR_EVENTS]: DEFAULT_CALENDAR_EVENTS,
      [STORAGE_KEYS.COURSE_DETAILS]: [],
      [STORAGE_KEYS.TIMETABLE]: [],
      [STORAGE_KEYS.SYLLABUS_PROGRESS]: {},
      [STORAGE_KEYS.FACULTY_SUBMISSIONS]: [],
      [STORAGE_KEYS.PREFERENCE_SETTINGS]: {
        requireOneCoreOneMajorOneMinor: true,
        requireDifferentSemesters: false,
        maxPreferencesPerFaculty: 3,
        minPreferencesRequired: 3,
        allowSameSemester: true,
        allowSameType: false,
        requireDifferentSubjects: true
      },
      [STORAGE_KEYS.FACULTY_PREFERENCE_FORM]: {}
    };
    
    keys.forEach(key => {
      if (!localStorage.getItem(key) && defaultValues[key] !== undefined) {
        saveToStorage(key, defaultValues[key]);
      }
    });
    
    // Ensure faculty is properly loaded
    const facultyData = loadFromStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
    if (facultyData && facultyData.length > 0) {
      AppState.faculty = facultyData;
    } else {
      AppState.faculty = DEFAULT_FACULTY;
      saveToStorage(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
    }
    
    const currentConfig = loadFromStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_TIMETABLE_CONFIG);
    if (!currentConfig.lunchBreak) {
      currentConfig.lunchBreak = { start: "12:30", duration: 40 };
      saveToStorage(STORAGE_KEYS.TIMETABLE_CONFIG, currentConfig);
      AppState.timetableConfig = currentConfig;
    }
    
    let currentSubjects = loadFromStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
    let needsUpdate = false;
    const updatedSubjects = currentSubjects.map(subject => {
      if (!subject.approvalStatus) {
        needsUpdate = true;
        return { ...subject, approvalStatus: "approved" };
      }
      return subject;
    });
    
    if (needsUpdate) {
      saveToStorage(STORAGE_KEYS.SUBJECTS, updatedSubjects);
      AppState.subjects = updatedSubjects;
    }
  },
};

// Initialize AppState
AppState.init();
AppState.initializeStorage();

if (typeof window !== 'undefined') {
  window.AppState = AppState;
}