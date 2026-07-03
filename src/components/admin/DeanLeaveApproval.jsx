// src/components/dean/DeanLeaveApproval.jsx
import { useState, useEffect, useCallback } from "react";
import { Card, Title, Badge, Button, Select } from "../common";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../../utils/storage";
import { AppState } from "../../AppState";
import { C } from "../../styles/theme";
import { FACULTY_SUBJECTS_MAPPING, DEFAULT_SUBJECTS } from "../../data/mockData";

export function DeanLeaveApproval({ onRefresh }) {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [approvedRequests, setApprovedRequests] = useState([]);
  const [rejectedRequests, setRejectedRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [selectedSubstitute, setSelectedSubstitute] = useState("");
  const [substituteSuggestions, setSubstituteSuggestions] = useState([]);
  const [substituteStatus, setSubstituteStatus] = useState({});
  const [loading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [errors, setErrors] = useState({});
  const [availableFaculty, setAvailableFaculty] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Valid faculty IDs from our mockData (101-142)
  const VALID_FACULTY_IDS = Array.from({ length: 42 }, (_, i) => 101 + i);

  useEffect(() => {
    loadRequests();
    loadAvailableFaculty();
  }, [refresh]);

  const loadRequests = () => {
    const allRequests = loadFromStorage(STORAGE_KEYS.LEAVE_REQUESTS, []);
    console.log("Loading leave requests:", allRequests);
    
    const pending = allRequests.filter(r => r.deanStatus === "pending");
    const approved = allRequests.filter(r => r.deanStatus === "approved");
    const rejected = allRequests.filter(r => r.deanStatus === "rejected");
    
    setLeaveRequests(allRequests);
    setPendingRequests(pending);
    setApprovedRequests(approved);
    setRejectedRequests(rejected);
  };

  const loadAvailableFaculty = () => {
    // Get all faculty from AppState and filter only valid faculty IDs (101-142)
    const allFaculty = AppState.faculty || [];
    const validFaculty = allFaculty.filter(f => VALID_FACULTY_IDS.includes(f.id));
    setAvailableFaculty(validFaculty);
    console.log("Available faculty (filtered):", validFaculty.map(f => ({ id: f.id, name: f.name })));
  };

  // Get the subjects taught by a faculty from mockData mapping
  const getFacultySubjects = useCallback((facultyId) => {
    // Get subject names from the mapping
    const subjectNames = FACULTY_SUBJECTS_MAPPING[facultyId] || [];
    
    // Convert subject names to subject objects from DEFAULT_SUBJECTS
    const subjects = subjectNames.map(name => {
      return DEFAULT_SUBJECTS.find(s => s.name === name);
    }).filter(s => s);
    
    return subjects;
  }, []);

  // Get all faculty teaching a specific subject
  const getFacultyTeachingSubject = useCallback((subjectName) => {
    const facultyList = [];
    
    availableFaculty.forEach(faculty => {
      const subjects = getFacultySubjects(faculty.id);
      const teachesSubject = subjects.some(s => s?.name === subjectName);
      if (teachesSubject) {
        facultyList.push(faculty);
      }
    });
    
    return facultyList;
  }, [availableFaculty, getFacultySubjects]);

  // Get all subjects taught by the requesting faculty
  const getRequestingFacultySubjects = useCallback((facultyId) => {
    return getFacultySubjects(facultyId);
  }, [getFacultySubjects]);

  // Check faculty availability during leave period
  const checkFacultyAvailability = useCallback((facultyId, startDate, endDate, leaveRequestId = null) => {
    const timetable = AppState.timetable || [];
    const leaveRequests = loadFromStorage(STORAGE_KEYS.LEAVE_REQUESTS, []);
    
    // Check if faculty has approved leave during this period
    const approvedLeaves = leaveRequests.filter(r => 
      r.deanStatus === "approved" && 
      r.facultyId === facultyId &&
      r.id !== leaveRequestId &&
      new Date(r.startDate) <= new Date(endDate) &&
      new Date(r.endDate) >= new Date(startDate)
    );

    if (approvedLeaves.length > 0) {
      return { 
        available: false, 
        reason: "Faculty on approved leave during this period",
        availableHours: 0
      };
    }

    // Get faculty's classes during leave period
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    const classesDuringLeave = timetable.filter(slot => {
      const slotDate = new Date(slot.date);
      return slot.facultyId === facultyId && 
             slotDate >= start && 
             slotDate <= end;
    });
    
    // Get weekly workload
    const weeklyClasses = timetable.filter(slot => slot.facultyId === facultyId);
    const weeklyHours = weeklyClasses.reduce((sum, slot) => {
      const subject = DEFAULT_SUBJECTS.find(s => s.id === slot.subjectId);
      return sum + (subject?.totalWeeklyClasses || 0);
    }, 0);
    
    const maxHours = availableFaculty.find(f => f.id === facultyId)?.maxHours || 24;
    const remainingHours = Math.max(0, maxHours - weeklyHours);
    
    // Faculty is considered available if they have no classes during leave period
    const hasClassesDuringLeave = classesDuringLeave.length > 0;
    
    return {
      available: !hasClassesDuringLeave,
      reason: hasClassesDuringLeave ? `Has ${classesDuringLeave.length} class(es) scheduled during leave period` : "Available",
      classesToCover: classesDuringLeave,
      weeklyHours,
      remainingHours,
      daysOfLeave: Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
    };
  }, [availableFaculty]);

  // Find all colleagues teaching the same subjects as the requesting faculty
  const findSameSubjectColleagues = useCallback(async (request) => {
    const requestingFacultyId = request.facultyId;
    const requestingSubjects = getRequestingFacultySubjects(requestingFacultyId);
    
    if (requestingSubjects.length === 0) {
      console.log("No subjects found for faculty:", requestingFacultyId);
      return [];
    }
    
    console.log("Requesting faculty subjects:", requestingSubjects.map(s => s?.name));
    
    // Find all faculty who teach any of these subjects
    const sameSubjectColleaguesMap = new Map();
    
    for (const subject of requestingSubjects) {
      if (!subject) continue;
      
      const facultyTeachingSubject = getFacultyTeachingSubject(subject.name);
      console.log(`Faculty teaching ${subject.name}:`, facultyTeachingSubject.map(f => f.name));
      
      for (const faculty of facultyTeachingSubject) {
        if (faculty.id === requestingFacultyId) continue;
        
        if (!sameSubjectColleaguesMap.has(faculty.id)) {
          // Check availability
          const availability = checkFacultyAvailability(
            faculty.id, 
            request.startDate, 
            request.endDate,
            request.id
          );
          
          // Get all common subjects between requesting faculty and this colleague
          const colleagueSubjects = getFacultySubjects(faculty.id);
          const commonSubjects = requestingSubjects.filter(rs => 
            colleagueSubjects.some(cs => cs?.name === rs?.name)
          );
          
          sameSubjectColleaguesMap.set(faculty.id, {
            ...faculty,
            commonSubjects: commonSubjects.map(s => s?.name).filter(Boolean),
            availability: availability.available,
            availabilityReason: availability.reason,
            remainingHours: availability.remainingHours,
            classesToCover: availability.classesToCover,
            priority: 1 // Same subject priority
          });
        }
      }
    }
    
    const colleagues = Array.from(sameSubjectColleaguesMap.values());
    
    // Sort by number of common subjects (most common first), then by availability, then by remaining hours
    return colleagues.sort((a, b) => {
      // Available colleagues first
      if (a.availability !== b.availability) return a.availability ? -1 : 1;
      // Then by number of common subjects
      if (a.commonSubjects.length !== b.commonSubjects.length) return b.commonSubjects.length - a.commonSubjects.length;
      // Then by remaining hours
      return b.remainingHours - a.remainingHours;
    });
  }, [getRequestingFacultySubjects, getFacultyTeachingSubject, checkFacultyAvailability, getFacultySubjects]);

  // Find free faculty from same department (who don't teach the same subject)
  const findFreeDepartmentColleagues = useCallback(async (request, excludeFacultyIds = []) => {
    const requestingFaculty = availableFaculty.find(f => f.id === request.facultyId);
    if (!requestingFaculty) return [];
    
    const allFaculty = availableFaculty;
    const requestingSubjects = getRequestingFacultySubjects(request.facultyId);
    const requestingSubjectNames = new Set(requestingSubjects.map(s => s?.name));
    
    const freeColleagues = [];
    
    for (const faculty of allFaculty) {
      // Skip the requesting faculty and already excluded ones
      if (faculty.id === request.facultyId) continue;
      if (excludeFacultyIds.includes(faculty.id)) continue;
      
      // Check if they are from same course/department
      if (faculty.course === requestingFaculty.course) {
        // Get subjects this faculty teaches
        const facultySubjects = getFacultySubjects(faculty.id);
        const facultySubjectNames = new Set(facultySubjects.map(s => s?.name));
        
        // Check if they teach any of the same subjects
        const hasCommonSubject = Array.from(requestingSubjectNames).some(subj => facultySubjectNames.has(subj));
        
        // Only include if they don't teach the same subjects (those are already in same subject list)
        if (!hasCommonSubject) {
          // Check availability
          const availability = checkFacultyAvailability(
            faculty.id, 
            request.startDate, 
            request.endDate,
            request.id
          );
          
          freeColleagues.push({
            ...faculty,
            commonSubjects: [],
            availability: availability.available,
            availabilityReason: availability.reason,
            remainingHours: availability.remainingHours,
            classesToCover: availability.classesToCover,
            priority: 2 // Same department but different subject
          });
        }
      }
    }
    
    // Sort by availability (available first) then by remaining hours
    return freeColleagues.sort((a, b) => {
      if (a.availability !== b.availability) return a.availability ? -1 : 1;
      return b.remainingHours - a.remainingHours;
    });
  }, [availableFaculty, getRequestingFacultySubjects, getFacultySubjects, checkFacultyAvailability]);

  // Main function to find available substitutes
  const findAvailableSubstitutes = useCallback(async (request) => {
    setLoading(true);
    try {
      // First priority: Find colleagues teaching the same subjects
      const sameSubjectColleagues = await findSameSubjectColleagues(request);
      const availableSameSubject = sameSubjectColleagues.filter(c => c.availability === true);
      
      console.log("Same subject colleagues found:", sameSubjectColleagues.length);
      console.log("Available same subject colleagues:", availableSameSubject.length);
      
      if (availableSameSubject.length > 0) {
        setSubstituteSuggestions(availableSameSubject);
        setSubstituteStatus({
          hasFirstPriority: true,
          message: `✅ Found ${availableSameSubject.length} colleague(s) teaching the same subject(s) who are available during the leave period.`,
          type: "success"
        });
        return;
      }
      
      // If same subject colleagues exist but are busy, show them
      if (sameSubjectColleagues.length > 0) {
        const busySameSubject = sameSubjectColleagues.filter(c => c.availability === false);
        if (busySameSubject.length > 0) {
          setSubstituteSuggestions(sameSubjectColleagues);
          setSubstituteStatus({
            hasFirstPriority: false,
            message: `⚠️ ${busySameSubject.length} colleague(s) teach the same subject(s) but are busy during the leave period. Showing available colleagues from same department instead.`,
            type: "warning"
          });
          
          // Also try to find free department colleagues
          const excludeIds = sameSubjectColleagues.map(c => c.id);
          const freeDeptColleagues = await findFreeDepartmentColleagues(request, excludeIds);
          const availableDept = freeDeptColleagues.filter(c => c.availability === true);
          
          if (availableDept.length > 0) {
            setSubstituteSuggestions(availableDept);
            setSubstituteStatus({
              hasFirstPriority: false,
              message: `⚠️ Same subject colleagues are busy. Found ${availableDept.length} available colleague(s) from same department.`,
              type: "warning"
            });
            return;
          } else if (freeDeptColleagues.length > 0) {
            setSubstituteSuggestions(freeDeptColleagues);
            setSubstituteStatus({
              hasFirstPriority: false,
              message: `⚠️ Found ${freeDeptColleagues.length} colleague(s) from same department but they are also busy during this period.`,
              type: "error"
            });
            return;
          }
        }
      }
      
      // Second priority: Find free faculty from same department
      const freeDeptColleagues = await findFreeDepartmentColleagues(request, []);
      const availableDept = freeDeptColleagues.filter(c => c.availability === true);
      
      if (availableDept.length > 0) {
        setSubstituteSuggestions(availableDept);
        setSubstituteStatus({
          hasFirstPriority: false,
          message: `ℹ️ No colleagues teaching the same subject available. Found ${availableDept.length} available colleague(s) from same department who can take additional classes.`,
          type: "info"
        });
        return;
      }
      
      // Check if there are any department colleagues (even busy ones)
      if (freeDeptColleagues.length > 0) {
        setSubstituteSuggestions(freeDeptColleagues);
        setSubstituteStatus({
          hasFirstPriority: false,
          message: `❌ Found ${freeDeptColleagues.length} colleague(s) from same department but all are busy during the leave period. Consider adjusting schedule or contacting other departments.`,
          type: "error"
        });
        return;
      }
      
      // No substitutes available at all
      setSubstituteSuggestions([]);
      setSubstituteStatus({
        hasFirstPriority: false,
        message: "❌ No available substitutes found in the same department. Consider contacting other departments or rescheduling the leave.",
        type: "error"
      });
      
    } catch (error) {
      console.error("Error finding substitutes:", error);
      setSubstituteStatus({
        type: "error",
        message: "Error finding substitutes. Please try again."
      });
    } finally {
      setLoading(false);
    }
  }, [findSameSubjectColleagues, findFreeDepartmentColleagues]);

  // Function to update timetable when substitute is assigned
  const updateTimetableWithSubstitute = useCallback(async (request, substituteId) => {
    const timetable = AppState.timetable || [];
    const start = new Date(request.startDate);
    const end = new Date(request.endDate);
    
    // Find all classes of the original faculty during leave period
    const classesToUpdate = timetable.filter(slot => {
      const slotDate = new Date(slot.date);
      return slot.facultyId === request.facultyId && 
             slotDate >= start && 
             slotDate <= end;
    });
    
    // Update each class with substitute faculty
    const updatedTimetable = timetable.map(slot => {
      const slotDate = new Date(slot.date);
      if (slot.facultyId === request.facultyId && 
          slotDate >= start && 
          slotDate <= end) {
        const subject = DEFAULT_SUBJECTS.find(s => s.id === slot.subjectId);
        return {
          ...slot,
          originalFacultyId: slot.facultyId,
          facultyId: substituteId,
          isSubstitute: true,
          substituteAssignedDate: new Date().toISOString(),
          leaveRequestId: request.id,
          subjectName: subject?.name
        };
      }
      return slot;
    });
    
    // Save updated timetable
    saveToStorage(STORAGE_KEYS.TIMETABLE, updatedTimetable);
    
    // Create notification for substitute faculty
    const substitute = availableFaculty.find(f => f.id === substituteId);
    const originalFaculty = availableFaculty.find(f => f.id === request.facultyId);
    const commonSubjects = getCommonSubjects(request.facultyId, substituteId);
    
    const notifications = loadFromStorage('acadplan_notifications', []);
    notifications.push({
      id: Date.now(),
      userId: substituteId,
      userRole: 'faculty',
      title: 'Substitute Assignment',
      message: `You have been assigned to take classes for ${originalFaculty?.name} from ${new Date(request.startDate).toLocaleDateString()} to ${new Date(request.endDate).toLocaleDateString()} due to leave request. ${commonSubjects.length > 0 ? `The subjects (${commonSubjects.join(', ')}) are already in your expertise.` : 'Please review the timetable for class details.'}`,
      type: 'substitute_assignment',
      read: false,
      createdAt: new Date().toISOString(),
      leaveRequestId: request.id
    });
    
    saveToStorage('acadplan_notifications', notifications);
    
    return classesToUpdate.length;
  }, [availableFaculty]);

  // Get common subjects between two faculties
  const getCommonSubjects = useCallback((facultyId1, facultyId2) => {
    const subjects1 = getFacultySubjects(facultyId1);
    const subjects2 = getFacultySubjects(facultyId2);
    
    const commonSubjects = subjects1.filter(s1 => 
      subjects2.some(s2 => s2?.name === s1?.name)
    );
    
    return commonSubjects.map(s => s?.name).filter(Boolean);
  }, [getFacultySubjects]);

  const validateApproval = () => {
    const newErrors = {};
    if (!selectedSubstitute && substituteSuggestions.length > 0) {
      newErrors.substitute = "Please select a substitute faculty member";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateRejection = () => {
    const newErrors = {};
    if (!feedback.trim()) {
      newErrors.feedback = "Rejection reason is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleApprove = async (request) => {
    // Prevent double submission
    if (isProcessing) return;
    setIsProcessing(true);
    
    if (!validateApproval()) {
      setIsProcessing(false);
      return;
    }
    
    try {
      const allRequests = loadFromStorage(STORAGE_KEYS.LEAVE_REQUESTS, []);
      
      let classesUpdated = 0;
      if (selectedSubstitute) {
        classesUpdated = await updateTimetableWithSubstitute(request, parseInt(selectedSubstitute));
      }
      
      const updatedRequests = allRequests.map(r => 
        r.id === request.id ? {
          ...r,
          deanStatus: "approved",
          deanFeedback: feedback || "Leave request approved.",
          deanApprovedAt: new Date().toISOString(),
          substituteAssigned: selectedSubstitute ? 
            availableFaculty.find(f => f.id === parseInt(selectedSubstitute))?.name : 
            (request.substituteSuggestion ? "Suggested substitute will be contacted" : "None"),
          substituteId: selectedSubstitute ? parseInt(selectedSubstitute) : null,
          timetableUpdated: classesUpdated > 0,
          classesCovered: classesUpdated,
          status: "approved"
        } : r
      );
      
      saveToStorage(STORAGE_KEYS.LEAVE_REQUESTS, updatedRequests);
      
      // Notify the requesting faculty
      const notifications = loadFromStorage('acadplan_notifications', []);
      notifications.push({
        id: Date.now(),
        userId: request.facultyId,
        userRole: 'faculty',
        title: 'Leave Request Approved',
        message: `Your leave request from ${new Date(request.startDate).toLocaleDateString()} to ${new Date(request.endDate).toLocaleDateString()} has been approved by Dean. ${selectedSubstitute ? `Substitute assigned: ${availableFaculty.find(f => f.id === parseInt(selectedSubstitute))?.name}` : 'No substitute assigned.'}`,
        type: 'leave_approved',
        read: false,
        createdAt: new Date().toISOString()
      });
      
      saveToStorage('acadplan_notifications', notifications);
      window.dispatchEvent(new Event('storage'));
      
      alert(`Leave request approved successfully! ${classesUpdated > 0 ? `Timetable updated for ${classesUpdated} class(es).` : ''}`);
      setSelectedRequest(null);
      setFeedback("");
      setSelectedSubstitute("");
      setSubstituteSuggestions([]);
      setErrors({});
      loadRequests();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Error approving leave:", error);
      alert("Error approving leave. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = (request) => {
    // Prevent double submission
    if (isProcessing) return;
    setIsProcessing(true);
    
    if (!validateRejection()) {
      setIsProcessing(false);
      return;
    }
    
    try {
      const allRequests = loadFromStorage(STORAGE_KEYS.LEAVE_REQUESTS, []);
      const updatedRequests = allRequests.map(r => 
        r.id === request.id ? {
          ...r,
          deanStatus: "rejected",
          deanFeedback: feedback,
          status: "rejected"
        } : r
      );
      
      saveToStorage(STORAGE_KEYS.LEAVE_REQUESTS, updatedRequests);
      
      const notifications = loadFromStorage('acadplan_notifications', []);
      notifications.push({
        id: Date.now(),
        userId: request.facultyId,
        userRole: 'faculty',
        title: 'Leave Request Rejected',
        message: `Your leave request from ${new Date(request.startDate).toLocaleDateString()} to ${new Date(request.endDate).toLocaleDateString()} has been rejected by Dean. Reason: ${feedback}`,
        type: 'leave_rejected',
        read: false,
        createdAt: new Date().toISOString()
      });
      
      saveToStorage('acadplan_notifications', notifications);
      window.dispatchEvent(new Event('storage'));
      
      alert("Leave request rejected!");
      setSelectedRequest(null);
      setFeedback("");
      setErrors({});
      loadRequests();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Error rejecting leave:", error);
      alert("Error rejecting leave. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSelectRequest = async (request) => {
    setSelectedRequest(request.id);
    await findAvailableSubstitutes(request);
  };

  const handleCancel = () => {
    setSelectedRequest(null);
    setFeedback("");
    setSelectedSubstitute("");
    setSubstituteSuggestions([]);
    setSubstituteStatus({});
    setErrors({});
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case "approved": return <Badge variant="success">Approved</Badge>;
      case "rejected": return <Badge variant="danger">Rejected</Badge>;
      default: return <Badge variant="warning">Pending Dean Approval</Badge>;
    }
  };

  const getStatusColor = (type) => {
    switch(type) {
      case "success": return C.accent.green;
      case "warning": return C.accent.gold;
      case "error": return C.accent.red;
      case "info": return C.accent.blue;
      default: return C.accent.blue;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Title>Leave Request Management - Dean Approval</Title>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Pending Dean Approval</p>
          <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingRequests.length}</p>
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Approved Leaves</p>
          <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{approvedRequests.length}</p>
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Rejected Leaves</p>
          <p style={{ color: C.accent.red, fontSize: 32, fontWeight: 700 }}>{rejectedRequests.length}</p>
        </Card>
      </div>
      
      {pendingRequests.length === 0 ? (
        <Card>
          <p style={{ textAlign: "center", padding: 40, color: C.text.tertiary }}>
            No pending leave requests for dean approval
          </p>
        </Card>
      ) : (
        pendingRequests.map(request => {
          const faculty = availableFaculty.find(f => f.id === request.facultyId);
          const isSelected = selectedRequest === request.id;
          const facultySubjects = getFacultySubjects(request.facultyId);
          
          return (
            <Card key={request.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <h4 style={{ color: C.text.primary }}>{request.facultyName}</h4>
                  <p style={{ color: C.text.tertiary, fontSize: 12 }}>
                    {faculty?.designation} - {faculty?.course} | {faculty?.school || "School of CSE"}
                  </p>
                  <p style={{ color: C.text.tertiary, fontSize: 12 }}>
                    Email: {request.facultyEmail || faculty?.email || "N/A"}
                  </p>
                  {facultySubjects.length > 0 && (
                    <p style={{ color: C.text.tertiary, fontSize: 11, marginTop: 4 }}>
                      Teaches: {facultySubjects.map(s => s?.name).join(", ")}
                    </p>
                  )}
                </div>
                {getStatusBadge(request.deanStatus)}
              </div>
              
              <div style={{ marginBottom: 16, padding: 12, background: C.cardHover, borderRadius: 8 }}>
                <p><strong>Leave Type:</strong> {request.leaveType || request.type || "Planned"}</p>
                <p><strong>Duration:</strong> {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}</p>
                <p><strong>Total Days:</strong> {Math.ceil((new Date(request.endDate) - new Date(request.startDate)) / (1000 * 60 * 60 * 24)) + 1} days</p>
                <p><strong>Reason:</strong> {request.reason}</p>
                {request.substituteSuggestion && (
                  <p><strong>Suggested Substitute:</strong> {
                    availableFaculty.find(f => f.id === parseInt(request.substituteSuggestion))?.name || 
                    request.substituteName || 
                    request.substituteSuggestion
                  }</p>
                )}
                <p><strong>Requested On:</strong> {new Date(request.requestedAt).toLocaleString()}</p>
              </div>
              
              {isSelected && (
                <>
                  <div style={{ marginBottom: 20, padding: 16, background: C.accent.blueBg, borderRadius: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <p style={{ fontWeight: 600, margin: 0 }}>👥 Intelligent Substitute Suggestions</p>
                      {loading && <span style={{ fontSize: 12 }}>Loading...</span>}
                    </div>
                    
                    {substituteStatus.message && (
                      <div style={{ 
                        padding: 10, 
                        marginBottom: 12, 
                        background: `${getStatusColor(substituteStatus.type)}20`,
                        borderLeft: `3px solid ${getStatusColor(substituteStatus.type)}`,
                        borderRadius: 8,
                        fontSize: 13
                      }}>
                        {substituteStatus.message}
                      </div>
                    )}
                    
                    {substituteSuggestions.length > 0 ? (
                      <>
                        <Select
                          label="Select Substitute Faculty"
                          value={selectedSubstitute}
                          onChange={e => setSelectedSubstitute(e.target.value)}
                          options={[
                            { value: "", label: "-- Select a substitute --" },
                            ...substituteSuggestions.map(s => ({ 
                              value: s.id, 
                              label: `${s.name} (${s.designation}) - ${s.commonSubjects.length > 0 ? `Same Subject: ${s.commonSubjects.join(", ")}` : 'Same Department'} | ${s.remainingHours} hrs available | ${s.availability ? '✓ Available' : '✗ Busy'}`
                            }))
                          ]}
                        />
                        {errors.substitute && (
                          <p style={{ color: C.accent.red, fontSize: 12, marginTop: 4 }}>{errors.substitute}</p>
                        )}
                        
                        {selectedSubstitute && (
                          <div style={{ marginTop: 12, padding: 12, background: C.surface, borderRadius: 8 }}>
                            <p style={{ fontSize: 13, margin: 0 }}>
                              <strong>Substitute Details:</strong><br/>
                              {substituteSuggestions.find(s => s.id === parseInt(selectedSubstitute))?.commonSubjects.length > 0 && (
                                <>Common Subjects: {substituteSuggestions.find(s => s.id === parseInt(selectedSubstitute))?.commonSubjects.join(", ")}<br/></>
                              )}
                              Available Hours: {substituteSuggestions.find(s => s.id === parseInt(selectedSubstitute))?.remainingHours} hrs/week<br/>
                              Status: {substituteSuggestions.find(s => s.id === parseInt(selectedSubstitute))?.availability ? "✓ Available" : "✗ Busy - " + substituteSuggestions.find(s => s.id === parseInt(selectedSubstitute))?.availabilityReason}
                            </p>
                          </div>
                        )}
                      </>
                    ) : !loading && (
                      <p style={{ color: C.accent.red, fontSize: 13, padding: 10, textAlign: "center" }}>
                        No substitutes available. Consider contacting other departments or rescheduling.
                      </p>
                    )}
                  </div>
                  
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ color: C.text.secondary, fontSize: 13, display: "block", marginBottom: 6 }}>
                      Dean's Feedback/Instructions <span style={{ color: C.text.tertiary, fontSize: 11 }}>(Required for rejection)</span>
                    </label>
                    <textarea
                      value={feedback}
                      onChange={e => setFeedback(e.target.value)}
                      placeholder="Add approval notes or rejection reason..."
                      rows={3}
                      style={{
                        width: "100%",
                        padding: "10px",
                        borderRadius: 8,
                        border: `1px solid ${errors.feedback ? C.accent.red : C.border}`,
                        fontSize: 14,
                        resize: "vertical"
                      }}
                    />
                    {errors.feedback && (
                      <p style={{ color: C.accent.red, fontSize: 12, marginTop: 4 }}>{errors.feedback}</p>
                    )}
                  </div>
                  
                  <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                    <Button 
                      onClick={() => handleApprove(request)} 
                      variant="success" 
                      fullWidth
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Processing..." : "✓ Approve Leave"}
                    </Button>
                    <Button 
                      onClick={() => handleReject(request)} 
                      variant="danger" 
                      fullWidth
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Processing..." : "✗ Reject Leave"}
                    </Button>
                    <Button onClick={handleCancel} variant="secondary" fullWidth>
                      Cancel
                    </Button>
                  </div>
                </>
              )}
              
              {!isSelected && (
                <Button onClick={() => handleSelectRequest(request)} variant="primary" fullWidth>
                  Review & Assign Substitute
                </Button>
              )}
            </Card>
          );
        })
      )}
      
      {approvedRequests.length > 0 && (
        <Card>
          <Title level={4}>Approved Leave Requests ({approvedRequests.length})</Title>
          <div style={{ maxHeight: 400, overflowY: "auto" }}>
            {approvedRequests.map(request => (
              <div key={request.id} style={{ 
                padding: 12, 
                borderBottom: `1px solid ${C.border}`,
                background: C.accent.greenBg,
                marginBottom: 8,
                borderRadius: 8
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <strong>{request.facultyName}</strong>
                    <p style={{ fontSize: 12, margin: 4, color: C.text.secondary }}>
                      📅 {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                    </p>
                    {request.substituteAssigned && request.substituteAssigned !== "None" && (
                      <p style={{ fontSize: 12, margin: 4, color: C.accent.green }}>
                        👥 Substitute: {request.substituteAssigned}
                      </p>
                    )}
                    {request.timetableUpdated && (
                      <p style={{ fontSize: 11, margin: 4, color: C.text.tertiary }}>
                        ✅ Timetable updated for {request.classesCovered} class(es)
                      </p>
                    )}
                    {request.deanFeedback && (
                      <p style={{ fontSize: 11, margin: 4, color: C.text.tertiary }}>
                        📝 Dean's note: {request.deanFeedback}
                      </p>
                    )}
                  </div>
                  <Badge variant="success">Approved</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      
      {rejectedRequests.length > 0 && (
        <Card>
          <Title level={4}>Rejected Leave Requests ({rejectedRequests.length})</Title>
          <div style={{ maxHeight: 300, overflowY: "auto" }}>
            {rejectedRequests.map(request => (
              <div key={request.id} style={{ 
                padding: 12, 
                borderBottom: `1px solid ${C.border}`,
                background: C.accent.redBg,
                marginBottom: 8,
                borderRadius: 8
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <strong>{request.facultyName}</strong>
                    <p style={{ fontSize: 12, margin: 4, color: C.text.secondary }}>
                      {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                    </p>
                    <p style={{ fontSize: 11, color: C.accent.red, marginTop: 4 }}>
                      Rejection Reason: {request.deanFeedback}
                    </p>
                  </div>
                  <Badge variant="danger">Rejected</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}