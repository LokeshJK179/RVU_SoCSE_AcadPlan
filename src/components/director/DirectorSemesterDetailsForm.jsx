// // src/components/director/DirectorSemesterDetailsForm.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Select, Input } from "../common";
// import { AppState } from "../../AppState";
// import { COURSES, SEMESTERS } from "../../data/mockData";
// import { C } from "../../styles/theme";

// export function DirectorSemesterDetailsForm() {
//   const [selectedCourse, setSelectedCourse] = useState("BTech");
//   const [selectedSemester, setSelectedSemester] = useState(1);
//   const [subjects, setSubjects] = useState([]);
//   const [defaultFaculty, setDefaultFaculty] = useState({});
//   const [deadline, setDeadline] = useState("");

//   useEffect(() => {
//     const existing = AppState.semesterDetails[selectedCourse]?.[selectedSemester];
//     if (existing) {
//       setSubjects(existing.subjects || []);
//       setDefaultFaculty(existing.defaultFaculty || {});
//       setDeadline(existing.preferenceDeadline || "");
//     } else {
//       setSubjects([]);
//       setDefaultFaculty({});
//       setDeadline("");
//     }
//   }, [selectedCourse, selectedSemester]);

//   const availableSubjects = AppState.subjects.filter(s => 
//     s.course === selectedCourse && s.semester === selectedSemester
//   );

//   const handleAddSubject = (subjectId) => {
//     if (!subjects.includes(subjectId)) {
//       setSubjects([...subjects, subjectId]);
//     }
//   };

//   const handleRemoveSubject = (subjectId) => {
//     setSubjects(subjects.filter(id => id !== subjectId));
//     const newDefaultFaculty = { ...defaultFaculty };
//     delete newDefaultFaculty[subjectId];
//     setDefaultFaculty(newDefaultFaculty);
//   };

//   const handleSetDefaultFaculty = (subjectId, facultyId) => {
//     setDefaultFaculty({
//       ...defaultFaculty,
//       [subjectId]: parseInt(facultyId)
//     });
//   };

//   const handleSave = () => {
//     if (subjects.length === 0) {
//       alert("Please add at least one subject");
//       return;
//     }

//     const missingFaculty = subjects.filter(s => !defaultFaculty[s]);
//     if (missingFaculty.length > 0) {
//       alert("Please assign default faculty for all subjects");
//       return;
//     }

//     AppState.updateSemesterDetails(selectedCourse, selectedSemester, {
//       subjects,
//       defaultFaculty,
//       preferenceDeadline: deadline,
//     });

//     alert("Semester details saved successfully!");
//   };

//   return (
//     <Card>
//       <Title level={4}>Step 1: Configure Semester Details (Director)</Title>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, marginBottom: 24 }}>
//         <Select
//           label="Course"
//           value={selectedCourse}
//           onChange={e => setSelectedCourse(e.target.value)}
//           options={COURSES.map(c => ({ value: c, label: c }))}
//         />
//         <Select
//           label="Semester"
//           value={selectedSemester}
//           onChange={e => setSelectedSemester(parseInt(e.target.value))}
//           options={SEMESTERS.map(s => ({ value: s, label: `Semester ${s}` }))}
//         />
//       </div>

//       <Input
//         label="Preference Submission Deadline"
//         type="datetime-local"
//         value={deadline}
//         onChange={e => setDeadline(e.target.value)}
//       />

//       <div style={{ marginBottom: 24 }}>
//         <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//           Available Subjects
//         </h5>
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8 }}>
//           {availableSubjects.map(subject => (
//             <button
//               key={subject.id}
//               onClick={() => handleAddSubject(subject.id)}
//               disabled={subjects.includes(subject.id)}
//               style={{
//                 padding: "10px",
//                 background: subjects.includes(subject.id) ? C.accent.greenBg : "transparent",
//                 border: `1px solid ${subjects.includes(subject.id) ? C.accent.green : C.border}`,
//                 borderRadius: 8,
//                 color: subjects.includes(subject.id) ? C.accent.green : C.text.primary,
//                 fontSize: 13,
//                 cursor: subjects.includes(subject.id) ? "default" : "pointer",
//                 textAlign: "left",
//               }}
//             >
//               {subject.name} ({subject.code})
//             </button>
//           ))}
//         </div>
//       </div>

//       <div>
//         <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//           Selected Subjects & Default Faculty
//         </h5>
//         {subjects.length === 0 ? (
//           <p style={{ color: C.text.tertiary, fontSize: 13, textAlign: "center", padding: "20px 0" }}>
//             No subjects selected yet
//           </p>
//         ) : (
//           subjects.map(subjectId => {
//             const subject = AppState.subjects.find(s => s.id === subjectId);
//             const facultyOptions = AppState.faculty.filter(f => f.course === selectedCourse);
//             return (
//               <div key={subjectId} style={{ marginBottom: 12, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//                 <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
//                   <span style={{ color: C.text.primary, fontWeight: 600 }}>{subject?.name}</span>
//                   <button 
//                     onClick={() => handleRemoveSubject(subjectId)}
//                     style={{ color: C.accent.red, background: "none", border: "none", cursor: "pointer", fontSize: 16 }}
//                   >
//                     ×
//                   </button>
//                 </div>

//                 <Select
//                   label="Default Faculty"
//                   value={defaultFaculty[subjectId] || ""}
//                   onChange={e => handleSetDefaultFaculty(subjectId, e.target.value)}
//                   options={[
//                     { value: "", label: "Select Default Faculty" },
//                     ...facultyOptions.map(f => ({ value: f.id, label: `${f.name} (${f.designation})` }))
//                   ]}
//                 />
//               </div>
//             );
//           })
//         )}
//       </div>

