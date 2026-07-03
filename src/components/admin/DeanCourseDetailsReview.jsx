// // src/components/admin/DeanCourseDetailsReview.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Badge, Button } from "../common";
// import { TimetableConfigModal } from "../shared/TimetableConfigModal";
// import { AppState } from "../../AppState";
// import { C } from "../../styles/theme";

// export function DeanCourseDetailsReview() {
//   const [refresh, setRefresh] = useState(0);
//   const [showConfigModal, setShowConfigModal] = useState(false);
//   const [generating, setGenerating] = useState(false);
  
//   useEffect(() => {
//     const handleStorageChange = () => {
//       setRefresh(r => r + 1);
//     };
//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);
  
//   const pendingDeanApprovals = AppState.getPendingDeanApprovals();
//   const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
//   const totalCourses = AppState.courseDetails.length;
  
//   const handleApprove = (courseId) => {
//     AppState.updateCourseDetailDeanStatus(courseId, "approved");
//     setRefresh(r => r + 1);
//     // Trigger storage event to update other components
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   const handleReject = (courseId) => {
//     const reason = prompt("Enter rejection reason:");
//     if (reason) {
//       AppState.updateCourseDetailDeanStatus(courseId, "rejected", reason);
//       setRefresh(r => r + 1);
//       window.dispatchEvent(new Event('storage'));
//     }
//   };
  
//   const handleGenerateTimetable = (config) => {
//     setGenerating(true);
//     try {
//       console.log("=== DEAN: Generating Timetable ===");
//       console.log("Approved courses:", approvedCourses);
      
//       if (approvedCourses.length === 0) {
//         alert(`No approved courses found. Currently have ${totalCourses} total courses, but none are approved by Dean.`);
//         setGenerating(false);
//         return;
//       }
      
//       const generatedTimetable = AppState.generateTimetable();
//       console.log("Generated timetable slots:", generatedTimetable?.length);
      
//       if (generatedTimetable && generatedTimetable.length > 0) {
//         alert(`✅ Timetable generated successfully with ${generatedTimetable.length} slots!`);
//         setRefresh(r => r + 1);
//         window.dispatchEvent(new Event('storage'));
//       } else {
//         alert(`⚠️ No timetable slots were generated.\n\nApproved courses: ${approvedCourses.length}\nFaculty available: ${AppState.faculty.length}\nRooms available: ${AppState.rooms.length}\n\nPlease check if subjects have proper class allocations.`);
//       }
//     } catch (error) {
//       console.error("Error generating timetable:", error);
//       alert("Error generating timetable: " + error.message);
//     } finally {
//       setGenerating(false);
//       setShowConfigModal(false);
//     }
//   };
  
//   const allCoursesApproved = totalCourses > 0 && 
//     AppState.courseDetails.every(c => c.deanStatus === "approved");
  
//   const approvedCoursesCount = approvedCourses.length;
  
//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <TimetableConfigModal 
//         isOpen={showConfigModal} 
//         onClose={() => setShowConfigModal(false)} 
//         onGenerate={handleGenerateTimetable}
//       />
      
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
//         <Title>Dean's Approval - Course Details</Title>
//         {totalCourses > 0 && allCoursesApproved && (
//           <Button 
//             onClick={() => setShowConfigModal(true)} 
//             variant="success"
//             disabled={generating}
//             size="lg"
//           >
//             {generating ? "⏳ Generating..." : "⚙️ Configure & Generate Timetable"}
//           </Button>
//         )}
//       </div>
      
//       {/* Statistics Cards */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Total Courses</p>
//           <p style={{ color: C.accent.blue, fontSize: 32, fontWeight: 700 }}>{totalCourses}</p>
//         </Card>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Pending Dean's Approval</p>
//           <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingDeanApprovals.length}</p>
//         </Card>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Dean Approved</p>
//           <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{approvedCoursesCount}</p>
//         </Card>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Timetable Slots</p>
//           <p style={{ color: C.accent.purple, fontSize: 32, fontWeight: 700 }}>{AppState.timetable.length}</p>
//         </Card>
//       </div>
      
//       {/* Status Messages */}
//       {!allCoursesApproved && totalCourses > 0 && pendingDeanApprovals.length > 0 && (
//         <Card padding="16px" style={{ background: C.accent.goldBg }}>
//           <p style={{ color: C.accent.gold, margin: 0 }}>
//             ⚠ Please approve {pendingDeanApprovals.length} pending course(s) before generating the timetable.
//           </p>
//         </Card>
//       )}
      
//       {totalCourses === 0 && (
//         <Card padding="16px" style={{ background: C.accent.blueBg }}>
//           <p style={{ color: C.accent.blue, margin: 0 }}>
//             ℹ No courses have been submitted yet. Faculty need to complete their course details first.
//           </p>
//         </Card>
//       )}
      
//       {allCoursesApproved && totalCourses > 0 && (
//         <Card padding="16px" style={{ background: C.accent.greenBg }}>
//           <p style={{ color: C.accent.green, margin: 0 }}>
//             ✅ All {totalCourses} courses have been approved! Click the button above to generate the timetable.
//           </p>
//         </Card>
//       )}
      
//       {/* Pending Approvals List */}
//       {pendingDeanApprovals.length > 0 ? (
//         pendingDeanApprovals.map(course => {
//           const faculty = AppState.faculty.find(f => f.id === course.facultyId);
//           const subject = AppState.subjects.find(s => s.id === course.subjectId);
          
//           return (
//             <Card key={course.id}>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
//                 <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//                   <div style={{
//                     width: 48,
//                     height: 48,
//                     borderRadius: "50%",
//                     background: faculty ? `${faculty.color}20` : C.accent.blueBg,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: faculty?.color || C.accent.blue,
//                     fontWeight: 700,
//                     fontSize: 18,
//                   }}>
//                     {faculty?.avatar || "?"}
//                   </div>
//                   <div>
//                     <p style={{ color: C.text.primary, fontWeight: 600, fontSize: 16 }}>{faculty?.name || "Unknown Faculty"}</p>
//                     <p style={{ color: C.accent.blue, fontSize: 14 }}>{course.subjectName} ({course.subjectCode})</p>
//                     <p style={{ color: C.text.tertiary, fontSize: 12 }}>{course.course} Semester {course.semester}</p>
//                   </div>
//                 </div>
//                 <Badge variant="success">✓ Coordinator Approved</Badge>
//               </div>
              
//               {/* Course Details Grid */}
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12, marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
//                 <div>
//                   <span style={{ color: C.text.tertiary, fontSize: 11 }}>Credits</span>
//                   <br />
//                   <span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.credits}</span>
//                 </div>
//                 <div>
//                   <span style={{ color: C.text.tertiary, fontSize: 11 }}>Modules</span>
//                   <br />
//                   <span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.modules}</span>
//                 </div>
//                 <div>
//                   <span style={{ color: C.text.tertiary, fontSize: 11 }}>Theory Classes</span>
//                   <br />
//                   <span style={{ color: C.accent.blue, fontSize: 18, fontWeight: 600 }}>{course.theoryClassesPerWeek}/week</span>
//                 </div>
//                 <div>
//                   <span style={{ color: C.text.tertiary, fontSize: 11 }}>Lab Periods</span>
//                   <br />
//                   <span style={{ color: C.accent.green, fontSize: 18, fontWeight: 600 }}>{course.labPeriodsPerWeek}/week</span>
//                 </div>
//               </div>
              
//               <div style={{ marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
//                 <p style={{ color: C.accent.gold, fontSize: 14 }}>
//                   📊 Total Weekly Classes per Section: <strong>{course.totalWeeklyClasses}</strong>
//                 </p>
//                 <p style={{ color: C.accent.gold, fontSize: 14 }}>
//                   👥 Total Sessions (3 sections): <strong>{course.totalWeeklyClasses * 3}</strong>
//                 </p>
//               </div>
              
//               {/* Coordinator Feedback if any */}
//               {course.coordinatorFeedback && (
//                 <div style={{ marginBottom: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
//                   <span style={{ color: C.accent.blue, fontWeight: 600 }}>Coordinator Note:</span>
//                   <span style={{ color: C.text.secondary, marginLeft: 8 }}>{course.coordinatorFeedback}</span>
//                 </div>
//               )}
              
//               <div style={{ display: "flex", gap: 12 }}>
//                 <Button onClick={() => handleApprove(course.id)} variant="success" fullWidth>
//                   ✓ Approve Course
//                 </Button>
//                 <Button onClick={() => handleReject(course.id)} variant="danger" fullWidth>
//                   ✗ Reject Course
//                 </Button>
//               </div>
//             </Card>
//           );
//         })
//       ) : totalCourses > 0 ? (
//         <Card>
//           <div style={{ textAlign: "center", padding: "40px 20px" }}>
//             <p style={{ color: C.accent.green, fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
//               ✓ All courses have been reviewed and approved!
//             </p>
//             <p style={{ color: C.text.secondary }}>
//               {allCoursesApproved 
//                 ? "Click 'Configure & Generate Timetable' to generate the schedule." 
//                 : "Waiting for coordinator to submit course details."}
//             </p>
//           </div>
//         </Card>
//       ) : null}
//     </div>
//   );
// }

// // src/components/admin/DeanCourseDetailsReview.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Badge, Button } from "../common";
// import { TimetableConfigModal } from "../shared/TimetableConfigModal";
// import { AppState } from "../../AppState";
// import { C } from "../../styles/theme";

// export function DeanCourseDetailsReview() {
//   const [refresh, setRefresh] = useState(0);
//   const [showConfigModal, setShowConfigModal] = useState(false);
//   const [generating, setGenerating] = useState(false);
  
//   useEffect(() => {
//     const handleStorageChange = () => {
//       setRefresh(r => r + 1);
//     };
//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);
  
//   const pendingDeanApprovals = AppState.getPendingDeanApprovals();
//   const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
//   const totalCourses = AppState.courseDetails.length;
  
//   // Also check if preferences are approved before allowing course approval
//   const allPreferencesApproved = () => {
//     const submissions = JSON.parse(localStorage.getItem(STORAGE_KEYS.FACULTY_SUBMISSIONS) || '[]');
//     const pendingPreferences = submissions.filter(s => s.deanStatus !== "approved");
//     return pendingPreferences.length === 0;
//   };
  
//   const handleApprove = (courseId) => {
//     if (!allPreferencesApproved()) {
//       alert("Please approve all faculty preferences first before approving course details.");
//       return;
//     }
//     AppState.updateCourseDetailDeanStatus(courseId, "approved");
//     setRefresh(r => r + 1);
//     window.dispatchEvent(new Event('storage'));
//   };
  
//   const handleReject = (courseId) => {
//     const reason = prompt("Enter rejection reason:");
//     if (reason) {
//       AppState.updateCourseDetailDeanStatus(courseId, "rejected", reason);
//       setRefresh(r => r + 1);
//       window.dispatchEvent(new Event('storage'));
//     }
//   };
  
//   const handleGenerateTimetable = (config) => {
//     setGenerating(true);
//     try {
//       const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
      
//       if (approvedCourses.length === 0) {
//         alert(`No approved courses found.`);
//         setGenerating(false);
//         return;
//       }
      
//       const generatedTimetable = AppState.generateTimetable();
      
//       if (generatedTimetable && generatedTimetable.length > 0) {
//         alert(`✅ Timetable generated successfully with ${generatedTimetable.length} slots!`);
//         setRefresh(r => r + 1);
//         window.dispatchEvent(new Event('storage'));
//       } else {
//         alert(`⚠️ No timetable slots were generated.\n\nApproved courses: ${approvedCourses.length}`);
//       }
//     } catch (error) {
//       console.error("Error generating timetable:", error);
//       alert("Error generating timetable: " + error.message);
//     } finally {
//       setGenerating(false);
//       setShowConfigModal(false);
//     }
//   };
  
//   const allCoursesApproved = totalCourses > 0 && 
//     AppState.courseDetails.every(c => c.deanStatus === "approved");
  
//   const preferencesApproved = allPreferencesApproved();
  
//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <TimetableConfigModal 
//         isOpen={showConfigModal} 
//         onClose={() => setShowConfigModal(false)} 
//         onGenerate={handleGenerateTimetable}
//       />
      
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
//         <Title>Dean's Approval - Course Details</Title>
//         {totalCourses > 0 && allCoursesApproved && preferencesApproved && (
//           <Button 
//             onClick={() => setShowConfigModal(true)} 
//             variant="success"
//             disabled={generating}
//             size="lg"
//           >
//             {generating ? "⏳ Generating..." : "⚙️ Configure & Generate Timetable"}
//           </Button>
//         )}
//       </div>
      
//       {/* Status Messages */}
//       {!preferencesApproved && (
//         <Card padding="16px" style={{ background: C.accent.redBg }}>
//           <p style={{ color: C.accent.red, margin: 0 }}>
//             ⚠ Please approve all faculty preference forms first before approving course details.
//           </p>
//         </Card>
//       )}
      
//       {pendingDeanApprovals.map(course => {
//         const faculty = AppState.faculty.find(f => f.id === course.facultyId);
//         const subject = AppState.subjects.find(s => s.id === course.subjectId);
        
//         return (
//           <Card key={course.id}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
//               <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//                 <div style={{
//                   width: 48,
//                   height: 48,
//                   borderRadius: "50%",
//                   background: faculty ? `${faculty.color}20` : C.accent.blueBg,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   color: faculty?.color || C.accent.blue,
//                   fontWeight: 700,
//                   fontSize: 18,
//                 }}>
//                   {faculty?.avatar || "?"}
//                 </div>
//                 <div>
//                   <p style={{ color: C.text.primary, fontWeight: 600, fontSize: 16 }}>{faculty?.name || "Unknown Faculty"}</p>
//                   <p style={{ color: C.accent.blue, fontSize: 14 }}>{course.subjectName} ({course.subjectCode})</p>
//                   <p style={{ color: C.text.tertiary, fontSize: 12 }}>{course.course} Semester {course.semester}</p>
//                 </div>
//               </div>
//               <Badge variant="success">✓ Coordinator Approved</Badge>
//             </div>
            
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12, marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
//               <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Credits</span><br /><span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.credits}</span></div>
//               <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Modules</span><br /><span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.modules}</span></div>
//               <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Theory Classes</span><br /><span style={{ color: C.accent.blue, fontSize: 18, fontWeight: 600 }}>{course.theoryClassesPerWeek}/week</span></div>
//               <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Lab Periods</span><br /><span style={{ color: C.accent.green, fontSize: 18, fontWeight: 600 }}>{course.labPeriodsPerWeek}/week</span></div>
//             </div>
            
//             <div style={{ marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
//               <p style={{ color: C.accent.gold, fontSize: 14 }}>Total Weekly Classes per Section: <strong>{course.totalWeeklyClasses}</strong></p>
//             </div>
            
//             <div style={{ display: "flex", gap: 12 }}>
//               <Button onClick={() => handleApprove(course.id)} variant="success" fullWidth disabled={!preferencesApproved}>
//                 ✓ Approve Course
//               </Button>
//               <Button onClick={() => handleReject(course.id)} variant="danger" fullWidth>
//                 ✗ Reject Course
//               </Button>
//             </div>
//           </Card>
//         );
//       })}
      
//       {pendingDeanApprovals.length === 0 && totalCourses > 0 && (
//         <Card>
//           <div style={{ textAlign: "center", padding: "20px" }}>
//             <p style={{ color: C.accent.green, fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
//               ✓ All courses have been approved!
//             </p>
//             {preferencesApproved && allCoursesApproved && (
//               <p style={{ color: C.text.secondary }}>Click 'Configure & Generate Timetable' to generate the schedule.</p>
//             )}
//             {!preferencesApproved && (
//               <p style={{ color: C.accent.red }}>Please approve all faculty preference forms first.</p>
//             )}
//           </div>
//         </Card>
//       )}
//     </div>
//   );
// }

// src/components/admin/DeanCourseDetailsReview.jsx
// // src/components/admin/DeanCourseDetailsReview.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Badge, Button } from "../common";
// import { TimetableConfigModal } from "../shared/TimetableConfigModal";
// import { WeeklyTimetableView } from "../shared/WeeklyTimetableView";
// import { AppState } from "../../AppState";
// import { useC } from "../../context/ThemeContext";
// import { uiError, uiSuccess, uiWarning } from "../../utils/uiNotify";

// export function DeanCourseDetailsReview() {
//   const C = useC();
//   const [refresh, setRefresh] = useState(0);
//   const [showConfigModal, setShowConfigModal] = useState(false);
//   const [generating, setGenerating] = useState(false);
//   const [generatedTimetables, setGeneratedTimetables] = useState(null);
//   const [lastFilters, setLastFilters] = useState(null);
//   const [selectedSummary, setSelectedSummary] = useState("pending");
//   const [selectedCompletionEvents, setSelectedCompletionEvents] = useState({});

//   useEffect(() => {
//     const handleStorageChange = () => setRefresh(r => r + 1);
//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);

//   // Get courses where deanStatus is still "pending"
//   const pendingDeanApprovals = AppState.courseDetails.filter(c => c.deanStatus === "pending");
//   // Get courses where deanStatus is "approved"
//   const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
//   const totalCourses = AppState.courseDetails.length;

//   const allCoursesApproved = totalCourses > 0 && approvedCourses.length === totalCourses;

//   const handleApprove = (courseId) => {
//     AppState.updateCourseDetailDeanStatus(courseId, "approved");
//     setRefresh(r => r + 1);
//     window.dispatchEvent(new Event('storage'));
//   };

//   const handleReject = (courseId) => {
//     const reason = prompt("Enter rejection reason:");
//     if (reason) {
//       AppState.updateCourseDetailDeanStatus(courseId, "rejected", reason);
//       setRefresh(r => r + 1);
//       window.dispatchEvent(new Event('storage'));
//     }
//   };

//   const handleGenerateTimetable = async ({ config, filters }) => {
//     setGenerating(true);
//     try {
//       // Clear previous generated output before a new run.
//       setGeneratedTimetables(null);
//       setLastFilters(null);
//       const result = await AppState.generateTimetableForFilters(filters, config);
//       if (result && result.length > 0) {
//         setGeneratedTimetables(result);
//         setLastFilters(filters);
//         uiSuccess("Timetable generated successfully!");
//         setRefresh(r => r + 1);
//       } else {
//         uiWarning("No timetable slots generated. Check console for details.");
//       }
//     } catch (error) {
//       console.error("Error generating timetable:", error);
//       uiError("Error generating timetable: " + error.message);
//     } finally {
//       setGenerating(false);
//       setShowConfigModal(false);
//     }
//   };

//   const renderTimetables = (timetableSlots, filters) => {
//     if (!timetableSlots || timetableSlots.length === 0) return null;

//     if (filters.course !== "all" && filters.semester !== "all" && filters.section !== "all") {
//       const scopedSlots = timetableSlots.filter(slot =>
//         slot.course === filters.course &&
//         String(slot.semester) === String(filters.semester) &&
//         String(slot.section) === String(filters.section)
//       );

//       return (
//         <WeeklyTimetableView
//           schedule={scopedSlots}
//           title={`${filters.course} Sem ${filters.semester} Sec ${filters.section}`}
//         />
//       );
//     }

//     const groups = {};
//     for (const slot of timetableSlots) {
//       const key = `${slot.course}_${slot.semester}_${slot.section}`;
//       if (!groups[key]) groups[key] = [];
//       groups[key].push(slot);
//     }

//     return Object.entries(groups).map(([key, slots]) => {
//       const [course, semester, section] = key.split('_');
//       return (
//         <div key={key} style={{ marginBottom: 32 }}>
//           <WeeklyTimetableView
//             schedule={slots}
//             title={`${course} - Semester ${semester} - Section ${section}`}
//           />
//         </div>
//       );
//     });
//   };

//   const getSummaryCourses = () => {
//     if (selectedSummary === "approved") {
//       return AppState.courseDetails.filter((c) => c.deanStatus === "approved");
//     }
//     if (selectedSummary === "total") {
//       return AppState.courseDetails;
//     }
//     return AppState.courseDetails.filter((c) => c.deanStatus === "pending");
//   };

//   const summaryCourses = getSummaryCourses();
//   const summaryTitle =
//     selectedSummary === "approved"
//       ? "Approved Courses"
//       : selectedSummary === "total"
//         ? "All Courses"
//         : "Pending Approval";

//   const summaryCardStyle = (type) => ({
//     cursor: "pointer",
//     border: selectedSummary === type ? `2px solid ${C.accent.blue}` : `1px solid ${C.border}`,
//     background: selectedSummary === type ? C.cardHover : C.surface,
//   });
//   const completionEvents = AppState.getPendingSyllabusCompletionEvents();

//   const toggleCompletionEvent = (eventKey) => {
//     setSelectedCompletionEvents((prev) => ({ ...prev, [eventKey]: !prev[eventKey] }));
//   };

//   const handleRemoveCompletedAndRegenerate = () => {
//     const selectedKeys = Object.entries(selectedCompletionEvents)
//       .filter(([, checked]) => checked)
//       .map(([key]) => key);
//     if (selectedKeys.length === 0) {
//       uiWarning("Select at least one completed subject.");
//       return;
//     }
//     const result = AppState.removeCompletedSubjectsAndRegenerate(selectedKeys);
//     if (result.ok) uiSuccess(result.message);
//     else uiError(result.message);
//     if (result.ok) {
//       setSelectedCompletionEvents({});
//       setRefresh((r) => r + 1);
//     }
//   };

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <TimetableConfigModal
//         isOpen={showConfigModal}
//         onClose={() => setShowConfigModal(false)}
//         onGenerate={handleGenerateTimetable}
//       />

//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
//         <Title>Course Details Approval (Dean)</Title>
//         {totalCourses > 0 && allCoursesApproved && (
//           <Button onClick={() => setShowConfigModal(true)} variant="success" disabled={generating} size="lg">
//             {generating ? "⏳ Generating..." : "⚙️ Configure & Generate Timetable"}
//           </Button>
//         )}
//       </div>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
//         <Card padding="20px" style={summaryCardStyle("pending")} onClick={() => setSelectedSummary("pending")}>
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Pending Approval</p>
//           <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingDeanApprovals.length}</p>
//         </Card>
//         <Card padding="20px" style={summaryCardStyle("approved")} onClick={() => setSelectedSummary("approved")}>
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Approved Courses</p>
//           <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{approvedCourses.length}</p>
//         </Card>
//         <Card padding="20px" style={summaryCardStyle("total")} onClick={() => setSelectedSummary("total")}>
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Total Courses</p>
//           <p style={{ color: C.accent.blue, fontSize: 32, fontWeight: 700 }}>{totalCourses}</p>
//         </Card>
//       </div>

//       <Card>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
//           <Title level={4}>{summaryTitle}</Title>
//           <Badge variant="primary">{summaryCourses.length} course(s)</Badge>
//         </div>
//         {summaryCourses.length === 0 ? (
//           <p style={{ color: C.text.tertiary }}>No courses to show in this category.</p>
//         ) : (
//           summaryCourses.map(course => {
//           const faculty = AppState.faculty.find(f => f.id === course.facultyId);
//           return (
//             <div key={course.id} style={{ marginBottom: 12, padding: 12, background: C.cardHover, borderRadius: 10, border: `1px solid ${C.border}` }}>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
//                 <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//                   <div style={{
//                     width: 48,
//                     height: 48,
//                     borderRadius: "50%",
//                     background: faculty ? `${faculty.color}20` : C.accent.blueBg,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: faculty?.color || C.accent.blue,
//                     fontWeight: 700,
//                     fontSize: 18,
//                   }}>
//                     {faculty?.avatar || "?"}
//                   </div>
//                   <div>
//                     <p style={{ color: C.text.primary, fontWeight: 600, fontSize: 16 }}>{faculty?.name || "Unknown Faculty"}</p>
//                     <p style={{ color: C.accent.blue, fontSize: 14 }}>{course.subjectName} ({course.subjectCode})</p>
//                     <p style={{ color: C.text.tertiary, fontSize: 12 }}>
//                       {course.course} Semester {course.semester} | {faculty?.designation || "Faculty"} | Role: Faculty
//                     </p>
//                   </div>
//                 </div>
//                 <Badge variant={course.deanStatus === "approved" ? "success" : "warning"}>
//                   {course.deanStatus === "approved" ? "Approved" : "Pending Approval"}
//                 </Badge>
//               </div>

//               <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12, marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
//                 <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Credits</span><br /><span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.credits}</span></div>
//                 <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Modules</span><br /><span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.modules}</span></div>
//                 <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Theory Classes</span><br /><span style={{ color: C.accent.blue, fontSize: 18, fontWeight: 600 }}>{course.theoryClassesPerWeek}/week</span></div>
//                 <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Lab Periods</span><br /><span style={{ color: C.accent.green, fontSize: 18, fontWeight: 600 }}>{course.labPeriodsPerWeek}/week</span></div>
//               </div>

//               <div style={{ marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
//                 <p style={{ color: C.accent.gold, fontSize: 14 }}>Total Weekly Classes per Section: <strong>{course.totalWeeklyClasses}</strong></p>
//                 <p style={{ color: C.accent.gold, fontSize: 14 }}>Total Sessions (3 sections): <strong>{course.totalWeeklyClasses * 3}</strong></p>
//               </div>

//               {course.deanStatus !== "approved" && (
//                 <div style={{ display: "flex", gap: 12 }}>
//                   <Button onClick={() => handleApprove(course.id)} variant="success" fullWidth>
//                     ✓ Approve Course
//                   </Button>
//                   <Button onClick={() => handleReject(course.id)} variant="danger" fullWidth>
//                     ✗ Reject Course
//                   </Button>
//                 </div>
//               )}
//             </div>
//           );
//           })
//         )}
//       </Card>

//       <Card>
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
//           <Title level={4}>Completed Syllabus Subjects</Title>
//           <Badge variant="warning">{completionEvents.length} pending action</Badge>
//         </div>
//         {completionEvents.length === 0 ? (
//           <p style={{ color: C.text.tertiary }}>No completed-subject actions pending.</p>
//         ) : (
//           <>
//             {completionEvents.map((event) => (
//               <div key={event.eventKey} style={{ marginBottom: 10, padding: 10, background: C.cardHover, borderRadius: 8 }}>
//                 <label style={{ display: "flex", gap: 10, alignItems: "flex-start", color: C.text.primary, cursor: "pointer" }}>
//                   <input
//                     type="checkbox"
//                     checked={!!selectedCompletionEvents[event.eventKey]}
//                     onChange={() => toggleCompletionEvent(event.eventKey)}
//                   />
//                   <div>
//                     <div style={{ fontWeight: 600 }}>{event.subjectName}</div>
//                     <div style={{ fontSize: 12, color: C.text.tertiary }}>
//                       {event.course} Sem {event.semester} Sec {event.section} | Faculty: {event.facultyNames}
//                     </div>
//                     <div style={{ fontSize: 12, color: C.text.secondary }}>{event.summary}</div>
//                   </div>
//                 </label>
//               </div>
//             ))}
//             <Button variant="danger" onClick={handleRemoveCompletedAndRegenerate}>
//               Remove Selected Subjects & Regenerate Timetable
//             </Button>
//           </>
//         )}
//       </Card>

//       {generatedTimetables && lastFilters && (
//         <div style={{ marginTop: 24 }}>
//           {renderTimetables(generatedTimetables, lastFilters)}
//         </div>
//       )}
//     </div>
//   );
// }

// src/components/admin/DeanCourseDetailsReview.jsx
import { useState, useEffect } from "react";
import { Card, Title, Badge, Button } from "../common";
import { TimetableConfigModal } from "../shared/TimetableConfigModal";
import { WeeklyTimetableView } from "../shared/WeeklyTimetableView";
import { AppState } from "../../AppState";
import { useC } from "../../context/ThemeContext";
import { uiError, uiSuccess, uiWarning } from "../../utils/uiNotify";

export function DeanCourseDetailsReview() {
  const C = useC();
  const [refresh, setRefresh] = useState(0);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generatedTimetables, setGeneratedTimetables] = useState(null);
  const [lastFilters, setLastFilters] = useState(null);
  const [selectedSummary, setSelectedSummary] = useState("pending");
  const [selectedCompletionEvents, setSelectedCompletionEvents] = useState({});
  const [autoApproveMode, setAutoApproveMode] = useState(false);
  const [autoApproveAllMode, setAutoApproveAllMode] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const handleStorageChange = () => setRefresh(r => r + 1);
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Get courses where deanStatus is still "pending"
  const pendingDeanApprovals = AppState.courseDetails.filter(c => c.deanStatus === "pending");
  // Get courses where deanStatus is "approved"
  const approvedCourses = AppState.courseDetails.filter(c => c.deanStatus === "approved");
  const totalCourses = AppState.courseDetails.length;

  const allCoursesApproved = totalCourses > 0 && approvedCourses.length === totalCourses;

  const handleApprove = (courseId) => {
    AppState.updateCourseDetailDeanStatus(courseId, "approved");
    setRefresh(r => r + 1);
    window.dispatchEvent(new Event('storage'));
  };

  const handleReject = (courseId) => {
    const reason = prompt("Enter rejection reason:");
    if (reason) {
      AppState.updateCourseDetailDeanStatus(courseId, "rejected", reason);
      setRefresh(r => r + 1);
      window.dispatchEvent(new Event('storage'));
    }
  };

  // Auto-approve all pending courses
  const handleAutoApproveAll = async () => {
    if (pendingDeanApprovals.length === 0) {
      alert("No pending courses to approve");
      return;
    }
    
    const confirmed = window.confirm(`Auto-approve all ${pendingDeanApprovals.length} pending course(s)?\n\nThis will automatically approve all course details without manual review.`);
    if (!confirmed) return;
    
    setIsProcessing(true);
    let approvedCount = 0;
    
    for (const course of pendingDeanApprovals) {
      try {
        AppState.updateCourseDetailDeanStatus(course.id, "approved");
        approvedCount++;
        await new Promise(resolve => setTimeout(resolve, 50));
      } catch (error) {
        console.error(`Error approving course ${course.subjectName}:`, error);
      }
    }
    
    window.dispatchEvent(new Event('storage'));
    setRefresh(r => r + 1);
    setIsProcessing(false);
    alert(`✅ Auto-approved ${approvedCount} course(s) successfully!`);
  };
  
  // Auto-approve everything (all pending and future)
  const handleEnableAutoApproveAll = () => {
    const confirmed = window.confirm(`🔵 ENABLE COMPLETE AUTO-APPROVE MODE\n\nThis will:\n✅ Auto-approve all ${pendingDeanApprovals.length} current pending course(s)\n✅ Auto-approve ALL future course detail submissions\n✅ No manual approval will be required\n\nAre you sure you want to enable this mode?`);
    if (confirmed) {
      setAutoApproveAllMode(true);
      setAutoApproveMode(true);
      
      // Auto-approve all current pending
      if (pendingDeanApprovals.length > 0) {
        setIsProcessing(true);
        setTimeout(async () => {
          let approvedCount = 0;
          for (const course of pendingDeanApprovals) {
            try {
              AppState.updateCourseDetailDeanStatus(course.id, "approved");
              approvedCount++;
              await new Promise(resolve => setTimeout(resolve, 50));
            } catch (error) {
              console.error(`Error approving course ${course.subjectName}:`, error);
            }
          }
          window.dispatchEvent(new Event('storage'));
          setRefresh(r => r + 1);
          setIsProcessing(false);
          alert(`✅ Complete Auto-Approve Mode Enabled!\n\n✅ Auto-approved ${approvedCount} existing course(s)\n✅ All future submissions will be auto-approved`);
        }, 100);
      } else {
        alert(`✅ Complete Auto-Approve Mode Enabled!\n\nAll future course detail submissions will be automatically approved.`);
      }
    }
  };
  
  // Auto-approve remaining pending courses (keep auto mode on)
  const handleEnableAutoApprove = () => {
    const confirmed = window.confirm(`Enable Auto-Approve Mode?\n\nWhen enabled, all future course details will be automatically approved. Current pending: ${pendingDeanApprovals.length}\n\nWould you like to auto-approve existing pending as well?`);
    if (confirmed) {
      setAutoApproveMode(true);
      
      // Ask if user wants to approve existing pending as well
      const approveExisting = window.confirm(`Auto-approve the ${pendingDeanApprovals.length} existing pending course(s) as well?`);
      if (approveExisting && pendingDeanApprovals.length > 0) {
        setIsProcessing(true);
        setTimeout(async () => {
          let approvedCount = 0;
          for (const course of pendingDeanApprovals) {
            try {
              AppState.updateCourseDetailDeanStatus(course.id, "approved");
              approvedCount++;
              await new Promise(resolve => setTimeout(resolve, 50));
            } catch (error) {
              console.error(`Error approving course ${course.subjectName}:`, error);
            }
          }
          window.dispatchEvent(new Event('storage'));
          setRefresh(r => r + 1);
          setIsProcessing(false);
          alert(`✅ Auto-approved ${approvedCount} existing course(s)!\nAuto-Approve Mode is now ON for future submissions.`);
        }, 100);
      } else {
        alert("Auto-Approve Mode is now ON for future submissions. Existing pending courses remain for manual review.");
      }
    }
  };
  
  const handleDisableAutoApprove = () => {
    setAutoApproveMode(false);
    setAutoApproveAllMode(false);
    alert("Auto-Approve Mode is now OFF. Course details will require manual approval.");
  };
  
  // Auto-approve new submissions when mode is on
  useEffect(() => {
    if ((autoApproveMode || autoApproveAllMode) && pendingDeanApprovals.length > 0 && !isProcessing) {
      const timeout = setTimeout(async () => {
        let approvedCount = 0;
        for (const course of pendingDeanApprovals) {
          try {
            AppState.updateCourseDetailDeanStatus(course.id, "approved");
            approvedCount++;
            await new Promise(resolve => setTimeout(resolve, 50));
          } catch (error) {
            console.error(`Error auto-approving course ${course.subjectName}:`, error);
          }
        }
        if (approvedCount > 0) {
          window.dispatchEvent(new Event('storage'));
          setRefresh(r => r + 1);
        }
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [pendingDeanApprovals, autoApproveMode, autoApproveAllMode]);

  const handleGenerateTimetable = async ({ config, filters }) => {
    setGenerating(true);
    try {
      setGeneratedTimetables(null);
      setLastFilters(null);
      const result = await AppState.generateTimetableForFilters(filters, config);
      if (result && result.length > 0) {
        setGeneratedTimetables(result);
        setLastFilters(filters);
        uiSuccess("Timetable generated successfully!");
        setRefresh(r => r + 1);
      } else {
        uiWarning("No timetable slots generated. Check console for details.");
      }
    } catch (error) {
      console.error("Error generating timetable:", error);
      uiError("Error generating timetable: " + error.message);
    } finally {
      setGenerating(false);
      setShowConfigModal(false);
    }
  };

  const renderTimetables = (timetableSlots, filters) => {
    if (!timetableSlots || timetableSlots.length === 0) return null;

    if (filters.course !== "all" && filters.semester !== "all" && filters.section !== "all") {
      const scopedSlots = timetableSlots.filter(slot =>
        slot.course === filters.course &&
        String(slot.semester) === String(filters.semester) &&
        String(slot.section) === String(filters.section)
      );

      return (
        <WeeklyTimetableView
          schedule={scopedSlots}
          title={`${filters.course} Sem ${filters.semester} Sec ${filters.section}`}
        />
      );
    }

    const groups = {};
    for (const slot of timetableSlots) {
      const key = `${slot.course}_${slot.semester}_${slot.section}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(slot);
    }

    return Object.entries(groups).map(([key, slots]) => {
      const [course, semester, section] = key.split('_');
      return (
        <div key={key} style={{ marginBottom: 32 }}>
          <WeeklyTimetableView
            schedule={slots}
            title={`${course} - Semester ${semester} - Section ${section}`}
          />
        </div>
      );
    });
  };

  const getSummaryCourses = () => {
    if (selectedSummary === "approved") {
      return AppState.courseDetails.filter((c) => c.deanStatus === "approved");
    }
    if (selectedSummary === "total") {
      return AppState.courseDetails;
    }
    return AppState.courseDetails.filter((c) => c.deanStatus === "pending");
  };

  const summaryCourses = getSummaryCourses();
  const summaryTitle =
    selectedSummary === "approved"
      ? "Approved Courses"
      : selectedSummary === "total"
        ? "All Courses"
        : "Pending Approval";

  const summaryCardStyle = (type) => ({
    cursor: "pointer",
    border: selectedSummary === type ? `2px solid ${C.accent.blue}` : `1px solid ${C.border}`,
    background: selectedSummary === type ? C.cardHover : C.surface,
  });
  const completionEvents = AppState.getPendingSyllabusCompletionEvents();

  const toggleCompletionEvent = (eventKey) => {
    setSelectedCompletionEvents((prev) => ({ ...prev, [eventKey]: !prev[eventKey] }));
  };

  const handleRemoveCompletedAndRegenerate = () => {
    const selectedKeys = Object.entries(selectedCompletionEvents)
      .filter(([, checked]) => checked)
      .map(([key]) => key);
    if (selectedKeys.length === 0) {
      uiWarning("Select at least one completed subject.");
      return;
    }
    const result = AppState.removeCompletedSubjectsAndRegenerate(selectedKeys);
    if (result.ok) uiSuccess(result.message);
    else uiError(result.message);
    if (result.ok) {
      setSelectedCompletionEvents({});
      setRefresh((r) => r + 1);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <TimetableConfigModal
        isOpen={showConfigModal}
        onClose={() => setShowConfigModal(false)}
        onGenerate={handleGenerateTimetable}
      />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <Title>Course Details Approval (Dean)</Title>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {autoApproveAllMode ? (
            <Button onClick={handleDisableAutoApprove} variant="danger" size="sm">
              🔴 Disable Complete Auto-Approve
            </Button>
          ) : autoApproveMode ? (
            <>
              <Button onClick={handleDisableAutoApprove} variant="danger" size="sm">
                🔴 Disable Auto-Approve
              </Button>
              <Button 
                onClick={handleEnableAutoApproveAll} 
                variant="primary" 
                size="sm"
              >
                🚀 Enable Complete Auto-Approve
              </Button>
            </>
          ) : (
            <>
              <Button onClick={handleEnableAutoApprove} variant="warning" size="sm">
                🟡 Enable Auto-Approve Mode
              </Button>
              <Button 
                onClick={handleEnableAutoApproveAll} 
                variant="primary" 
                size="sm"
                disabled={pendingDeanApprovals.length === 0}
              >
                🚀 Complete Auto-Approve ({pendingDeanApprovals.length})
              </Button>
            </>
          )}
          {!autoApproveAllMode && (
            <Button 
              onClick={handleAutoApproveAll} 
              variant="success" 
              size="sm"
              disabled={isProcessing || pendingDeanApprovals.length === 0 || autoApproveMode}
            >
              {isProcessing ? "Processing..." : `⚡ Auto-Approve All (${pendingDeanApprovals.length})`}
            </Button>
          )}
          {totalCourses > 0 && allCoursesApproved && (
            <Button onClick={() => setShowConfigModal(true)} variant="success" disabled={generating} size="lg">
              {generating ? "⏳ Generating..." : "⚙️ Configure & Generate Timetable"}
            </Button>
          )}
        </div>
      </div>

      {autoApproveAllMode && (
        <div style={{ 
          padding: 12, 
          background: C.accent.blueBg, 
          borderRadius: 8,
          borderLeft: `4px solid ${C.accent.blue}`,
          marginBottom: 8
        }}>
          <p style={{ color: C.accent.blue, margin: 0, fontWeight: 600 }}>
            🚀 COMPLETE AUTO-APPROVE MODE is ACTIVE
          </p>
          <p style={{ color: C.text.secondary, fontSize: 12, marginTop: 4 }}>
            ✅ All existing course details have been approved
            <br />✅ ALL future course detail submissions will be automatically approved instantly
            <br />✅ No manual approval required
            <br />Click "Disable Complete Auto-Approve" to return to manual approval mode.
          </p>
        </div>
      )}
      
      {autoApproveMode && !autoApproveAllMode && (
        <div style={{ 
          padding: 12, 
          background: C.accent.greenBg, 
          borderRadius: 8,
          borderLeft: `4px solid ${C.accent.green}`,
          marginBottom: 8
        }}>
          <p style={{ color: C.accent.green, margin: 0, fontWeight: 600 }}>
            🤖 Auto-Approve Mode is ACTIVE
          </p>
          <p style={{ color: C.text.secondary, fontSize: 12, marginTop: 4 }}>
            All future course detail submissions will be automatically approved without manual review.
            Click "Enable Complete Auto-Approve" to approve existing pending as well.
          </p>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        <Card padding="20px" style={summaryCardStyle("pending")} onClick={() => setSelectedSummary("pending")}>
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Pending Approval</p>
          <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingDeanApprovals.length}</p>
          {(autoApproveMode || autoApproveAllMode) && pendingDeanApprovals.length > 0 && (
            <p style={{ color: C.accent.green, fontSize: 11, marginTop: 4 }}>
              {autoApproveAllMode ? "Complete auto-approving..." : "Auto-approving..."}
            </p>
          )}
        </Card>
        <Card padding="20px" style={summaryCardStyle("approved")} onClick={() => setSelectedSummary("approved")}>
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Approved Courses</p>
          <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{approvedCourses.length}</p>
        </Card>
        <Card padding="20px" style={summaryCardStyle("total")} onClick={() => setSelectedSummary("total")}>
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Total Courses</p>
          <p style={{ color: C.accent.blue, fontSize: 32, fontWeight: 700 }}>{totalCourses}</p>
        </Card>
      </div>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
          <Title level={4}>{summaryTitle}</Title>
          <Badge variant="primary">{summaryCourses.length} course(s)</Badge>
        </div>
        {summaryCourses.length === 0 ? (
          <p style={{ color: C.text.tertiary }}>No courses to show in this category.</p>
        ) : (
          summaryCourses.map(course => {
          const faculty = AppState.faculty.find(f => f.id === course.facultyId);
          const isAutoApproving = (autoApproveMode || autoApproveAllMode) && course.deanStatus === "pending";
          return (
            <div key={course.id} style={{ marginBottom: 12, padding: 12, background: isAutoApproving ? C.accent.greenBg : C.cardHover, borderRadius: 10, border: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: faculty ? `${faculty.color}20` : C.accent.blueBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: faculty?.color || C.accent.blue,
                    fontWeight: 700,
                    fontSize: 18,
                  }}>
                    {faculty?.avatar || "?"}
                  </div>
                  <div>
                    <p style={{ color: C.text.primary, fontWeight: 600, fontSize: 16 }}>{faculty?.name || "Unknown Faculty"}</p>
                    <p style={{ color: C.accent.blue, fontSize: 14 }}>{course.subjectName} ({course.subjectCode})</p>
                    <p style={{ color: C.text.tertiary, fontSize: 12 }}>
                      {course.course} Semester {course.semester} | {faculty?.designation || "Faculty"} | Role: Faculty
                    </p>
                  </div>
                </div>
                <Badge variant={course.deanStatus === "approved" ? "success" : "warning"}>
                  {course.deanStatus === "approved" ? "Approved" : isAutoApproving ? "Auto-approving..." : "Pending Approval"}
                </Badge>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 12, marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
                <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Credits</span><br /><span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.credits}</span></div>
                <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Modules</span><br /><span style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{course.modules}</span></div>
                <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Theory Classes</span><br /><span style={{ color: C.accent.blue, fontSize: 18, fontWeight: 600 }}>{course.theoryClassesPerWeek}/week</span></div>
                <div><span style={{ color: C.text.tertiary, fontSize: 11 }}>Lab Periods</span><br /><span style={{ color: C.accent.green, fontSize: 18, fontWeight: 600 }}>{course.labPeriodsPerWeek}/week</span></div>
              </div>

              <div style={{ marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
                <p style={{ color: C.accent.gold, fontSize: 14 }}>Total Weekly Classes per Section: <strong>{course.totalWeeklyClasses}</strong></p>
                <p style={{ color: C.accent.gold, fontSize: 14 }}>Total Sessions (3 sections): <strong>{course.totalWeeklyClasses * 3}</strong></p>
              </div>

              {course.deanStatus !== "approved" && !isAutoApproving && (
                <div style={{ display: "flex", gap: 12 }}>
                  <Button onClick={() => handleApprove(course.id)} variant="success" fullWidth>
                    ✓ Approve Course
                  </Button>
                  <Button onClick={() => handleReject(course.id)} variant="danger" fullWidth>
                    ✗ Reject Course
                  </Button>
                </div>
              )}
              {isAutoApproving && (
                <div style={{ textAlign: "center", marginTop: 8 }}>
                  <p style={{ color: C.accent.green, fontSize: 11 }}>
                    {autoApproveAllMode ? "Complete auto-approving..." : "Auto-approving..."}
                  </p>
                </div>
              )}
            </div>
          );
          })
        )}
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
          <Title level={4}>Completed Syllabus Subjects</Title>
          <Badge variant="warning">{completionEvents.length} pending action</Badge>
        </div>
        {completionEvents.length === 0 ? (
          <p style={{ color: C.text.tertiary }}>No completed-subject actions pending.</p>
        ) : (
          <>
            {completionEvents.map((event) => (
              <div key={event.eventKey} style={{ marginBottom: 10, padding: 10, background: C.cardHover, borderRadius: 8 }}>
                <label style={{ display: "flex", gap: 10, alignItems: "flex-start", color: C.text.primary, cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={!!selectedCompletionEvents[event.eventKey]}
                    onChange={() => toggleCompletionEvent(event.eventKey)}
                  />
                  <div>
                    <div style={{ fontWeight: 600 }}>{event.subjectName}</div>
                    <div style={{ fontSize: 12, color: C.text.tertiary }}>
                      {event.course} Sem {event.semester} Sec {event.section} | Faculty: {event.facultyNames}
                    </div>
                    <div style={{ fontSize: 12, color: C.text.secondary }}>{event.summary}</div>
                  </div>
                </label>
              </div>
            ))}
            <Button variant="danger" onClick={handleRemoveCompletedAndRegenerate}>
              Remove Selected Subjects & Regenerate Timetable
            </Button>
          </>
        )}
      </Card>

      {generatedTimetables && lastFilters && (
        <div style={{ marginTop: 24 }}>
          {renderTimetables(generatedTimetables, lastFilters)}
        </div>
      )}
    </div>
  );
}