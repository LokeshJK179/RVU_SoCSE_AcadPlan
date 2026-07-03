// // src/components/faculty/FacultyDetailedCourseForm.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Input, Select } from "../common";
// import { AppState } from "../../AppState";
// import { SECTIONS } from "../../data/mockData";
// import { C } from "../../styles/theme";

// export function FacultyDetailedCourseForm({ faculty, allocatedSubjects, onComplete }) {
//   const [courseDetails, setCourseDetails] = useState([]);
  
//   useEffect(() => {
//     // Build course details from allocated subjects
//     const details = allocatedSubjects.map((subjectId, index) => {
//       const subject = AppState.subjects.find(s => s.id === subjectId);
      
//       let semester = 1;
//       const SEMESTERS = [1, 2];
//       SEMESTERS.forEach(s => {
//         const semesterDetails = AppState.semesterDetails[faculty.course]?.[s];
//         if (semesterDetails && semesterDetails.subjects && semesterDetails.subjects.includes(subjectId)) {
//           semester = s;
//         }
//       });
      
//       return {
//         id: Date.now() + index,
//         facultyId: faculty.id,
//         facultyName: faculty.name,
//         course: faculty.course,
//         semester,
//         subjectId,
//         subjectName: subject?.name || "",
//         subjectCode: subject?.code || "",
//         credits: subject?.credits || 3,
//         modules: subject?.modules || 4,
//         type: subject?.type || "Theory",
//         theoryClassesPerWeek: subject?.theoryClassesPerWeek || 0,
//         labPeriodsPerWeek: subject?.labPeriodsPerWeek || 0,
//         totalWeeklyClasses: subject?.totalWeeklyClasses || 0,
//         sections: SECTIONS,
//         coordinatorStatus: "pending",
//         deanStatus: "pending",
//         coordinatorFeedback: "",
//         deanFeedback: "",
//       };
//     });
//     setCourseDetails(details);
//   }, [allocatedSubjects, faculty]);
  
//   const updateDetail = (index, field, value) => {
//     const newDetails = [...courseDetails];
//     newDetails[index][field] = value;
    
//     if (field === 'theoryClassesPerWeek' || field === 'labPeriodsPerWeek') {
//       newDetails[index].totalWeeklyClasses = 
//         (newDetails[index].theoryClassesPerWeek || 0) + 
//         (newDetails[index].labPeriodsPerWeek || 0);
//     }
    
//     setCourseDetails(newDetails);
//   };
  
//   const handleSubmit = () => {
//     AppState.submitCourseDetails(faculty.id, courseDetails);
//     onComplete();
//   };
  
//   return (
//     <Card>
//       <Title level={4}>Detailed Course Information Form</Title>
//       <p style={{ color: C.accent.green, fontSize: 13, marginBottom: 20 }}>
//         Your subject preferences have been approved! Please review the course details for {faculty.course}.
//       </p>
      
//       {courseDetails.map((detail, index) => (
//         <div key={index} style={{ marginBottom: 24, padding: 16, background: C.cardHover, borderRadius: 12 }}>
//           <h5 style={{ color: C.accent.blue, fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{detail.subjectName}</h5>
//           <p style={{ color: C.text.tertiary, fontSize: 12, marginBottom: 12 }}>Semester {detail.semester} | Code: {detail.subjectCode}</p>
          
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 12 }}>
//             <Input 
//               label="Credits" 
//               type="number" 
//               min="1" 
//               max="5" 
//               value={detail.credits} 
//               onChange={e => updateDetail(index, "credits", parseInt(e.target.value))}
//             />
//             <Input 
//               label="Modules" 
//               type="number" 
//               min="1" 
//               max="10" 
//               value={detail.modules} 
//               onChange={e => updateDetail(index, "modules", parseInt(e.target.value))}
//             />
//             <Select 
//               label="Type" 
//               value={detail.type} 
//               onChange={e => updateDetail(index, "type", e.target.value)}
//               options={[
//                 { value: "Theory", label: "Theory" },
//                 { value: "Lab", label: "Lab" },
//                 { value: "Both", label: "Both" }
//               ]}
//             />
//           </div>
          
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 12 }}>
//             <Input 
//               label="Theory Classes/Week" 
//               type="number" 
//               min="0" 
//               max="5" 
//               value={detail.theoryClassesPerWeek} 
//               onChange={e => updateDetail(index, "theoryClassesPerWeek", parseInt(e.target.value))}
//             />
//             <Input 
//               label="Lab Periods/Week" 
//               type="number" 
//               min="0" 
//               max="10" 
//               value={detail.labPeriodsPerWeek} 
//               onChange={e => updateDetail(index, "labPeriodsPerWeek", parseInt(e.target.value))}
//             />
//           </div>
          