//       <Button
//         onClick={handleSave}
//         variant="success"
//         fullWidth
//         size="lg"
//         style={{ marginTop: 20 }}
//       >
//         Save Semester Details
//       </Button>
//     </Card>
//   );
// }

// // src/components/director/DirectorSemesterDetailsForm.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Select, Input } from "../common";
// import { AppState } from "../../AppState";
// import { COURSES, SEMESTERS } from "../../data/mockData";
// import { C } from "../../styles/theme";

// export function DirectorSemesterDetailsForm() {
//   const [selectedCourse, setSelectedCourse] = useState("BTech");
//   const [selectedSemester, setSelectedSemester] = useState(1);
//   const [subjects, setSubjects] = useState([]);
//   const [defaultFaculty, setDefaultFaculty] = useState({});
//   const [deadline, setDeadline] = useState("");
//   const [numberOfSections, setNumberOfSections] = useState(1);
//   const [sectionNames, setSectionNames] = useState([]);
//   const [showSectionConfig, setShowSectionConfig] = useState(false);

//   useEffect(() => {
//     const existing = AppState.semesterDetails[selectedCourse]?.[selectedSemester];
//     if (existing) {
//       setSubjects(existing.subjects || []);
//       setDefaultFaculty(existing.defaultFaculty || {});
//       setDeadline(existing.preferenceDeadline || "");
//       setNumberOfSections(existing.numberOfSections || 1);
//       setSectionNames(existing.sectionNames || []);
//     } else {
//       setSubjects([]);
//       setDefaultFaculty({});
//       setDeadline("");
//       // Only reset sections if it's the first semester
//       if (selectedSemester === 1) {
//         setNumberOfSections(1);
//         setSectionNames([]);
//         setShowSectionConfig(false);
//       } else {
//         // For other semesters, use the sections from semester 1 if available
//         const semester1Data = AppState.semesterDetails[selectedCourse]?.[1];
//         if (semester1Data && semester1Data.numberOfSections) {
//           setNumberOfSections(semester1Data.numberOfSections);
//           setSectionNames(semester1Data.sectionNames || []);
//         }
//       }
//     }
//   }, [selectedCourse, selectedSemester]);

//   const availableSubjects = AppState.subjects.filter(s => 
//     s.course === selectedCourse && s.semester === selectedSemester
//   );

//   const handleNumberOfSectionsChange = (value) => {
//     const num = parseInt(value);
//     setNumberOfSections(num);
    
//     // Generate default section names (A, B, C, ...)
//     const defaultNames = [];
//     for (let i = 0; i < num; i++) {
//       defaultNames.push(String.fromCharCode(65 + i)); // A, B, C, ...
//     }
//     setSectionNames(defaultNames);
//   };

//   const handleSectionNameChange = (index, newName) => {
//     const updatedNames = [...sectionNames];
//     updatedNames[index] = newName;
//     setSectionNames(updatedNames);
//   };

//   const handleAddSubject = (subjectId) => {
//     if (!subjects.includes(subjectId)) {
//       setSubjects([...subjects, subjectId]);
//     }
//   };

//   const handleRemoveSubject = (subjectId) => {
//     setSubjects(subjects.filter(id => id !== subjectId));
//     const newDefaultFaculty = { ...defaultFaculty };
//     delete newDefaultFaculty[subjectId];
//     setDefaultFaculty(newDefaultFaculty);
//   };

//   const handleSetDefaultFaculty = (subjectId, facultyId) => {
//     setDefaultFaculty({
//       ...defaultFaculty,
//       [subjectId]: parseInt(facultyId)
//     });
//   };

//   const handleSave = () => {
//     if (subjects.length === 0) {
//       alert("Please add at least one subject");
//       return;
//     }

//     const missingFaculty = subjects.filter(s => !defaultFaculty[s]);
//     if (missingFaculty.length > 0) {
//       alert("Please assign default faculty for all subjects");
//       return;
//     }

//     if (selectedSemester === 1 && numberOfSections < 1) {
//       alert("Please specify at least 1 section");
//       return;
//     }

//     if (selectedSemester === 1 && sectionNames.some(name => !name.trim())) {
//       alert("Please provide names for all sections");
//       return;
//     }

//     // Save for current semester
//     AppState.updateSemesterDetails(selectedCourse, selectedSemester, {
//       subjects,
//       defaultFaculty,
//       preferenceDeadline: deadline,
//       numberOfSections: numberOfSections,
//       sectionNames: sectionNames,
//     });

//     // If this is semester 1, propagate the same section configuration to all other semesters
//     if (selectedSemester === 1) {
//       const otherSemesters = SEMESTERS.filter(s => s !== 1);
//       otherSemesters.forEach(semester => {
//         const semesterData = AppState.semesterDetails[selectedCourse]?.[semester];
        
//         // Only update if the semester doesn't have its own section configuration
//         if (!semesterData || !semesterData.numberOfSections) {
//           AppState.updateSemesterDetails(selectedCourse, semester, {
//             subjects: semesterData?.subjects || [],
//             defaultFaculty: semesterData?.defaultFaculty || {},
//             preferenceDeadline: semesterData?.preferenceDeadline || "",
//             numberOfSections: numberOfSections,
//             sectionNames: sectionNames,
//           });
//         }
//       });
      
