// // src/components/director/DirectorCourseLeadAssignment.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Select, Badge } from "../common";
// import { AppState } from "../../AppState";
// import { saveToStorage, loadFromStorage, STORAGE_KEYS } from "../../utils/storage";
// import { COURSES } from "../../data/mockData";
// import { C } from "../../styles/theme";

// export function DirectorCourseLeadAssignment({ onRefresh }) {
//   const [courseLeads, setCourseLeads] = useState({});
//   const [facultyList, setFacultyList] = useState([]);
//   const [selectedCourse, setSelectedCourse] = useState("BTech");
//   const [selectedFaculty, setSelectedFaculty] = useState("");
//   const [refresh, setRefresh] = useState(0);

//   useEffect(() => {
//     loadData();
//   }, [refresh]);

//   const loadData = () => {
//     const savedCourseLeads = loadFromStorage(STORAGE_KEYS.COURSE_LEADS, {});
//     setCourseLeads(savedCourseLeads);
//     setFacultyList(AppState.faculty);
//   };

//   const handleAssign = () => {
//     if (!selectedFaculty) {
//       alert("Please select a faculty member");
//       return;
//     }

//     const updatedCourseLeads = { ...courseLeads };
//     updatedCourseLeads[selectedCourse] = {
//       facultyId: parseInt(selectedFaculty),
//       facultyName: AppState.faculty.find(f => f.id === parseInt(selectedFaculty))?.name,
//       assignedDate: new Date().toISOString()
//     };

//     setCourseLeads(updatedCourseLeads);
//     saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
//     window.dispatchEvent(new Event('storage'));
//     alert(`Course Lead assigned successfully for ${selectedCourse}`);
//     setSelectedFaculty("");
//     if (onRefresh) onRefresh();
//   };

//   const handleRemove = (course) => {
//     if (confirm(`Remove course lead for ${course}?`)) {
//       const updatedCourseLeads = { ...courseLeads };
//       delete updatedCourseLeads[course];
//       setCourseLeads(updatedCourseLeads);
//       saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
//       window.dispatchEvent(new Event('storage'));
//       alert(`Course Lead removed for ${course}`);
//       if (onRefresh) onRefresh();
//     }
//   };

//   const getCurrentLead = () => {
//     return courseLeads[selectedCourse];
//   };

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <Title>Course Lead Assignment</Title>

//       <Card>
//         <Title level={4}>Assign Course Lead</Title>
        
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
//           <Select
//             label="Course"
//             value={selectedCourse}
//             onChange={e => setSelectedCourse(e.target.value)}
//             options={COURSES.map(c => ({ value: c, label: c }))}
//           />
          
//           <Select
//             label="Select Faculty"
//             value={selectedFaculty}
//             onChange={e => setSelectedFaculty(e.target.value)}
//             options={[
//               { value: "", label: "-- Select Faculty --" },
//               ...facultyList.map(f => ({ 
//                 value: f.id, 
//                 label: `${f.name} (${f.designation}) - ${f.course}` 
//               }))
//             ]}
//           />
//         </div>
        
//         {getCurrentLead() && (
//           <div style={{ marginTop: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
//             <p style={{ color: C.accent.blue, margin: 0 }}>
//               <strong>Currently Assigned:</strong> {getCurrentLead().facultyName}
//               <br />
//               <small>Assigned on: {new Date(getCurrentLead().assignedDate).toLocaleDateString()}</small>
//             </p>
//           </div>
//         )}
        
//         <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
//           <Button onClick={handleAssign} variant="success" disabled={!selectedFaculty}>
//             Assign Course Lead
//           </Button>
//           {getCurrentLead() && (
//             <Button onClick={() => handleRemove(selectedCourse)} variant="danger">
//               Remove Assignment
//             </Button>
//           )}
//         </div>
//       </Card>

//       <Card>
//         <Title level={4}>Current Course Lead Assignments</Title>
//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Course</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Course Lead</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Assigned Date</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {COURSES.map(course => {
//                 const lead = courseLeads[course];
//                 return (
//                   <tr key={course} style={{ borderBottom: `1px solid ${C.border}` }}>
//                     <td style={{ padding: 12 }}>{course}</td>
//                     <td style={{ padding: 12 }}>
//                       {lead ? (
//                         <Badge variant="success">{lead.facultyName}</Badge>
//                       ) : (
//                         <Badge variant="warning">Not Assigned</Badge>
//                       )}
//                     </td>
//                     <td style={{ padding: 12 }}>
//                       {lead ? new Date(lead.assignedDate).toLocaleDateString() : "-"}
//                     </td>
//                     <td style={{ padding: 12 }}>
//                       {lead && (
//                         <Button 
//                           onClick={() => handleRemove(course)} 
//                           variant="danger" 
//                           size="sm"
//                         >
//                           Remove
//                         </Button>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </Card>
//     </div>
//   );
// }

// // src/components/director/DirectorCourseLeadAssignment.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Select, Badge } from "../common";
// import { AppState } from "../../AppState";
// import { saveToStorage, loadFromStorage, STORAGE_KEYS } from "../../utils/storage";
// import { COURSES, SEMESTERS } from "../../data/mockData";
// import { C } from "../../styles/theme";

// export function DirectorCourseLeadAssignment({ onRefresh }) {
//   const [courseLeads, setCourseLeads] = useState({});
//   const [facultyList, setFacultyList] = useState([]);
//   const [availableSubjects, setAvailableSubjects] = useState([]);
//   const [selectedCourse, setSelectedCourse] = useState("BTech");
//   const [selectedSemester, setSelectedSemester] = useState(1);
//   const [selectedSubject, setSelectedSubject] = useState("");
//   const [selectedFaculty, setSelectedFaculty] = useState("");
//   const [refresh, setRefresh] = useState(0);