//           <div style={{ padding: 12, background: C.surface, borderRadius: 8 }}>
//             <p style={{ color: C.accent.gold, fontSize: 13 }}>Total Weekly Classes per Section: {detail.totalWeeklyClasses}</p>
//             <p style={{ color: C.accent.gold, fontSize: 13 }}>Total Sessions (3 sections): {detail.totalWeeklyClasses * 3}</p>
//           </div>
//         </div>
//       ))}
      
//       <Button onClick={handleSubmit} variant="success" fullWidth size="lg">
//         Submit Detailed Course Information
//       </Button>
//     </Card>
//   );
// }

// // src/components/faculty/FacultyDetailedCourseForm.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Button, Input, Select, Badge } from "../common";
// import { AppState } from "../../AppState";
// import { SECTIONS } from "../../data/mockData";
// import { useC } from "../../context/ThemeContext";
// import { uiConfirm } from "../../utils/uiNotify";

// export function FacultyDetailedCourseForm({ faculty, allocatedSubjects, onComplete }) {
//   const C = useC();
//   const [courseDetails, setCourseDetails] = useState([]);
//   const [originalValues, setOriginalValues] = useState({});
  
//   /* Sync form rows when allocated subjects / faculty context change (prop-driven form). */
//   useEffect(() => {
//     const originalsPatch = {};
//     const details = allocatedSubjects.map((subjectId, index) => {
//       const subject = AppState.subjects.find(s => s.id === subjectId);

//       let semester = 1;
//       const SEMS = [1, 2];
//       SEMS.forEach((s) => {
//         const semesterDetails = AppState.semesterDetails[faculty.course]?.[s];
//         if (semesterDetails?.subjects?.includes(subjectId)) {
//           semester = s;
//         }
//       });

//       const existingDetail = AppState.courseDetails.find(
//         (c) =>
//           c.facultyId === faculty.id &&
//           c.subjectId === subjectId &&
//           c.semester === semester
//       );

//       if (existingDetail) {
//         originalsPatch[subjectId] = {
//           credits: existingDetail.credits,
//           modules: existingDetail.modules,
//           theoryClassesPerWeek: existingDetail.theoryClassesPerWeek,
//           labPeriodsPerWeek: existingDetail.labPeriodsPerWeek,
//           type: existingDetail.type,
//         };
//         return existingDetail;
//       }

//       return {
//         id: Date.now() + index,
//         facultyId: faculty.id,
//         facultyName: faculty.name,
//         course: faculty.course,
//         semester,
//         subjectId,
//         subjectName: subject?.name || "",
//         subjectCode: subject?.code || "",
//         credits: subject?.credits || 3,
//         modules: subject?.modules || 4,
//         type: subject?.type || "Theory",
//         theoryClassesPerWeek: subject?.theoryClassesPerWeek || 0,
//         labPeriodsPerWeek: subject?.labPeriodsPerWeek || 0,
//         totalWeeklyClasses: subject?.totalWeeklyClasses || 0,
//         sections: SECTIONS,
//         coordinatorStatus: "pending",
//         deanStatus: "pending",
//         coordinatorFeedback: "",
//         deanFeedback: "",
//       };
//     });
//     /* eslint-disable react-hooks/set-state-in-effect -- batch-init from props */
//     setCourseDetails(details);
//     setOriginalValues((prev) => ({ ...prev, ...originalsPatch }));
//     /* eslint-enable react-hooks/set-state-in-effect */
//   }, [allocatedSubjects, faculty]);
  