//       alert(`Semester details saved successfully! Section configuration (${numberOfSections} section${numberOfSections > 1 ? 's' : ''}) has been applied to all semesters.`);
//     } else {
//       alert("Semester details saved successfully!");
//     }
//   };

//   const canEditSections = selectedSemester === 1 || 
//     (selectedSemester > 1 && (!AppState.semesterDetails[selectedCourse]?.[1]?.numberOfSections));

//   return (
//     <Card>
//       <Title level={4}>Step 1: Configure Semester Details (Director)</Title>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, marginBottom: 24 }}>
//         <Select
//           label="Course"
//           value={selectedCourse}
//           onChange={e => setSelectedCourse(e.target.value)}
//           options={COURSES.map(c => ({ value: c, label: c }))}
//         />
//         <Select
//           label="Semester"
//           value={selectedSemester}
//           onChange={e => setSelectedSemester(parseInt(e.target.value))}
//           options={SEMESTERS.map(s => ({ value: s, label: `Semester ${s}` }))}
//         />
//       </div>

//       {/* Section Configuration - Only editable for Semester 1 or if no sections configured */}
//       {(selectedSemester === 1 || canEditSections) && (
//         <div style={{ marginBottom: 24, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//           <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//             Section Configuration {selectedSemester === 1 && "(This will apply to all semesters)"}
//           </h5>
          
//           <Input
//             label="Number of Sections"
//             type="number"
//             min="1"
//             max="26"
//             value={numberOfSections}
//             onChange={e => handleNumberOfSectionsChange(e.target.value)}
//             helperText="Number of sections for this course (max 26)"
//           />

//           {numberOfSections > 0 && (
//             <div style={{ marginTop: 16 }}>
//               <label style={{ display: "block", marginBottom: 8, color: C.text.secondary, fontSize: 13 }}>
//                 Section Names
//               </label>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12 }}>
//                 {sectionNames.map((name, index) => (
//                   <Input
//                     key={index}
//                     label={`Section ${index + 1}`}
//                     value={name}
//                     onChange={e => handleSectionNameChange(index, e.target.value)}
//                     placeholder={`Section ${String.fromCharCode(65 + index)}`}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Display existing section config for other semesters */}
//       {selectedSemester > 1 && !canEditSections && numberOfSections > 0 && (
//         <div style={{ marginBottom: 24, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//           <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//             Section Configuration (Inherited from Semester 1)
//           </h5>
//           <div style={{ color: C.text.primary, fontSize: 13 }}>
//             <strong>Number of Sections:</strong> {numberOfSections}<br/>
//             <strong>Sections:</strong> {sectionNames.join(", ")}
//           </div>
//         </div>
//       )}

//       <Input
//         label="Preference Submission Deadline"
//         type="datetime-local"
//         value={deadline}
//         onChange={e => setDeadline(e.target.value)}
//       />

//       <div style={{ marginBottom: 24 }}>
//         <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//           Available Subjects
//         </h5>
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8 }}>
//           {availableSubjects.map(subject => (
//             <button
//               key={subject.id}
//               onClick={() => handleAddSubject(subject.id)}
//               disabled={subjects.includes(subject.id)}
//               style={{
//                 padding: "10px",
//                 background: subjects.includes(subject.id) ? C.accent.greenBg : "transparent",
//                 border: `1px solid ${subjects.includes(subject.id) ? C.accent.green : C.border}`,
//                 borderRadius: 8,
//                 color: subjects.includes(subject.id) ? C.accent.green : C.text.primary,
//                 fontSize: 13,
//                 cursor: subjects.includes(subject.id) ? "default" : "pointer",
//                 textAlign: "left",
//               }}
//             >
//               {subject.name} ({subject.code})
//             </button>
//           ))}
//         </div>
//       </div>

//       <div>
//         <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//           Selected Subjects & Default Faculty
//         </h5>
//         {subjects.length === 0 ? (
//           <p style={{ color: C.text.tertiary, fontSize: 13, textAlign: "center", padding: "20px 0" }}>
//             No subjects selected yet
//           </p>
//         ) : (
//           subjects.map(subjectId => {
//             const subject = AppState.subjects.find(s => s.id === subjectId);
//             const facultyOptions = AppState.faculty.filter(f => f.course === selectedCourse);
//             return (
//               <div key={subjectId} style={{ marginBottom: 12, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//                 <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
//                   <span style={{ color: C.text.primary, fontWeight: 600 }}>{subject?.name}</span>
//                   <button 
//                     onClick={() => handleRemoveSubject(subjectId)}
//                     style={{ color: C.accent.red, background: "none", border: "none", cursor: "pointer", fontSize: 16 }}
//                   >
//                     ×
//                   </button>
//                 </div>

//                 <Select
//                   label="Default Faculty"
//                   value={defaultFaculty[subjectId] || ""}
//                   onChange={e => handleSetDefaultFaculty(subjectId, e.target.value)}
//                   options={[
//                     { value: "", label: "Select Default Faculty" },
//                     ...facultyOptions.map(f => ({ value: f.id, label: `${f.name} (${f.designation})` }))
//                   ]}
//                 />
//               </div>
//             );
//           })
//         )}
//       </div>

//       <Button
//         onClick={handleSave}
//         variant="success"
//         fullWidth
//         size="lg"
//         style={{ marginTop: 20 }}
//       >
//         Save Semester Details
//       </Button>
//     </Card>
//   );
// }