//   useEffect(() => {
//     loadData();
//   }, [refresh, selectedCourse, selectedSemester]);

//   const loadData = () => {
//     const savedCourseLeads = loadFromStorage(STORAGE_KEYS.COURSE_LEADS, {});
//     setCourseLeads(savedCourseLeads);
//     setFacultyList(AppState.faculty);
    
//     // Load approved subjects based on selected course and semester
//     const subjects = AppState.subjects.filter(s => 
//       s.course === selectedCourse && 
//       s.semester === selectedSemester &&
//       s.approvalStatus === "approved"
//     );
//     setAvailableSubjects(subjects);
//   };

//   const handleAssign = () => {
//     if (!selectedFaculty) {
//       alert("Please select a faculty member");
//       return;
//     }

//     if (!selectedSubject) {
//       alert("Please select a subject");
//       return;
//     }

//     const selectedSubjectData = availableSubjects.find(s => s.id === selectedSubject);
    
//     const updatedCourseLeads = { ...courseLeads };
//     const subjectKey = `${selectedCourse}_${selectedSemester}_${selectedSubject}`;
    
//     updatedCourseLeads[subjectKey] = {
//       subjectId: selectedSubject,
//       subjectCode: selectedSubjectData.code,
//       subjectName: selectedSubjectData.name,
//       course: selectedCourse,
//       semester: selectedSemester,
//       facultyId: parseInt(selectedFaculty),
//       facultyName: AppState.faculty.find(f => f.id === parseInt(selectedFaculty))?.name,
//       assignedDate: new Date().toISOString(),
//       subjectType: selectedSubjectData.subjectType,
//       credits: selectedSubjectData.credits
//     };

//     setCourseLeads(updatedCourseLeads);
//     saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
//     window.dispatchEvent(new Event('storage'));
//     alert(`Subject Lead assigned successfully for ${selectedSubjectData.name}`);
//     setSelectedFaculty("");
//     setSelectedSubject("");
//     if (onRefresh) onRefresh();
//   };

//   const handleRemove = (subjectKey) => {
//     const subjectLead = courseLeads[subjectKey];
//     if (confirm(`Remove subject lead for ${subjectLead.subjectName}?`)) {
//       const updatedCourseLeads = { ...courseLeads };
//       delete updatedCourseLeads[subjectKey];
//       setCourseLeads(updatedCourseLeads);
//       saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
//       window.dispatchEvent(new Event('storage'));
//       alert(`Subject Lead removed for ${subjectLead.subjectName}`);
//       if (onRefresh) onRefresh();
//     }
//   };

//   const getCurrentLead = () => {
//     if (!selectedSubject) return null;
//     const subjectKey = `${selectedCourse}_${selectedSemester}_${selectedSubject}`;
//     return courseLeads[subjectKey];
//   };

//   // Group subjects by semester for display
//   const getSubjectsBySemester = () => {
//     const grouped = {};
//     COURSES.forEach(course => {
//       grouped[course] = {};
//       SEMESTERS.forEach(semester => {
//         grouped[course][semester] = AppState.subjects.filter(s => 
//           s.course === course && 
//           s.semester === semester &&
//           s.approvalStatus === "approved"
//         );
//       });
//     });
//     return grouped;
//   };

//   const subjectsBySemester = getSubjectsBySemester();

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <Title>Subject Lead Assignment</Title>

//       <Card>
//         <Title level={4}>Assign Subject Lead</Title>
//         <p style={{ color: C.text.secondary, fontSize: 13, marginBottom: 16 }}>
//           Assign faculty members as leads for specific subjects approved by the Dean
//         </p>
        
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
//           <Select
//             label="Course"
//             value={selectedCourse}
//             onChange={e => {
//               setSelectedCourse(e.target.value);
//               setSelectedSubject("");
//             }}
//             options={COURSES.map(c => ({ value: c, label: c }))}
//           />
          
//           <Select
//             label="Semester"
//             value={selectedSemester}
//             onChange={e => {
//               setSelectedSemester(parseInt(e.target.value));
//               setSelectedSubject("");
//             }}
//             options={SEMESTERS.map(s => ({ value: s, label: `Semester ${s}` }))}
//           />

//           <Select
//             label="Select Subject"
//             value={selectedSubject}
//             onChange={e => setSelectedSubject(e.target.value)}
//             options={[
//               { value: "", label: "-- Select Subject --" },
//               ...availableSubjects.map(s => ({ 
//                 value: s.id, 
//                 label: `${s.name} (${s.code}) - ${s.subjectType} | ${s.credits} credits` 
//               }))
//             ]}
//           />
          
//           <Select
//             label="Select Faculty Lead"
//             value={selectedFaculty}
//             onChange={e => setSelectedFaculty(e.target.value)}
//             options={[
//               { value: "", label: "-- Select Faculty --" },
//               ...facultyList
//                 .filter(f => f.course === selectedCourse || f.course === "All")
//                 .map(f => ({ 
//                   value: f.id, 
//                   label: `${f.name} (${f.designation})` 
//                 }))
//             ]}
//           />
//         </div>
        
//         {getCurrentLead() && (
//           <div style={{ marginTop: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
//             <p style={{ color: C.accent.blue, margin: 0 }}>
//               <strong>Currently Assigned:</strong> {getCurrentLead().facultyName}
//               <br />
//               <strong>Subject:</strong> {getCurrentLead().subjectName} ({getCurrentLead().subjectCode})
//               <br />
//               <strong>Type:</strong> {getCurrentLead().subjectType} | <strong>Credits:</strong> {getCurrentLead().credits}
//               <br />
//               <small>Assigned on: {new Date(getCurrentLead().assignedDate).toLocaleDateString()}</small>
//             </p>
//           </div>
//         )}
        