//   const updateDetail = (index, field, value) => {
//     const newDetails = [...courseDetails];
//     newDetails[index][field] = value;
    
//     if (field === 'theoryClassesPerWeek' || field === 'labPeriodsPerWeek') {
//       newDetails[index].totalWeeklyClasses = 
//         (newDetails[index].theoryClassesPerWeek || 0) + 
//         (newDetails[index].labPeriodsPerWeek || 0);
//     }
    
//     // Track if this field changed from original
//     const subjectId = newDetails[index].subjectId;
//     const original = originalValues[subjectId];
//     if (original && original[field] !== value) {
//       newDetails[index].hasChanges = true;
//       newDetails[index].deanStatus = "pending"; // Reset to pending if changed
//     } else if (original && original[field] === value) {
//       // Check if any other fields have changes
//       const hasAnyChanges = Object.keys(original).some(key => 
//         original[key] !== newDetails[index][key]
//       );
//       newDetails[index].hasChanges = hasAnyChanges;
//       newDetails[index].deanStatus = hasAnyChanges ? "pending" : "approved";
//     }
    
//     setCourseDetails(newDetails);
//   };
  
//   const handleSubmit = async () => {
//     const hasChanges = courseDetails.some(d => d.hasChanges);
//     if (hasChanges) {
//       const ok = await uiConfirm({
//         title: "Submit updated course details?",
//         message:
//           "You've made changes to course details. This will require Dean's approval. Continue?",
//         confirmText: "Submit",
//         cancelText: "Cancel",
//       });
//       if (!ok) return;
//     }

//     AppState.submitCourseDetails(faculty.id, courseDetails);
//     onComplete();
//   };
  
//   // Helper to check if a field has changed
//   const hasFieldChanged = (subjectId, field, currentValue) => {
//     const original = originalValues[subjectId];
//     return original && original[field] !== currentValue;
//   };
  
//   return (
//     <Card>
//       <Title level={4}>Detailed Course Information Form</Title>
//       <p style={{ color: C.accent.green, fontSize: 13, marginBottom: 20 }}>
//         Your subject preferences have been approved! Please review the course details for {faculty.course}.
//       </p>
      
//       {/* Show auto-approve notice */}
//       <div style={{ 
//         padding: 12, 
//         background: C.accent.blueBg, 
//         borderRadius: 8, 
//         marginBottom: 20,
//         borderLeft: `4px solid ${C.accent.blue}`
//       }}>
//         <p style={{ color: C.text.secondary, fontSize: 13, margin: 0 }}>
//           ℹ️ <strong>Auto-Approval Notice:</strong> If you don't make any changes, courses will be automatically approved. 
//           Any changes will require Dean's approval.
//         </p>
//       </div>
      
//       {courseDetails.map((detail, index) => {
//         const hasChanges = hasFieldChanged(detail.subjectId, 'credits', detail.credits) ||
//                           hasFieldChanged(detail.subjectId, 'modules', detail.modules) ||
//                           hasFieldChanged(detail.subjectId, 'theoryClassesPerWeek', detail.theoryClassesPerWeek) ||
//                           hasFieldChanged(detail.subjectId, 'labPeriodsPerWeek', detail.labPeriodsPerWeek);
        
//         return (
//           <div key={index} style={{ 
//             marginBottom: 24, 
//             padding: 16, 
//             background: C.cardHover, 
//             borderRadius: 12,
//             border: hasChanges ? `2px solid ${C.accent.gold}` : 'none'
//           }}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
//               <h5 style={{ color: C.accent.blue, fontWeight: 600, fontSize: 16 }}>{detail.subjectName}</h5>
//               {hasChanges && (
//                 <Badge variant="warning">Changes Detected - Pending Approval</Badge>
//               )}
//               {!hasChanges && detail.deanStatus === "approved" && (
//                 <Badge variant="success">Auto-Approved</Badge>
//               )}
//             </div>
            