// // src/components/director/DirectorSemesterDetailsForm.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Select, Input } from "../common";
// import { AppState } from "../../AppState";
// import { COURSES, SEMESTERS, DEFAULT_SUBJECTS } from "../../data/mockData";
// import { C } from "../../styles/theme";

// export function DirectorSemesterDetailsForm() {
//   const [selectedCourse, setSelectedCourse] = useState("BTech");
//   const [selectedSemester, setSelectedSemester] = useState(4); // Default to semester 4 for BTech
//   const [subjects, setSubjects] = useState([]);
//   const [defaultFaculty, setDefaultFaculty] = useState({});
//   const [deadline, setDeadline] = useState("");
//   const [numberOfSections, setNumberOfSections] = useState(1);
//   const [sectionNames, setSectionNames] = useState([]);
//   const [showSectionConfig, setShowSectionConfig] = useState(false);
//   const [availableSubjects, setAvailableSubjects] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadSubjects();
//     loadExistingData();
//   }, [selectedCourse, selectedSemester]);

//   const loadSubjects = () => {
//     setLoading(true);
//     try {
//       // Get subjects from AppState.subjects or fallback to DEFAULT_SUBJECTS
//       let subjectsList = AppState.subjects || [];
      
//       // If AppState.subjects is empty, use DEFAULT_SUBJECTS
//       if (subjectsList.length === 0 && DEFAULT_SUBJECTS && DEFAULT_SUBJECTS.length > 0) {
//         console.log("Loading subjects from DEFAULT_SUBJECTS");
//         subjectsList = DEFAULT_SUBJECTS;
//         // Also update AppState for consistency
//         AppState.subjects = DEFAULT_SUBJECTS;
//       }
      
//       // Filter subjects based on selected course and semester
//       const filtered = subjectsList.filter(s => 
//         s.course === selectedCourse && 
//         s.semester === selectedSemester
//       );
      
//       console.log(`Found ${filtered.length} subjects for ${selectedCourse} Semester ${selectedSemester}:`, filtered);
//       setAvailableSubjects(filtered);
//     } catch (error) {
//       console.error("Error loading subjects:", error);
//       setAvailableSubjects([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadExistingData = () => {
//     try {
//       const existing = AppState.semesterDetails?.[selectedCourse]?.[selectedSemester];
//       if (existing) {
//         setSubjects(existing.subjects || []);
//         setDefaultFaculty(existing.defaultFaculty || {});
//         setDeadline(existing.preferenceDeadline || "");
//         setNumberOfSections(existing.numberOfSections || 1);
//         setSectionNames(existing.sectionNames || []);
//       } else {
//         setSubjects([]);
//         setDefaultFaculty({});
//         setDeadline("");
//         // Only reset sections if it's the first semester
//         if (selectedSemester === 1) {
//           setNumberOfSections(1);
//           setSectionNames([]);
//           setShowSectionConfig(false);
//         } else {
//           // For other semesters, use the sections from semester 1 if available
//           const semester1Data = AppState.semesterDetails?.[selectedCourse]?.[1];
//           if (semester1Data && semester1Data.numberOfSections) {
//             setNumberOfSections(semester1Data.numberOfSections);
//             setSectionNames(semester1Data.sectionNames || []);
//           }
//         }
//       }
//     } catch (error) {
//       console.error("Error loading existing data:", error);
//       setSubjects([]);
//       setDefaultFaculty({});
//     }
//   };

//   const handleNumberOfSectionsChange = (value) => {
//     const num = parseInt(value);
//     setNumberOfSections(num);
    
//     // Generate default section names (A, B, C, ...)
//     const defaultNames = [];
//     for (let i = 0; i < num; i++) {
//       defaultNames.push(String.fromCharCode(65 + i)); // A, B, C, ...
//     }
//     setSectionNames(defaultNames);
//   };

//   const handleSectionNameChange = (index, newName) => {
//     const updatedNames = [...sectionNames];
//     updatedNames[index] = newName;
//     setSectionNames(updatedNames);
//   };

//   const handleAddSubject = (subjectId) => {
//     if (!subjects.includes(subjectId)) {
//       setSubjects([...subjects, subjectId]);
//     }
//   };

//   const handleRemoveSubject = (subjectId) => {
//     setSubjects(subjects.filter(id => id !== subjectId));
//     const newDefaultFaculty = { ...defaultFaculty };
//     delete newDefaultFaculty[subjectId];
//     setDefaultFaculty(newDefaultFaculty);
//   };

//   const handleSetDefaultFaculty = (subjectId, facultyId) => {
//     setDefaultFaculty({
//       ...defaultFaculty,
//       [subjectId]: parseInt(facultyId)
//     });
//   };

//   const handleSave = () => {
//     if (subjects.length === 0) {
//       alert("Please add at least one subject");
//       return;
//     }

//     const missingFaculty = subjects.filter(s => !defaultFaculty[s]);
//     if (missingFaculty.length > 0) {
//       alert("Please assign default faculty for all subjects");
//       return;
//     }

//     if (selectedSemester === 1 && numberOfSections < 1) {
//       alert("Please specify at least 1 section");
//       return;
//     }

//     if (selectedSemester === 1 && sectionNames.some(name => !name.trim())) {
//       alert("Please provide names for all sections");
//       return;
//     }

//     // Initialize semesterDetails if not exists
//     if (!AppState.semesterDetails) {
//       AppState.semesterDetails = {};
//     }
//     if (!AppState.semesterDetails[selectedCourse]) {
//       AppState.semesterDetails[selectedCourse] = {};
//     }