//         <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
//           <Button 
//             onClick={handleAssign} 
//             variant="success" 
//             disabled={!selectedFaculty || !selectedSubject}
//           >
//             Assign Subject Lead
//           </Button>
//           {getCurrentLead() && (
//             <Button onClick={() => handleRemove(`${selectedCourse}_${selectedSemester}_${selectedSubject}`)} variant="danger">
//               Remove Assignment
//             </Button>
//           )}
//         </div>
//       </Card>

//       <Card>
//         <Title level={4}>Current Subject Lead Assignments</Title>
//         <div style={{ overflowX: "auto" }}>
//           <table>
//             <thead>
//               <tr>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Course</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Semester</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Code</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Name</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Type</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Credits</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Lead</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Assigned Date</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {COURSES.map(course => (
//                 SEMESTERS.map(semester => (
//                   subjectsBySemester[course]?.[semester]?.map(subject => {
//                     const subjectKey = `${course}_${semester}_${subject.id}`;
//                     const lead = courseLeads[subjectKey];
//                     return (
//                       <tr key={subjectKey} style={{ borderBottom: `1px solid ${C.border}` }}>
//                         <td style={{ padding: 12 }}>{course}</td>
//                         <td style={{ padding: 12 }}>{semester}</td>
//                         <td style={{ padding: 12 }}>{subject.code}</td>
//                         <td style={{ padding: 12 }}>{subject.name}</td>
//                         <td style={{ padding: 12 }}>
//                           <Badge variant={subject.subjectType === "Core" ? "success" : subject.subjectType === "Major" ? "primary" : "warning"}>
//                             {subject.subjectType}
//                           </Badge>
//                         </td>
//                         <td style={{ padding: 12 }}>{subject.credits}</td>
//                         <td style={{ padding: 12 }}>
//                           {lead ? (
//                             <Badge variant="success">{lead.facultyName}</Badge>
//                           ) : (
//                             <Badge variant="warning">Not Assigned</Badge>
//                           )}
//                         </td>
//                         <td style={{ padding: 12 }}>
//                           {lead ? new Date(lead.assignedDate).toLocaleDateString() : "-"}
//                         </td>
//                         <td style={{ padding: 12 }}>
//                           {lead && (
//                             <Button 
//                               onClick={() => handleRemove(subjectKey)} 
//                               variant="danger" 
//                               size="sm"
//                             >
//                               Remove
//                             </Button>
//                           )}
//                         </td>
//                       </tr>
//                     );
//                   })
//                 ))
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </Card>

//       <Card>
//         <Title level={4}>Summary Statistics</Title>
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
//           <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
//             <h3 style={{ margin: 0, color: C.primary }}>
//               {Object.keys(courseLeads).length}
//             </h3>
//             <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
//               Total Subject Leads Assigned
//             </p>
//           </div>
//           <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
//             <h3 style={{ margin: 0, color: C.primary }}>
//               {AppState.subjects.filter(s => s.approvalStatus === "approved").length}
//             </h3>
//             <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
//               Total Approved Subjects
//             </p>
//           </div>
//           <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
//             <h3 style={{ margin: 0, color: C.primary }}>
//               {new Set(Object.values(courseLeads).map(lead => lead.facultyId)).size}
//             </h3>
//             <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
//               Unique Faculty Leads
//             </p>
//           </div>
//         </div>
//       </Card>
//     </div>
//   );
// }

// // src/components/director/DirectorCourseLeadAssignment.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Select, Badge } from "../common";
// import { AppState } from "../../AppState";
// import { saveToStorage, loadFromStorage, STORAGE_KEYS } from "../../utils/storage";
// import { COURSES, SEMESTERS, DEFAULT_SUBJECTS } from "../../data/mockData";
// import { C } from "../../styles/theme";

// export function DirectorCourseLeadAssignment({ onRefresh }) {
//   const [courseLeads, setCourseLeads] = useState({});
//   const [facultyList, setFacultyList] = useState([]);
//   const [availableSubjects, setAvailableSubjects] = useState([]);
//   const [selectedCourse, setSelectedCourse] = useState("BTech");
//   const [selectedSemester, setSelectedSemester] = useState(4); // Set to 4 by default
//   const [selectedSubject, setSelectedSubject] = useState("");
//   const [selectedFaculty, setSelectedFaculty] = useState("");
//   const [refresh, setRefresh] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadData();
//   }, [refresh, selectedCourse, selectedSemester]);

//   const loadData = () => {
//     setLoading(true);
//     try {
//       const savedCourseLeads = loadFromStorage(STORAGE_KEYS.COURSE_LEADS, {});
//       setCourseLeads(savedCourseLeads);
//       setFacultyList(AppState.faculty || []);
      
//       // Get subjects from AppState.subjects or fallback to DEFAULT_SUBJECTS
//       let subjectsList = AppState.subjects || [];
      
//       // If AppState.subjects is empty, use DEFAULT_SUBJECTS
//       if (subjectsList.length === 0 && DEFAULT_SUBJECTS.length > 0) {
//         console.log("Loading subjects from DEFAULT_SUBJECTS");
//         subjectsList = DEFAULT_SUBJECTS;
//         // Also update AppState for consistency
//         AppState.subjects = DEFAULT_SUBJECTS;
//         saveToStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
//       }
      
//       // Filter subjects based on selected course and semester
//       const subjects = subjectsList.filter(s => 
//         s.course === selectedCourse && 
//         s.semester === selectedSemester &&
//         s.approvalStatus === "approved"
//       );
      
//       console.log(`Found ${subjects.length} subjects for ${selectedCourse} Semester ${selectedSemester}:`, subjects);
//       setAvailableSubjects(subjects);
//     } catch (error) {
//       console.error("Error loading data:", error);
//       setAvailableSubjects([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAssign = () => {
//     if (!selectedFaculty) {
//       alert("Please select a faculty member");
//       return;
//     }