//             <p style={{ color: C.text.tertiary, fontSize: 12, marginBottom: 12 }}>Semester {detail.semester} | Code: {detail.subjectCode}</p>
            
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 12 }}>
//               <div>
//                 <Input 
//                   label="Credits" 
//                   type="number" 
//                   min="1" 
//                   max="5" 
//                   value={detail.credits} 
//                   onChange={e => updateDetail(index, "credits", parseInt(e.target.value))}
//                 />
//                 {hasFieldChanged(detail.subjectId, 'credits', detail.credits) && (
//                   <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
//                     Changed from {originalValues[detail.subjectId]?.credits}
//                   </p>
//                 )}
//               </div>
              
//               <div>
//                 <Input 
//                   label="Modules" 
//                   type="number" 
//                   min="1" 
//                   max="10" 
//                   value={detail.modules} 
//                   onChange={e => updateDetail(index, "modules", parseInt(e.target.value))}
//                 />
//                 {hasFieldChanged(detail.subjectId, 'modules', detail.modules) && (
//                   <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
//                     Changed from {originalValues[detail.subjectId]?.modules}
//                   </p>
//                 )}
//               </div>
              
//               <Select 
//                 label="Type" 
//                 value={detail.type} 
//                 onChange={e => updateDetail(index, "type", e.target.value)}
//                 options={[
//                   { value: "Theory", label: "Theory" },
//                   { value: "Lab", label: "Lab" },
//                   { value: "Both", label: "Both" }
//                 ]}
//               />
//             </div>
            
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 12 }}>
//               <div>
//                 <Input 
//                   label="Theory Classes/Week" 
//                   type="number" 
//                   min="0" 
//                   max="5" 
//                   value={detail.theoryClassesPerWeek} 
//                   onChange={e => updateDetail(index, "theoryClassesPerWeek", parseInt(e.target.value))}
//                 />
//                 {hasFieldChanged(detail.subjectId, 'theoryClassesPerWeek', detail.theoryClassesPerWeek) && (
//                   <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
//                     Changed from {originalValues[detail.subjectId]?.theoryClassesPerWeek}
//                   </p>
//                 )}
//               </div>
              
//               <div>
//                 <Input 
//                   label="Lab Periods/Week" 
//                   type="number" 
//                   min="0" 
//                   max="10" 
//                   value={detail.labPeriodsPerWeek} 
//                   onChange={e => updateDetail(index, "labPeriodsPerWeek", parseInt(e.target.value))}
//                 />
//                 {hasFieldChanged(detail.subjectId, 'labPeriodsPerWeek', detail.labPeriodsPerWeek) && (
//                   <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
//                     Changed from {originalValues[detail.subjectId]?.labPeriodsPerWeek}
//                   </p>
//                 )}
//               </div>
//             </div>
            
//             <div style={{ padding: 12, background: C.surface, borderRadius: 8 }}>
//               <p style={{ color: C.accent.gold, fontSize: 13 }}>Total Weekly Classes per Section: {detail.totalWeeklyClasses}</p>
//               <p style={{ color: C.accent.gold, fontSize: 13 }}>Total Sessions (3 sections): {detail.totalWeeklyClasses * 3}</p>
//             </div>
//           </div>
//         );
//       })}
      
//       <Button onClick={handleSubmit} variant="success" fullWidth size="lg">
//         Submit Detailed Course Information
//       </Button>
//     </Card>
//   );
// }

// src/components/faculty/FacultyDetailedCourseForm.jsx
import { useState, useEffect } from "react";
import { Card, Title, Button, Input, Select, Badge } from "../common";
import { AppState } from "../../AppState";
import { SECTIONS, DEFAULT_SUBJECTS } from "../../data/mockData";
import { useC } from "../../context/ThemeContext";
import { uiConfirm } from "../../utils/uiNotify";
import * as sectionAlloc from "../../services/sectionAllocation";