//     // Save for current semester
//     AppState.updateSemesterDetails(selectedCourse, selectedSemester, {
//       subjects,
//       defaultFaculty,
//       preferenceDeadline: deadline,
//       numberOfSections: numberOfSections,
//       sectionNames: sectionNames,
//     });

//     // If this is semester 1, propagate the same section configuration to all other semesters
//     if (selectedSemester === 1) {
//       const otherSemesters = SEMESTERS.filter(s => s !== 1);
//       otherSemesters.forEach(semester => {
//         const semesterData = AppState.semesterDetails[selectedCourse]?.[semester];
        
//         // Only update if the semester doesn't have its own section configuration
//         if (!semesterData || !semesterData.numberOfSections) {
//           AppState.updateSemesterDetails(selectedCourse, semester, {
//             subjects: semesterData?.subjects || [],
//             defaultFaculty: semesterData?.defaultFaculty || {},
//             preferenceDeadline: semesterData?.preferenceDeadline || "",
//             numberOfSections: numberOfSections,
//             sectionNames: sectionNames,
//           });
//         }
//       });
      
//       alert(`Semester details saved successfully! Section configuration (${numberOfSections} section${numberOfSections > 1 ? 's' : ''}) has been applied to all semesters.`);
//     } else {
//       alert("Semester details saved successfully!");
//     }
//   };

//   const canEditSections = selectedSemester === 1 || 
//     (selectedSemester > 1 && (!AppState.semesterDetails?.[selectedCourse]?.[1]?.numberOfSections));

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
//     <Card>
//       <Title level={4}>Step 1: Configure Semester Details (Director)</Title>

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, marginBottom: 24 }}>
//         <Select
//           label="Course"
//           value={selectedCourse}
//           onChange={e => {
//             setSelectedCourse(e.target.value);
//             setSelectedSemester(e.target.value === "BTech" ? 4 : 1);
//           }}
//           options={COURSES.map(c => ({ value: c, label: c }))}
//         />
//         <Select
//           label="Semester"
//           value={selectedSemester}
//           onChange={e => setSelectedSemester(parseInt(e.target.value))}
//           options={selectedCourse === "BTech" 
//             ? [{ value: 4, label: "Semester 4" }]
//             : SEMESTERS.map(s => ({ value: s, label: `Semester ${s}` }))
//           }
//         />
//       </div>

//       {/* Section Configuration - Only editable for Semester 1 or if no sections configured */}
//       {(selectedSemester === 1 || canEditSections) && (
//         <div style={{ marginBottom: 24, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//           <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//             Section Configuration {selectedSemester === 1 && "(This will apply to all semesters)"}
//           </h5>
          
//           <Input
//             label="Number of Sections"
//             type="number"
//             min="1"
//             max="26"
//             value={numberOfSections}
//             onChange={e => handleNumberOfSectionsChange(e.target.value)}
//             helperText="Number of sections for this course (max 26)"
//           />

//           {numberOfSections > 0 && (
//             <div style={{ marginTop: 16 }}>
//               <label style={{ display: "block", marginBottom: 8, color: C.text.secondary, fontSize: 13 }}>
//                 Section Names
//               </label>
//               <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12 }}>
//                 {sectionNames.map((name, index) => (
//                   <Input
//                     key={index}
//                     label={`Section ${index + 1}`}
//                     value={name}
//                     onChange={e => handleSectionNameChange(index, e.target.value)}
//                     placeholder={`Section ${String.fromCharCode(65 + index)}`}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Display existing section config for other semesters */}
//       {selectedSemester > 1 && !canEditSections && numberOfSections > 0 && (
//         <div style={{ marginBottom: 24, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//           <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//             Section Configuration (Inherited from Semester 1)
//           </h5>
//           <div style={{ color: C.text.primary, fontSize: 13 }}>
//             <strong>Number of Sections:</strong> {numberOfSections}<br/>
//             <strong>Sections:</strong> {sectionNames.join(", ")}
//           </div>
//         </div>
//       )}

//       <Input
//         label="Preference Submission Deadline"
//         type="datetime-local"
//         value={deadline}
//         onChange={e => setDeadline(e.target.value)}
//       />