//     if (!selectedSubject) {
//       alert("Please select a subject");
//       return;
//     }

//     const selectedSubjectData = availableSubjects.find(s => s.id === selectedSubject);
    
//     const updatedCourseLeads = { ...courseLeads };
//     const subjectKey = `${selectedCourse}_${selectedSemester}_${selectedSubject}`;
    
//     updatedCourseLeads[subjectKey] = {
//       subjectId: selectedSubject,
//       subjectCode: selectedSubjectData.code,
//       subjectName: selectedSubjectData.name,
//       course: selectedCourse,
//       semester: selectedSemester,
//       facultyId: parseInt(selectedFaculty),
//       facultyName: AppState.faculty?.find(f => f.id === parseInt(selectedFaculty))?.name,
//       assignedDate: new Date().toISOString(),
//       subjectType: selectedSubjectData.subjectType,
//       credits: selectedSubjectData.credits
//     };

//     setCourseLeads(updatedCourseLeads);
//     saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
//     window.dispatchEvent(new Event('storage'));
//     alert(`Subject Lead assigned successfully for ${selectedSubjectData.name}`);
//     setSelectedFaculty("");
//     setSelectedSubject("");
//     if (onRefresh) onRefresh();
//   };

//   const handleRemove = (subjectKey) => {
//     const subjectLead = courseLeads[subjectKey];
//     if (confirm(`Remove subject lead for ${subjectLead.subjectName}?`)) {
//       const updatedCourseLeads = { ...courseLeads };
//       delete updatedCourseLeads[subjectKey];
//       setCourseLeads(updatedCourseLeads);
//       saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
//       window.dispatchEvent(new Event('storage'));
//       alert(`Subject Lead removed for ${subjectLead.subjectName}`);
//       if (onRefresh) onRefresh();
//     }
//   };

//   const getCurrentLead = () => {
//     if (!selectedSubject) return null;
//     const subjectKey = `${selectedCourse}_${selectedSemester}_${selectedSubject}`;
//     return courseLeads[subjectKey];
//   };

//   // Get subjects by semester for display (only semester 4)
//   const getSubjectsBySemester = () => {
//     const grouped = {};
//     const subjectsList = (AppState.subjects && AppState.subjects.length > 0) ? AppState.subjects : DEFAULT_SUBJECTS;
    
//     COURSES.forEach(course => {
//       grouped[course] = {};
//       // Only show semester 4 for BTech, and semester 1-2 for others (if they have subjects)
//       const semestersToShow = course === "BTech" ? [4] : SEMESTERS;
      
//       semestersToShow.forEach(semester => {
//         grouped[course][semester] = subjectsList.filter(s => 
//           s.course === course && 
//           s.semester === semester &&
//           s.approvalStatus === "approved"
//         );
//       });
//     });
//     return grouped;
//   };

//   const subjectsBySemester = getSubjectsBySemester();

//   if (loading) {
//     return (
//       <Card>
//         <div style={{ textAlign: "center", padding: 40 }}>
//           <p>Loading subjects...</p>
//         </div>
//       </Card>
//     );
//   }

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <Title>Subject Lead Assignment (Semester 4)</Title>

//       <Card>
//         <Title level={4}>Assign Subject Lead</Title>
//         <p style={{ color: C.text.secondary, fontSize: 13, marginBottom: 16 }}>
//           Assign faculty members as leads for specific subjects approved by the Dean
//         </p>
        
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
//           <Select
//             label="Course"
//             value={selectedCourse}
//             onChange={e => {
//               setSelectedCourse(e.target.value);
//               setSelectedSubject("");
//               // Reset semester to 4 for BTech, or 1 for others
//               if (e.target.value === "BTech") {
//                 setSelectedSemester(4);
//               } else {
//                 setSelectedSemester(1);
//               }
//             }}
//             options={COURSES.map(c => ({ value: c, label: c }))}
//           />
          
//           <Select
//             label="Semester"
//             value={selectedSemester}
//             onChange={e => {
//               setSelectedSemester(parseInt(e.target.value));
//               setSelectedSubject("");
//             }}
//             options={selectedCourse === "BTech" 
//               ? [{ value: 4, label: "Semester 4" }]
//               : SEMESTERS.map(s => ({ value: s, label: `Semester ${s}` }))
//             }
//           />

//           <Select
//             label="Select Subject"
//             value={selectedSubject}
//             onChange={e => setSelectedSubject(e.target.value)}
//             options={[
//               { value: "", label: "-- Select Subject --" },
//               ...availableSubjects.map(s => ({ 
//                 value: s.id, 
//                 label: `${s.name} (${s.code}) - ${s.subjectType} | ${s.credits} credits` 
//               }))
//             ]}
//           />
          
//           <Select
//             label="Select Faculty Lead"
//             value={selectedFaculty}
//             onChange={e => setSelectedFaculty(e.target.value)}
//             options={[
//               { value: "", label: "-- Select Faculty --" },
//               ...facultyList
//                 .filter(f => f.course === selectedCourse || f.course === "All")
//                 .map(f => ({ 
//                   value: f.id, 
//                   label: `${f.name} (${f.designation})` 
//                 }))
//             ]}
//           />
//         </div>
        
//         {availableSubjects.length === 0 && !loading && (
//           <div style={{ marginTop: 16, padding: 12, background: C.accent.redBg, borderRadius: 8 }}>
//             <p style={{ color: C.accent.red, margin: 0 }}>
//               ⚠️ No approved subjects found for {selectedCourse} Semester {selectedSemester}.
//               Please check if subjects are properly configured.
//             </p>
//           </div>
//         )}
        