export function FacultyDetailedCourseForm({ faculty, allocatedSubjects, onComplete }) {
  const C = useC();
  const [courseDetails, setCourseDetails] = useState([]);
  const [originalValues, setOriginalValues] = useState({});
  const [loading, setLoading] = useState(true);
  
  /* Sync form rows when allocated subjects / faculty context change (prop-driven form). */
  useEffect(() => {
    if (!allocatedSubjects || allocatedSubjects.length === 0) {
      setLoading(false);
      return;
    }
    
    const originalsPatch = {};
    const details = allocatedSubjects.map((subjectId, index) => {
      // Find subject from AppState.subjects or fallback to DEFAULT_SUBJECTS
      let subject = AppState.subjects?.find(s => s.id === subjectId);
      if (!subject) {
        subject = DEFAULT_SUBJECTS.find(s => s.id === subjectId);
      }
      
      if (!subject) {
        console.warn(`Subject not found for ID: ${subjectId}`);
        return null;
      }

      // Find semester from semesterDetails or use subject.semester
      let semester = subject.semester || 1;
      try {
        const semesterDetails = AppState.semesterDetails || {};
        const courseDetails = semesterDetails[faculty?.course] || {};
        
        for (const s of [1, 2]) {
          const semesterData = courseDetails[s];
          if (semesterData?.subjects?.includes(subjectId)) {
            semester = s;
            break;
          }
        }
      } catch (error) {
        console.warn("Error finding semester, using default:", error);
      }

      // Check for existing course detail
      let existingDetail = null;
      try {
        const courseDetailsList = AppState.courseDetails || [];
        existingDetail = courseDetailsList.find(
          (c) =>
            c.facultyId === faculty?.id &&
            c.subjectId === subjectId &&
            c.semester === semester
        );
      } catch (error) {
        console.warn("Error finding existing course detail:", error);
      }

      if (existingDetail) {
        originalsPatch[subjectId] = {
          credits: existingDetail.credits,
          modules: existingDetail.modules,
          theoryClassesPerWeek: existingDetail.theoryClassesPerWeek,
          labPeriodsPerWeek: existingDetail.labPeriodsPerWeek,
          type: existingDetail.type,
        };
        return existingDetail;
      }

      // Create new course detail
      return {
        id: Date.now() + index,
        facultyId: faculty?.id,
        facultyName: faculty?.name,
        course: faculty?.course,
        semester,
        subjectId,
        subjectName: subject?.name || "",
        subjectCode: subject?.code || "",
        credits: subject?.credits || 3,
        modules: subject?.modules || 4,
        type: subject?.type || "Theory",
        theoryClassesPerWeek: subject?.theoryClassesPerWeek || 0,
        labPeriodsPerWeek: subject?.labPeriodsPerWeek || 0,
        totalWeeklyClasses: subject?.totalWeeklyClasses || 0,
        sections:
          sectionAlloc.getDeanApprovedSectionNames(
            AppState.semesterDetails,
            faculty?.course || "BTech",
            semester
          ) ||
          sectionAlloc.getSectionNames(AppState.semesterDetails, faculty?.course || "BTech", semester) ||
          SECTIONS ||
          ["A", "B", "C"],
        coordinatorStatus: "pending",
        deanStatus: "pending",
        coordinatorFeedback: "",
        deanFeedback: "",
        hasChanges: false
      };
    }).filter(d => d !== null); // Remove null entries
    
    setCourseDetails(details);
    setOriginalValues((prev) => ({ ...prev, ...originalsPatch }));
    setLoading(false);
  }, [allocatedSubjects, faculty]);
  
  const updateDetail = (index, field, value) => {
    const newDetails = [...courseDetails];
    newDetails[index][field] = value;
    
    if (field === 'theoryClassesPerWeek' || field === 'labPeriodsPerWeek') {
      newDetails[index].totalWeeklyClasses = 
        (newDetails[index].theoryClassesPerWeek || 0) + 
        (newDetails[index].labPeriodsPerWeek || 0);
    }
    
    // Track if this field changed from original
    const subjectId = newDetails[index].subjectId;
    const original = originalValues[subjectId];
    if (original && original[field] !== value) {
      newDetails[index].hasChanges = true;
      newDetails[index].deanStatus = "pending"; // Reset to pending if changed
    } else if (original && original[field] === value) {
      // Check if any other fields have changes
      const hasAnyChanges = Object.keys(original).some(key => 
        original[key] !== newDetails[index][key]
      );
      newDetails[index].hasChanges = hasAnyChanges;
      newDetails[index].deanStatus = hasAnyChanges ? "pending" : "approved";
    } else if (!original && value !== newDetails[index][field]) {
      newDetails[index].hasChanges = true;
      newDetails[index].deanStatus = "pending";
    }
    
    setCourseDetails(newDetails);
  };
  
  const handleSubmit = async () => {
    if (!courseDetails.length) {
      alert("No course details to submit");
      return;
    }
    
    const hasChanges = courseDetails.some(d => d.hasChanges);
    if (hasChanges) {
      const ok = await uiConfirm({
        title: "Submit updated course details?",
        message:
          "You've made changes to course details. This will require Dean's approval. Continue?",
        confirmText: "Submit",
        cancelText: "Cancel",
      });
      if (!ok) return;
    }

    if (AppState.submitCourseDetails) {
      AppState.submitCourseDetails(faculty?.id, courseDetails);
    } else {
      // Fallback: save to storage directly
      const existingDetails = AppState.courseDetails || [];
      const updatedDetails = existingDetails.filter(d => d.facultyId !== faculty?.id);
      updatedDetails.push(...courseDetails);
      AppState.courseDetails = updatedDetails;
      
      const { saveToStorage, STORAGE_KEYS } = await import("../../utils/storage");
      saveToStorage(STORAGE_KEYS.COURSE_DETAILS, updatedDetails);
    }
    
    onComplete();
  };
  
  // Helper to check if a field has changed
  const hasFieldChanged = (subjectId, field, currentValue) => {
    const original = originalValues[subjectId];
    return original && original[field] !== currentValue;
  };
  
  if (loading) {
    return (
      <Card>
        <div style={{ textAlign: "center", padding: 40 }}>
          <p>Loading course details...</p>
        </div>
      </Card>
    );
  }
  
  if (!courseDetails.length) {
    return (
      <Card>
        <div style={{ textAlign: "center", padding: 40 }}>
          <p style={{ color: C.accent.red, marginBottom: 16 }}>No allocated subjects found</p>
          <p style={{ color: C.text.secondary, fontSize: 13 }}>
            Please contact the Director to allocate subjects first.
          </p>
          <Button onClick={onComplete} variant="primary">
            Back to Dashboard
          </Button>
        </div>
      </Card>
    );
  }
  
  return (
    <Card>
      <Title level={4}>Detailed Course Information Form</Title>
      <p style={{ color: C.accent.green, fontSize: 13, marginBottom: 20 }}>
        Your subject preferences have been approved! Please review the course details for {faculty?.course}.
      </p>
      
      {/* Show auto-approve notice */}
      <div style={{ 
        padding: 12, 
        background: C.accent.blueBg, 
        borderRadius: 8, 
        marginBottom: 20,
        borderLeft: `4px solid ${C.accent.blue}`
      }}>
        <p style={{ color: C.text.secondary, fontSize: 13, margin: 0 }}>
          ℹ️ <strong>Auto-Approval Notice:</strong> If you don't make any changes, courses will be automatically approved. 
          Any changes will require Dean's approval.
        </p>
      </div>
      
      {courseDetails.map((detail, index) => {
        const hasChanges = hasFieldChanged(detail.subjectId, 'credits', detail.credits) ||
                          hasFieldChanged(detail.subjectId, 'modules', detail.modules) ||
                          hasFieldChanged(detail.subjectId, 'theoryClassesPerWeek', detail.theoryClassesPerWeek) ||
                          hasFieldChanged(detail.subjectId, 'labPeriodsPerWeek', detail.labPeriodsPerWeek);
        
        return (
          <div key={detail.id || index} style={{ 
            marginBottom: 24, 
            padding: 16, 
            background: C.cardHover, 
            borderRadius: 12,
            border: hasChanges ? `2px solid ${C.accent.gold}` : `1px solid ${C.border}`
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <h5 style={{ color: C.accent.blue, fontWeight: 600, fontSize: 16 }}>{detail.subjectName}</h5>
              {hasChanges && (
                <Badge variant="warning">Changes Detected - Pending Approval</Badge>
              )}
              {!hasChanges && detail.deanStatus === "approved" && (
                <Badge variant="success">Auto-Approved</Badge>
              )}
            </div>
            
            <p style={{ color: C.text.tertiary, fontSize: 12, marginBottom: 12 }}>Semester {detail.semester} | Code: {detail.subjectCode}</p>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 12 }}>
              <div>
                <Input 
                  label="Credits" 
                  type="number" 
                  min="1" 
                  max="5" 
                  value={detail.credits} 
                  onChange={e => updateDetail(index, "credits", parseInt(e.target.value) || 0)}
                />
                {hasFieldChanged(detail.subjectId, 'credits', detail.credits) && originalValues[detail.subjectId] && (
                  <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
                    Changed from {originalValues[detail.subjectId]?.credits}
                  </p>
                )}
              </div>
              
              <div>
                <Input 
                  label="Modules" 
                  type="number" 
                  min="1" 
                  max="10" 
                  value={detail.modules} 
                  onChange={e => updateDetail(index, "modules", parseInt(e.target.value) || 0)}
                />
                {hasFieldChanged(detail.subjectId, 'modules', detail.modules) && originalValues[detail.subjectId] && (
                  <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
                    Changed from {originalValues[detail.subjectId]?.modules}
                  </p>
                )}
              </div>
              
              <Select 
                label="Type" 
                value={detail.type} 
                onChange={e => updateDetail(index, "type", e.target.value)}
                options={[
                  { value: "Theory", label: "Theory" },
                  { value: "Lab", label: "Lab" },
                  { value: "Both", label: "Both" }
                ]}
              />
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 12 }}>
              <div>
                <Input 
                  label="Theory Classes/Week" 
                  type="number" 
                  min="0" 
                  max="6" 
                  value={detail.theoryClassesPerWeek} 
                  onChange={e => updateDetail(index, "theoryClassesPerWeek", parseInt(e.target.value) || 0)}
                />
                {hasFieldChanged(detail.subjectId, 'theoryClassesPerWeek', detail.theoryClassesPerWeek) && originalValues[detail.subjectId] && (
                  <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
                    Changed from {originalValues[detail.subjectId]?.theoryClassesPerWeek}
                  </p>
                )}
              </div>
              
              <div>
                <Input 
                  label="Lab Periods/Week" 
                  type="number" 
                  min="0" 
                  max="8" 
                  value={detail.labPeriodsPerWeek} 
                  onChange={e => updateDetail(index, "labPeriodsPerWeek", parseInt(e.target.value) || 0)}
                />
                {hasFieldChanged(detail.subjectId, 'labPeriodsPerWeek', detail.labPeriodsPerWeek) && originalValues[detail.subjectId] && (
                  <p style={{ color: C.accent.gold, fontSize: 11, marginTop: 4 }}>
                    Changed from {originalValues[detail.subjectId]?.labPeriodsPerWeek}
                  </p>
                )}
              </div>
            </div>
            
            <div style={{ padding: 12, background: C.surface, borderRadius: 8 }}>
              <p style={{ color: C.accent.gold, fontSize: 13 }}>
                <strong>Total Weekly Classes per Section:</strong> {detail.totalWeeklyClasses}
              </p>
              <p style={{ color: C.accent.gold, fontSize: 13 }}>
                <strong>Total Sessions (3 sections):</strong> {(detail.totalWeeklyClasses || 0) * 3}
              </p>
            </div>
          </div>
        );
      })}
      
      <Button onClick={handleSubmit} variant="success" fullWidth size="lg">
        Submit Detailed Course Information
      </Button>
    </Card>
  );
}