//       <div style={{ marginBottom: 24 }}>
//         <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//           Available Subjects {availableSubjects.length > 0 ? `(${availableSubjects.length})` : ""}
//         </h5>
//         {availableSubjects.length === 0 ? (
//           <div style={{ 
//             padding: 20, 
//             background: C.accent.redBg, 
//             borderRadius: 8,
//             textAlign: "center"
//           }}>
//             <p style={{ color: C.accent.red, margin: 0 }}>
//               ⚠️ No subjects found for {selectedCourse} Semester {selectedSemester}
//             </p>
//             <p style={{ color: C.text.secondary, fontSize: 12, marginTop: 8 }}>
//               Please ensure subjects are properly configured in the Subject Management panel.
//             </p>
//           </div>
//         ) : (
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8 }}>
//             {availableSubjects.map(subject => (
//               <button
//                 key={subject.id}
//                 onClick={() => handleAddSubject(subject.id)}
//                 disabled={subjects.includes(subject.id)}
//                 style={{
//                   padding: "10px",
//                   background: subjects.includes(subject.id) ? C.accent.greenBg : "transparent",
//                   border: `1px solid ${subjects.includes(subject.id) ? C.accent.green : C.border}`,
//                   borderRadius: 8,
//                   color: subjects.includes(subject.id) ? C.accent.green : C.text.primary,
//                   fontSize: 13,
//                   cursor: subjects.includes(subject.id) ? "default" : "pointer",
//                   textAlign: "left",
//                 }}
//               >
//                 <strong>{subject.name}</strong>
//                 <br />
//                 <span style={{ fontSize: 11, color: C.text.tertiary }}>
//                   {subject.code} | {subject.subjectType} | {subject.credits} credits
//                 </span>
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       <div>
//         <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
//           Selected Subjects & Default Faculty ({subjects.length})
//         </h5>
//         {subjects.length === 0 ? (
//           <p style={{ color: C.text.tertiary, fontSize: 13, textAlign: "center", padding: "20px 0" }}>
//             No subjects selected yet. Click on subjects above to add them.
//           </p>
//         ) : (
//           subjects.map(subjectId => {
//             const subject = availableSubjects.find(s => s.id === subjectId) || 
//                            AppState.subjects?.find(s => s.id === subjectId) ||
//                            DEFAULT_SUBJECTS.find(s => s.id === subjectId);
//             const facultyOptions = AppState.faculty?.filter(f => f.course === selectedCourse) || [];
//             return (
//               <div key={subjectId} style={{ marginBottom: 12, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//                 <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
//                   <span style={{ color: C.text.primary, fontWeight: 600 }}>{subject?.name || subjectId}</span>
//                   <button 
//                     onClick={() => handleRemoveSubject(subjectId)}
//                     style={{ color: C.accent.red, background: "none", border: "none", cursor: "pointer", fontSize: 16 }}
//                   >
//                     ×
//                   </button>
//                 </div>

//                 <Select
//                   label="Default Faculty"
//                   value={defaultFaculty[subjectId] || ""}
//                   onChange={e => handleSetDefaultFaculty(subjectId, e.target.value)}
//                   options={[
//                     { value: "", label: "Select Default Faculty" },
//                     ...facultyOptions.map(f => ({ value: f.id, label: `${f.name} (${f.designation})` }))
//                   ]}
//                 />
//               </div>
//             );
//           })
//         )}
//       </div>

//       <Button
//         onClick={handleSave}
//         variant="success"
//         fullWidth
//         size="lg"
//         style={{ marginTop: 20 }}
//         disabled={availableSubjects.length === 0}
//       >
//         Save Semester Details
//       </Button>
//     </Card>
//   );
// }

// src/components/director/DirectorSemesterDetailsForm.jsx
import { useState, useEffect } from "react";
import { Card, Title, Button, Select, Input } from "../common";
import { AppState } from "../../AppState";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../../utils/storage";
import { COURSES, SEMESTERS, DEFAULT_SUBJECTS } from "../../data/mockData";
import { C } from "../../styles/theme";
import { uiError, uiSuccess } from "../../utils/uiNotify";