//         {getCurrentLead() && (
//           <div style={{ marginTop: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
//             <p style={{ color: C.accent.blue, margin: 0 }}>
//               <strong>Currently Assigned:</strong> {getCurrentLead().facultyName}
//               <br />
//               <strong>Subject:</strong> {getCurrentLead().subjectName} ({getCurrentLead().subjectCode})
//               <br />
//               <strong>Type:</strong> {getCurrentLead().subjectType} | <strong>Credits:</strong> {getCurrentLead().credits}
//               <br />
//               <small>Assigned on: {new Date(getCurrentLead().assignedDate).toLocaleDateString()}</small>
//             </p>
//           </div>
//         )}
        
//         <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
//           <Button 
//             onClick={handleAssign} 
//             variant="success" 
//             disabled={!selectedFaculty || !selectedSubject || availableSubjects.length === 0}
//           >
//             Assign Subject Lead
//           </Button>
//           {getCurrentLead() && (
//             <Button onClick={() => handleRemove(`${selectedCourse}_${selectedSemester}_${selectedSubject}`)} variant="danger">
//               Remove Assignment
//             </Button>
//           )}
//         </div>
//       </Card>

//       <Card>
//         <Title level={4}>Current Subject Lead Assignments - Semester 4 (BTech)</Title>
//         <div style={{ overflowX: "auto", maxHeight: 500, overflowY: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead style={{ position: "sticky", top: 0, background: C.surface, zIndex: 1 }}>
//               <tr>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Course</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Semester</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Code</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Name</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Type</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Credits</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Lead</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Assigned Date</th>
//                 <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {COURSES.map(course => {
//                 const semesters = course === "BTech" ? [4] : SEMESTERS;
//                 return semesters.map(semester => {
//                   const subjects = subjectsBySemester[course]?.[semester] || [];
//                   if (subjects.length === 0) return null;
                  
//                   return subjects.map(subject => {
//                     const subjectKey = `${course}_${semester}_${subject.id}`;
//                     const lead = courseLeads[subjectKey];
//                     return (
//                       <tr key={subjectKey} style={{ borderBottom: `1px solid ${C.border}` }}>
//                         <td style={{ padding: 12 }}>{course}</td>
//                         <td style={{ padding: 12 }}>{semester}</td>
//                         <td style={{ padding: 12, color: C.accent.blue, fontWeight: 500 }}>{subject.code}</td>
//                         <td style={{ padding: 12, color: C.text.primary }}>{subject.name}</td>
//                         <td style={{ padding: 12 }}>
//                           <Badge variant={subject.subjectType === "Core" ? "success" : subject.subjectType === "Major" ? "primary" : "warning"}>
//                             {subject.subjectType}
//                           </Badge>
//                         </td>
//                         <td style={{ padding: 12 }}>{subject.credits}</td>
//                         <td style={{ padding: 12 }}>
//                           {lead ? (
//                             <Badge variant="success">{lead.facultyName}</Badge>
//                           ) : (
//                             <Badge variant="warning">Not Assigned</Badge>
//                           )}
//                         </td>
//                         <td style={{ padding: 12 }}>
//                           {lead ? new Date(lead.assignedDate).toLocaleDateString() : "-"}
//                         </td>
//                         <td style={{ padding: 12 }}>
//                           {lead && (
//                             <Button 
//                               onClick={() => handleRemove(subjectKey)} 
//                               variant="danger" 
//                               size="sm"
//                             >
//                               Remove
//                             </Button>
//                           )}
//                         </td>
//                       </tr>
//                     );
//                   });
//                 });
//               })}
//             </tbody>
//           </table>
//           {Object.values(subjectsBySemester).every(course => 
//             Object.values(course).every(semester => semester.length === 0)
//           ) && (
//             <p style={{ textAlign: "center", padding: 40, color: C.text.tertiary }}>
//               No subjects found for Semester 4. Please ensure subjects are properly configured.
//             </p>
//           )}
//         </div>
//       </Card>

//       <Card>
//         <Title level={4}>Summary Statistics</Title>
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
//           <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
//             <h3 style={{ margin: 0, color: C.primary }}>
//               {Object.keys(courseLeads).length}
//             </h3>
//             <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
//               Total Subject Leads Assigned
//             </p>
//           </div>
//           <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
//             <h3 style={{ margin: 0, color: C.primary }}>
//               {availableSubjects.length}
//             </h3>
//             <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
//               Available Subjects for Semester 4
//             </p>
//           </div>
//           <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
//             <h3 style={{ margin: 0, color: C.primary }}>
//               {new Set(Object.values(courseLeads).map(lead => lead.facultyId)).size}
//             </h3>
//             <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
//               Unique Faculty Leads
//             </p>
//           </div>
//         </div>
//       </Card>
//     </div>
//   );
// }

// src/components/director/DirectorCourseLeadAssignment.jsx
import { useState, useEffect } from "react";
import { Card, Title, Button, Select, Badge } from "../common";
import { AppState } from "../../AppState";
import { saveToStorage, loadFromStorage, STORAGE_KEYS } from "../../utils/storage";
import { COURSES, SEMESTERS, DEFAULT_SUBJECTS, SUBJECT_FACULTY_MAPPING } from "../../data/mockData";
import { C } from "../../styles/theme";

export function DirectorCourseLeadAssignment({ onRefresh }) {
  const [courseLeads, setCourseLeads] = useState({});
  const [facultyList, setFacultyList] = useState([]);
  const [availableSubjects, setAvailableSubjects] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("BTech");
  const [selectedSemester, setSelectedSemester] = useState(4);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [autoAssigning, setAutoAssigning] = useState(false);

  useEffect(() => {
    loadData();
  }, [refresh, selectedCourse, selectedSemester]);

  const loadData = () => {
    setLoading(true);
    try {
      const savedCourseLeads = loadFromStorage(STORAGE_KEYS.COURSE_LEADS, {});
      setCourseLeads(savedCourseLeads);
      setFacultyList(AppState.faculty || []);
      
      let subjectsList = AppState.subjects || [];
      
      if (subjectsList.length === 0 && DEFAULT_SUBJECTS.length > 0) {
        console.log("Loading subjects from DEFAULT_SUBJECTS");
        subjectsList = DEFAULT_SUBJECTS;
        AppState.subjects = DEFAULT_SUBJECTS;
        saveToStorage(STORAGE_KEYS.SUBJECTS, DEFAULT_SUBJECTS);
      }
      
      const subjects = subjectsList.filter(s => 
        s.course === selectedCourse && 
        s.semester === selectedSemester &&
        s.approvalStatus === "approved"
      );
      
      console.log(`Found ${subjects.length} subjects for ${selectedCourse} Semester ${selectedSemester}:`, subjects);
      setAvailableSubjects(subjects);
    } catch (error) {
      console.error("Error loading data:", error);
      setAvailableSubjects([]);
    } finally {
      setLoading(false);
    }
  };

  // Get faculty who teach a specific subject
  const getFacultyForSubject = (subjectName) => {
    const facultyIds = SUBJECT_FACULTY_MAPPING[subjectName] || [];
    return facultyList.filter(f => facultyIds.includes(f.id));
  };

  // Auto-assign all subjects with their respective faculty leads
  const handleAutoAssign = async () => {
    if (availableSubjects.length === 0) {
      alert("No subjects available to assign");
      return;
    }

    setAutoAssigning(true);
    let assignedCount = 0;
    let skippedCount = 0;
    const updatedCourseLeads = { ...courseLeads };

    for (const subject of availableSubjects) {
      const subjectKey = `${selectedCourse}_${selectedSemester}_${subject.id}`;
      
      // Skip if already assigned
      if (updatedCourseLeads[subjectKey]) {
        skippedCount++;
        continue;
      }

      // Get faculty who teach this subject
      const facultyForSubject = getFacultyForSubject(subject.name);
      
      if (facultyForSubject.length > 0) {
        // Assign the first faculty member from the list
        const assignedFaculty = facultyForSubject[0];
        
        updatedCourseLeads[subjectKey] = {
          subjectId: subject.id,
          subjectCode: subject.code,
          subjectName: subject.name,
          course: selectedCourse,
          semester: selectedSemester,
          facultyId: assignedFaculty.id,
          facultyName: assignedFaculty.name,
          assignedDate: new Date().toISOString(),
          subjectType: subject.subjectType,
          credits: subject.credits,
          autoAssigned: true
        };
        assignedCount++;
      }
    }

    setCourseLeads(updatedCourseLeads);
    saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
    window.dispatchEvent(new Event('storage'));
    
    alert(`Auto-assign complete!\n\nAssigned: ${assignedCount} subjects\nSkipped (already assigned): ${skippedCount}\nUnassigned (no faculty available): ${availableSubjects.length - assignedCount - skippedCount}`);
    
    if (onRefresh) onRefresh();
    setAutoAssigning(false);
  };

  // Auto-assign remaining unassigned subjects only
  const handleAutoAssignRemaining = async () => {
    const unassignedSubjects = availableSubjects.filter(subject => {
      const subjectKey = `${selectedCourse}_${selectedSemester}_${subject.id}`;
      return !courseLeads[subjectKey];
    });

    if (unassignedSubjects.length === 0) {
      alert("All subjects are already assigned!");
      return;
    }

    setAutoAssigning(true);
    let assignedCount = 0;
    const updatedCourseLeads = { ...courseLeads };

    for (const subject of unassignedSubjects) {
      const subjectKey = `${selectedCourse}_${selectedSemester}_${subject.id}`;
      
      const facultyForSubject = getFacultyForSubject(subject.name);
      
      if (facultyForSubject.length > 0) {
        const assignedFaculty = facultyForSubject[0];
        
        updatedCourseLeads[subjectKey] = {
          subjectId: subject.id,
          subjectCode: subject.code,
          subjectName: subject.name,
          course: selectedCourse,
          semester: selectedSemester,
          facultyId: assignedFaculty.id,
          facultyName: assignedFaculty.name,
          assignedDate: new Date().toISOString(),
          subjectType: subject.subjectType,
          credits: subject.credits,
          autoAssigned: true
        };
        assignedCount++;
      }
    }

    setCourseLeads(updatedCourseLeads);
    saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
    window.dispatchEvent(new Event('storage'));
    
    alert(`Auto-assigned ${assignedCount} remaining subjects!`);
    
    if (onRefresh) onRefresh();
    setAutoAssigning(false);
  };

  const handleAssign = () => {
    if (!selectedFaculty) {
      alert("Please select a faculty member");
      return;
    }

    if (!selectedSubject) {
      alert("Please select a subject");
      return;
    }

    const selectedSubjectData = availableSubjects.find(s => s.id === selectedSubject);
    
    const updatedCourseLeads = { ...courseLeads };
    const subjectKey = `${selectedCourse}_${selectedSemester}_${selectedSubject}`;
    
    updatedCourseLeads[subjectKey] = {
      subjectId: selectedSubject,
      subjectCode: selectedSubjectData.code,
      subjectName: selectedSubjectData.name,
      course: selectedCourse,
      semester: selectedSemester,
      facultyId: parseInt(selectedFaculty),
      facultyName: facultyList.find(f => f.id === parseInt(selectedFaculty))?.name,
      assignedDate: new Date().toISOString(),
      subjectType: selectedSubjectData.subjectType,
      credits: selectedSubjectData.credits,
      autoAssigned: false
    };

    setCourseLeads(updatedCourseLeads);
    saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
    window.dispatchEvent(new Event('storage'));
    alert(`Subject Lead assigned successfully for ${selectedSubjectData.name}`);
    setSelectedFaculty("");
    setSelectedSubject("");
    if (onRefresh) onRefresh();
  };

  const handleRemove = (subjectKey) => {
    const subjectLead = courseLeads[subjectKey];
    if (confirm(`Remove subject lead for ${subjectLead.subjectName}?`)) {
      const updatedCourseLeads = { ...courseLeads };
      delete updatedCourseLeads[subjectKey];
      setCourseLeads(updatedCourseLeads);
      saveToStorage(STORAGE_KEYS.COURSE_LEADS, updatedCourseLeads);
      window.dispatchEvent(new Event('storage'));
      alert(`Subject Lead removed for ${subjectLead.subjectName}`);
      if (onRefresh) onRefresh();
    }
  };

  const getCurrentLead = () => {
    if (!selectedSubject) return null;
    const subjectKey = `${selectedCourse}_${selectedSemester}_${selectedSubject}`;
    return courseLeads[subjectKey];
  };

  // Get subjects by semester for display (only semester 4)
  const getSubjectsBySemester = () => {
    const grouped = {};
    const subjectsList = (AppState.subjects && AppState.subjects.length > 0) ? AppState.subjects : DEFAULT_SUBJECTS;
    
    COURSES.forEach(course => {
      grouped[course] = {};
      const semestersToShow = course === "BTech" ? [4] : SEMESTERS;
      
      semestersToShow.forEach(semester => {
        grouped[course][semester] = subjectsList.filter(s => 
          s.course === course && 
          s.semester === semester &&
          s.approvalStatus === "approved"
        );
      });
    });
    return grouped;
  };

  const subjectsBySemester = getSubjectsBySemester();

  // Get faculty for the selected subject
  const getFilteredFacultyForSelectedSubject = () => {
    if (!selectedSubject) return [];
    const selectedSubjectData = availableSubjects.find(s => s.id === selectedSubject);
    if (!selectedSubjectData) return [];
    return getFacultyForSubject(selectedSubjectData.name);
  };

  const filteredFaculty = getFilteredFacultyForSelectedSubject();
  const assignedCount = Object.keys(courseLeads).length;
  const totalSubjects = availableSubjects.length;
  const unassignedCount = totalSubjects - assignedCount;

  if (loading) {
    return (
      <Card>
        <div style={{ textAlign: "center", padding: 40 }}>
          <p>Loading subjects...</p>
        </div>
      </Card>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Title>Subject Lead Assignment (Semester 4)</Title>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <Title level={4}>Assign Subject Lead</Title>
          <div style={{ display: "flex", gap: 12 }}>
            <Button 
              onClick={handleAutoAssignRemaining} 
              variant="warning" 
              disabled={autoAssigning || unassignedCount === 0}
            >
              Auto-Assign Remaining ({unassignedCount})
            </Button>
            <Button 
              onClick={handleAutoAssign} 
              variant="primary" 
              disabled={autoAssigning}
            >
              Auto-Assign All
            </Button>
          </div>
        </div>
        <p style={{ color: C.text.secondary, fontSize: 13, marginBottom: 16 }}>
          Assign faculty members as leads for specific subjects. Auto-assign will automatically assign the first available faculty for each subject.
        </p>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          <Select
            label="Course"
            value={selectedCourse}
            onChange={e => {
              setSelectedCourse(e.target.value);
              setSelectedSubject("");
              setSelectedFaculty("");
              if (e.target.value === "BTech") {
                setSelectedSemester(4);
              } else {
                setSelectedSemester(1);
              }
            }}
            options={COURSES.map(c => ({ value: c, label: c }))}
          />
          
          <Select
            label="Semester"
            value={selectedSemester}
            onChange={e => {
              setSelectedSemester(parseInt(e.target.value));
              setSelectedSubject("");
              setSelectedFaculty("");
            }}
            options={selectedCourse === "BTech" 
              ? [{ value: 4, label: "Semester 4" }]
              : SEMESTERS.map(s => ({ value: s, label: `Semester ${s}` }))
            }
          />

          <Select
            label="Select Subject"
            value={selectedSubject}
            onChange={e => {
              setSelectedSubject(e.target.value);
              setSelectedFaculty("");
            }}
            options={[
              { value: "", label: "-- Select Subject --" },
              ...availableSubjects.map(s => ({ 
                value: s.id, 
                label: `${s.name} (${s.code}) - ${s.subjectType} | ${s.credits} credits` 
              }))
            ]}
          />
          
          <Select
            label="Select Faculty Lead"
            value={selectedFaculty}
            onChange={e => setSelectedFaculty(e.target.value)}
            options={[
              { value: "", label: "-- Select Faculty --" },
              ...filteredFaculty.map(f => ({ 
                value: f.id, 
                label: `${f.name} (${f.designation})` 
              }))
            ]}
          />
        </div>
        
        {selectedSubject && filteredFaculty.length === 0 && (
          <div style={{ marginTop: 16, padding: 12, background: C.accent.redBg, borderRadius: 8 }}>
            <p style={{ color: C.accent.red, margin: 0 }}>
              ⚠️ No faculty members are assigned to teach this subject. Please add faculty to this subject first.
            </p>
          </div>
        )}
        
        {availableSubjects.length === 0 && !loading && (
          <div style={{ marginTop: 16, padding: 12, background: C.accent.redBg, borderRadius: 8 }}>
            <p style={{ color: C.accent.red, margin: 0 }}>
              ⚠️ No approved subjects found for {selectedCourse} Semester {selectedSemester}.
              Please check if subjects are properly configured.
            </p>
          </div>
        )}
        
        {getCurrentLead() && (
          <div style={{ marginTop: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
            <p style={{ color: C.accent.blue, margin: 0 }}>
              <strong>Currently Assigned:</strong> {getCurrentLead().facultyName}
              <br />
              <strong>Subject:</strong> {getCurrentLead().subjectName} ({getCurrentLead().subjectCode})
              <br />
              <strong>Type:</strong> {getCurrentLead().subjectType} | <strong>Credits:</strong> {getCurrentLead().credits}
              <br />
              <small>Assigned on: {new Date(getCurrentLead().assignedDate).toLocaleDateString()}</small>
              {getCurrentLead().autoAssigned && (
                <span style={{ marginLeft: 8, fontSize: 11, background: C.accent.goldBg, padding: "2px 6px", borderRadius: 4 }}>
                  Auto-Assigned
                </span>
              )}
            </p>
          </div>
        )}
        
        <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
          <Button 
            onClick={handleAssign} 
            variant="success" 
            disabled={!selectedFaculty || !selectedSubject || availableSubjects.length === 0}
          >
            Assign Subject Lead
          </Button>
          {getCurrentLead() && (
            <Button onClick={() => handleRemove(`${selectedCourse}_${selectedSemester}_${selectedSubject}`)} variant="danger">
              Remove Assignment
            </Button>
          )}
        </div>
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <Title level={4}>Current Subject Lead Assignments - Semester 4 (BTech)</Title>
          <div style={{ display: "flex", gap: 8 }}>
            <Badge variant="success">Assigned: {assignedCount}</Badge>
            <Badge variant="warning">Unassigned: {unassignedCount}</Badge>
            <Badge variant="primary">Total: {totalSubjects}</Badge>
          </div>
        </div>
        <div style={{ overflowX: "auto", maxHeight: 500, overflowY: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ position: "sticky", top: 0, background: C.surface, zIndex: 1 }}>
              <tr>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Course</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Semester</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Code</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Name</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Type</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Credits</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Subject Lead</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Assigned Date</th>
                <th style={{ textAlign: "left", padding: 12, borderBottom: `2px solid ${C.border}` }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {COURSES.map(course => {
                const semesters = course === "BTech" ? [4] : SEMESTERS;
                return semesters.map(semester => {
                  const subjects = subjectsBySemester[course]?.[semester] || [];
                  if (subjects.length === 0) return null;
                  
                  return subjects.map(subject => {
                    const subjectKey = `${course}_${semester}_${subject.id}`;
                    const lead = courseLeads[subjectKey];
                    const facultyForSubject = getFacultyForSubject(subject.name);
                    
                    return (
                      <tr key={subjectKey} style={{ borderBottom: `1px solid ${C.border}` }}>
                        <td style={{ padding: 12 }}>{course}</td>
                        <td style={{ padding: 12 }}>{semester}</td>
                        <td style={{ padding: 12, color: C.accent.blue, fontWeight: 500 }}>{subject.code}</td>
                        <td style={{ padding: 12, color: C.text.primary }}>{subject.name}</td>
                        <td style={{ padding: 12 }}>
                          <Badge variant={subject.subjectType === "Core" ? "success" : subject.subjectType === "Major" ? "primary" : "warning"}>
                            {subject.subjectType}
                          </Badge>
                        </td>
                        <td style={{ padding: 12 }}>{subject.credits}</td>
                        <td style={{ padding: 12 }}>
                          {lead ? (
                            <div>
                              <Badge variant="success">{lead.facultyName}</Badge>
                              {lead.autoAssigned && (
                                <span style={{ marginLeft: 8, fontSize: 10, color: C.accent.gold }}>(Auto)</span>
                              )}
                            </div>
                          ) : (
                            <div>
                              <Badge variant="warning">Not Assigned</Badge>
                              {facultyForSubject.length > 0 && (
                                <span style={{ marginLeft: 8, fontSize: 10, color: C.accent.green }}>
                                  ({facultyForSubject.length} available)
                                </span>
                              )}
                            </div>
                          )}
                         </td>
                        <td style={{ padding: 12 }}>
                          {lead ? new Date(lead.assignedDate).toLocaleDateString() : "-"}
                         </td>
                        <td style={{ padding: 12 }}>
                          {lead && (
                            <Button 
                              onClick={() => handleRemove(subjectKey)} 
                              variant="danger" 
                              size="sm"
                            >
                              Remove
                            </Button>
                          )}
                          {!lead && facultyForSubject.length > 0 && (
                            <Button 
                              onClick={() => {
                                setSelectedCourse(course);
                                setSelectedSemester(semester);
                                setSelectedSubject(subject.id);
                                setSelectedFaculty(facultyForSubject[0].id.toString());
                              }} 
                              variant="primary" 
                              size="sm"
                            >
                              Quick Assign
                            </Button>
                          )}
                         </td>
                       </tr>
                    );
                  });
                });
              })}
            </tbody>
          </table>
          {Object.values(subjectsBySemester).every(course => 
            Object.values(course).every(semester => semester.length === 0)
          ) && (
            <p style={{ textAlign: "center", padding: 40, color: C.text.tertiary }}>
              No subjects found for Semester 4. Please ensure subjects are properly configured.
            </p>
          )}
        </div>
      </Card>

      <Card>
        <Title level={4}>Summary Statistics</Title>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
            <h3 style={{ margin: 0, color: C.primary }}>
              {assignedCount}
            </h3>
            <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
              Total Subject Leads Assigned
            </p>
          </div>
          <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
            <h3 style={{ margin: 0, color: C.accent.gold }}>
              {unassignedCount}
            </h3>
            <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
              Unassigned Subjects
            </p>
          </div>
          <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
            <h3 style={{ margin: 0, color: C.primary }}>
              {availableSubjects.length}
            </h3>
            <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
              Available Subjects for Semester 4
            </p>
          </div>
          <div style={{ padding: 16, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
            <h3 style={{ margin: 0, color: C.primary }}>
              {new Set(Object.values(courseLeads).map(lead => lead.facultyId)).size}
            </h3>
            <p style={{ margin: "8px 0 0", color: C.text.secondary, fontSize: 13 }}>
              Unique Faculty Leads
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}