export function DirectorSemesterDetailsForm() {
  const [selectedCourse, setSelectedCourse] = useState("BTech");
  const [selectedSemester, setSelectedSemester] = useState(4);
  const [semesterOptions, setSemesterOptions] = useState([4]);
  const [newSemesterNum, setNewSemesterNum] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [deadline, setDeadline] = useState("");
  const [numberOfSections, setNumberOfSections] = useState(1);
  const [sectionNames, setSectionNames] = useState([]);
  const [availableSubjects, setAvailableSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshSemesterList = () => {
    const list = AppState.getSemestersForCourse?.(selectedCourse) || SEMESTERS;
    setSemesterOptions(list);
    if (!list.includes(selectedSemester) && list.length > 0) {
      setSelectedSemester(list[list.length - 1]);
    }
  };

  useEffect(() => {
    const onStorage = () => refreshSemesterList();
    refreshSemesterList();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [selectedCourse]);

  useEffect(() => {
    loadSubjects();
    loadExistingData();
  }, [selectedCourse, selectedSemester]);

  const loadSubjects = () => {
    setLoading(true);
    try {
      // Get subjects from AppState.subjects or fallback to DEFAULT_SUBJECTS
      let subjectsList = AppState.subjects || [];
      
      // If AppState.subjects is empty, use DEFAULT_SUBJECTS
      if (subjectsList.length === 0 && DEFAULT_SUBJECTS && DEFAULT_SUBJECTS.length > 0) {
        console.log("Loading subjects from DEFAULT_SUBJECTS");
        subjectsList = DEFAULT_SUBJECTS;
        // Also update AppState for consistency
        AppState.subjects = DEFAULT_SUBJECTS;
      }
      
      // Filter subjects based on selected course and semester
      const filtered = subjectsList.filter(s => 
        s.course === selectedCourse && 
        s.semester === selectedSemester
      );
      
      console.log(`Found ${filtered.length} subjects for ${selectedCourse} Semester ${selectedSemester}:`, filtered);
      setAvailableSubjects(filtered);
    } catch (error) {
      console.error("Error loading subjects:", error);
      setAvailableSubjects([]);
    } finally {
      setLoading(false);
    }
  };

  const loadExistingData = () => {
    try {
      const existing = AppState.semesterDetails?.[selectedCourse]?.[selectedSemester];
      if (existing) {
        setSubjects(existing.subjects || []);
        setDeadline(existing.preferenceDeadline || "");
        setNumberOfSections(existing.numberOfSections || 1);
        setSectionNames(existing.sectionNames || []);
      } else {
        setSubjects([]);
        setDeadline("");
        // Only reset sections if it's the first semester
        if (selectedSemester === 1) {
          setNumberOfSections(1);
          setSectionNames([]);
        } else {
          // For other semesters, use the sections from semester 1 if available
          const semester1Data = AppState.semesterDetails?.[selectedCourse]?.[1];
          if (semester1Data && semester1Data.numberOfSections) {
            setNumberOfSections(semester1Data.numberOfSections);
            setSectionNames(semester1Data.sectionNames || []);
          }
        }
      }
    } catch (error) {
      console.error("Error loading existing data:", error);
      setSubjects([]);
    }
  };

  const handleNumberOfSectionsChange = (value) => {
    const num = parseInt(value);
    setNumberOfSections(num);
    
    // Generate default section names (A, B, C, ...)
    const defaultNames = [];
    for (let i = 0; i < num; i++) {
      defaultNames.push(String.fromCharCode(65 + i)); // A, B, C, ...
    }
    setSectionNames(defaultNames);
  };

  const handleSectionNameChange = (index, newName) => {
    const updatedNames = [...sectionNames];
    updatedNames[index] = newName;
    setSectionNames(updatedNames);
  };

  const handleAddSubject = (subjectId) => {
    if (!subjects.includes(subjectId)) {
      setSubjects([...subjects, subjectId]);
    }
  };

  const handleRemoveSubject = (subjectId) => {
    setSubjects(subjects.filter(id => id !== subjectId));
  };

  const handleAddSemester = () => {
    const result = AppState.addSemesterForCourse(selectedCourse, newSemesterNum);
    if (!result?.ok) {
      uiError(result?.error || "Could not add semester");
      return;
    }
    uiSuccess(`Semester ${result.semester} added for ${selectedCourse}.`);
    setNewSemesterNum("");
    setSelectedSemester(result.semester);
    refreshSemesterList();
    window.dispatchEvent(new Event("storage"));
  };

  const handleSave = () => {
    if (subjects.length === 0) {
      alert("Please add at least one subject");
      return;
    }

    if (selectedSemester === 1 && numberOfSections < 1) {
      alert("Please specify at least 1 section");
      return;
    }

    if (selectedSemester === 1 && sectionNames.some(name => !name.trim())) {
      alert("Please provide names for all sections");
      return;
    }

    // Initialize semesterDetails if not exists
    if (!AppState.semesterDetails) {
      AppState.semesterDetails = {};
    }
    if (!AppState.semesterDetails[selectedCourse]) {
      AppState.semesterDetails[selectedCourse] = {};
    }

    AppState.updateSemesterDetails(selectedCourse, selectedSemester, {
      subjects,
      preferenceDeadline: deadline,
      numberOfSections: numberOfSections,
      sectionNames: sectionNames,
      subjectListStatus: "draft",
      sectionMappingStatus: "locked",
    });

    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, { isFloated: false });
    formStatus.activeAcademicSemester = selectedSemester;
    saveToStorage(STORAGE_KEYS.FORM_STATUS, formStatus);

    AppState.submitSemesterSubjectListForDean(selectedCourse, selectedSemester);
    window.dispatchEvent(new Event("storage"));

    // If this is semester 1, propagate the same section configuration to all other semesters
    if (selectedSemester === 1) {
      const otherSemesters = (AppState.getSemestersForCourse?.(selectedCourse) || SEMESTERS).filter((s) => s !== 1);
      otherSemesters.forEach(semester => {
        const semesterData = AppState.semesterDetails[selectedCourse]?.[semester];
        
        // Only update if the semester doesn't have its own section configuration
        if (!semesterData || !semesterData.numberOfSections) {
          AppState.updateSemesterDetails(selectedCourse, semester, {
            subjects: semesterData?.subjects || [],
            preferenceDeadline: semesterData?.preferenceDeadline || "",
            numberOfSections: numberOfSections,
            sectionNames: sectionNames,
          });
        }
      });
      
      alert(`Semester details saved and submitted to Dean for approval! Section configuration (${numberOfSections} section${numberOfSections > 1 ? 's' : ''}) has been applied to all semesters.`);
    } else {
      alert("Semester details saved and submitted to Dean for approval.");
    }
  };

  const canEditSections = selectedSemester === 1 || 
    (selectedSemester > 1 && (!AppState.semesterDetails?.[selectedCourse]?.[1]?.numberOfSections));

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
    <Card>
      <Title level={4}>Step 1: Configure Semester Details (Director)</Title>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, marginBottom: 16 }}>
        <Select
          label="Course"
          value={selectedCourse}
          onChange={e => {
            setSelectedCourse(e.target.value);
            const list = AppState.getSemestersForCourse?.(e.target.value) || SEMESTERS;
            setSelectedSemester(list[list.length - 1] ?? 1);
          }}
          options={COURSES.map(c => ({ value: c, label: c }))}
        />
        <Select
          label="Semester"
          value={selectedSemester}
          onChange={e => setSelectedSemester(parseInt(e.target.value, 10))}
          options={semesterOptions.map(s => ({ value: s, label: `Semester ${s}` }))}
        />
      </div>

      <div
        style={{
          marginBottom: 24,
          padding: 16,
          borderRadius: 12,
          border: `1px solid ${C.border}`,
          background: C.accent.purpleBg,
        }}
      >
        <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: C.text.primary }}>
          Add new semester
        </p>
        <p style={{ margin: "0 0 12px", fontSize: 12, color: C.text.secondary }}>
          Creates a semester configuration for {selectedCourse}. Section layout is inherited from the previous semester when possible. Changes sync across the app automatically.
        </p>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-end", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 140px", minWidth: 120 }}>
            <Input
              label="Semester number"
              type="number"
              min="1"
              max="12"
              value={newSemesterNum}
              onChange={e => setNewSemesterNum(e.target.value)}
              placeholder="e.g. 5"
            />
          </div>
          <Button type="button" variant="primary" onClick={handleAddSemester} disabled={!newSemesterNum}>
            + Add semester
          </Button>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 11, color: C.text.tertiary }}>
          Configured: {semesterOptions.map(s => `Sem ${s}`).join(", ") || "None"}
        </p>
      </div>

      {/* Section Configuration - Only editable for Semester 1 or if no sections configured */}
      {(selectedSemester === 1 || canEditSections) && (
        <div style={{ marginBottom: 24, padding: 16, background: C.cardHover, borderRadius: 12 }}>
          <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
            Section Configuration {selectedSemester === 1 && "(This will apply to all semesters)"}
          </h5>
          
          <Input
            label="Number of Sections"
            type="number"
            min="1"
            max="26"
            value={numberOfSections}
            onChange={e => handleNumberOfSectionsChange(e.target.value)}
            helperText="Number of sections for this course (max 26)"
          />

          {numberOfSections > 0 && (
            <div style={{ marginTop: 16 }}>
              <label style={{ display: "block", marginBottom: 8, color: C.text.secondary, fontSize: 13 }}>
                Section Names
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12 }}>
                {sectionNames.map((name, index) => (
                  <Input
                    key={index}
                    label={`Section ${index + 1}`}
                    value={name}
                    onChange={e => handleSectionNameChange(index, e.target.value)}
                    placeholder={`Section ${String.fromCharCode(65 + index)}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Display existing section config for other semesters */}
      {selectedSemester > 1 && !canEditSections && numberOfSections > 0 && (
        <div style={{ marginBottom: 24, padding: 16, background: C.cardHover, borderRadius: 12 }}>
          <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
            Section Configuration (Inherited from Semester 1)
          </h5>
          <div style={{ color: C.text.primary, fontSize: 13 }}>
            <strong>Number of Sections:</strong> {numberOfSections}<br/>
            <strong>Sections:</strong> {sectionNames.join(", ")}
          </div>
        </div>
      )}

      <Input
        label="Preference Submission Deadline"
        type="datetime-local"
        value={deadline}
        onChange={e => setDeadline(e.target.value)}
      />

      <div style={{ marginBottom: 24 }}>
        <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
          Available Subjects {availableSubjects.length > 0 ? `(${availableSubjects.length})` : ""}
        </h5>
        {availableSubjects.length === 0 ? (
          <div style={{ 
            padding: 20, 
            background: C.accent.redBg, 
            borderRadius: 8,
            textAlign: "center"
          }}>
            <p style={{ color: C.accent.red, margin: 0 }}>
              ⚠️ No subjects found for {selectedCourse} Semester {selectedSemester}
            </p>
            <p style={{ color: C.text.secondary, fontSize: 12, marginTop: 8 }}>
              Please ensure subjects are properly configured in the Subject Management panel.
            </p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8 }}>
            {availableSubjects.map(subject => (
              <button
                key={subject.id}
                onClick={() => handleAddSubject(subject.id)}
                disabled={subjects.includes(subject.id)}
                style={{
                  padding: "10px",
                  background: subjects.includes(subject.id) ? C.accent.greenBg : "transparent",
                  border: `1px solid ${subjects.includes(subject.id) ? C.accent.green : C.border}`,
                  borderRadius: 8,
                  color: subjects.includes(subject.id) ? C.accent.green : C.text.primary,
                  fontSize: 13,
                  cursor: subjects.includes(subject.id) ? "default" : "pointer",
                  textAlign: "left",
                }}
              >
                <strong>{subject.name}</strong>
                <br />
                <span style={{ fontSize: 11, color: C.text.tertiary }}>
                  {subject.code} | {subject.subjectType} | {subject.credits} credits
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h5 style={{ color: C.text.secondary, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
          Selected Subjects ({subjects.length})
        </h5>
        {subjects.length === 0 ? (
          <p style={{ color: C.text.tertiary, fontSize: 13, textAlign: "center", padding: "20px 0" }}>
            No subjects selected yet. Click on subjects above to add them.
          </p>
        ) : (
          subjects.map(subjectId => {
            const subject = availableSubjects.find(s => s.id === subjectId) || 
                           AppState.subjects?.find(s => s.id === subjectId) ||
                           DEFAULT_SUBJECTS.find(s => s.id === subjectId);
            return (
              <div key={subjectId} style={{ marginBottom: 12, padding: 16, background: C.cardHover, borderRadius: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ color: C.text.primary, fontWeight: 600 }}>{subject?.name || subjectId}</span>
                    <br />
                    <span style={{ fontSize: 12, color: C.text.tertiary }}>
                      {subject?.code} | {subject?.subjectType} | {subject?.credits} credits
                    </span>
                  </div>
                  <button 
                    onClick={() => handleRemoveSubject(subjectId)}
                    style={{ 
                      color: C.accent.red, 
                      background: "none", 
                      border: "none", 
                      cursor: "pointer", 
                      fontSize: 20,
                      padding: "8px 12px",
                      borderRadius: 6
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <Button
        onClick={handleSave}
        variant="success"
        fullWidth
        size="lg"
        style={{ marginTop: 20 }}
        disabled={availableSubjects.length === 0}
      >
        Save Semester Details
      </Button>
    </Card>
  );
}