// // src/components/admin/DeanPreferenceApproval.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Badge, Button } from "../common";
// import { AppState } from "../../AppState";
// import { saveToStorage, STORAGE_KEYS } from "../../utils/storage";
// import { C } from "../../styles/theme";

// export function DeanPreferenceApproval() {
//   const [refresh, setRefresh] = useState(0);
//   const [pendingApprovals, setPendingApprovals] = useState([]);
//   const [approvedApprovals, setApprovedApprovals] = useState([]);
//   const [rejectedApprovals, setRejectedApprovals] = useState([]);
  
//   useEffect(() => {
//     loadData();
    
//     const handleStorageChange = () => {
//       loadData();
//       setRefresh(r => r + 1);
//     };
//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);
  
//   const loadData = () => {
//     const pending = AppState.getPendingDeanPreferenceApprovals?.() || [];
//     const allPreferences = AppState.subjectPreferences || [];
//     const approved = allPreferences.filter(p => p.status === "approved");
//     const rejected = allPreferences.filter(p => p.status === "rejected");
    
//     setPendingApprovals(pending);
//     setApprovedApprovals(approved);
//     setRejectedApprovals(rejected);
//   };
  
//   const handleApprove = (facultyId) => {
//     AppState.updatePreferenceStatus(facultyId, "approved");
//     window.dispatchEvent(new Event('storage'));
//     loadData();
//     alert("Preference approved successfully!");
//   };
  
//   const handleReject = (facultyId) => {
//     const reason = prompt("Enter rejection reason:");
//     if (reason) {
//       AppState.updatePreferenceStatus(facultyId, "rejected", reason);
//       window.dispatchEvent(new Event('storage'));
//       loadData();
//       alert("Preference rejected!");
//     }
//   };
  
//   const getSubjectTypeBadge = (subjectType) => {
//     switch(subjectType) {
//       case "Core": return <Badge variant="primary">Core</Badge>;
//       case "Major": return <Badge variant="success">Major</Badge>;
//       case "Minor": return <Badge variant="warning">Minor</Badge>;
//       default: return <Badge variant="primary">{subjectType}</Badge>;
//     }
//   };
  
//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <Title>Faculty Preference Approvals (Dean)</Title>
      
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Pending Approval</p>
//           <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingApprovals.length}</p>
//         </Card>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Approved</p>
//           <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{approvedApprovals.length}</p>
//         </Card>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Rejected</p>
//           <p style={{ color: C.accent.red, fontSize: 32, fontWeight: 700 }}>{rejectedApprovals.length}</p>
//         </Card>
//       </div>
      
//       {pendingApprovals.length > 0 ? (
//         pendingApprovals.map(pref => {
//           const faculty = AppState.faculty.find(f => f.id === pref.facultyId);
//           return (
//             <Card key={pref.facultyId}>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
//                 <div>
//                   <h4 style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{pref.facultyName}</h4>
//                   <p style={{ color: C.accent.blue, fontSize: 14 }}>{faculty?.designation} - {faculty?.course}</p>
//                 </div>
//                 <Badge variant="warning">Pending Dean Approval</Badge>
//               </div>
              
//               <div style={{ marginBottom: 16 }}>
//                 <p style={{ color: C.text.tertiary, fontSize: 12, marginBottom: 8 }}>Allocated Subjects (by Coordinator):</p>
//                 {pref.allocatedSubjects?.map(subjectId => {
//                   const subject = AppState.subjects.find(s => s.id === subjectId);
//                   return (
//                     <div key={subjectId} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", marginBottom: 4, background: C.cardHover, borderRadius: 8 }}>
//                       <div>
//                         <span style={{ fontWeight: 600 }}>{subject?.name}</span>
//                         <span style={{ marginLeft: 8, fontSize: 12, color: C.text.tertiary }}>({subject?.code})</span>
//                         {getSubjectTypeBadge(subject?.subjectType)}
//                       </div>
//                       <div style={{ color: C.accent.purple, fontWeight: 600 }}>{subject?.totalWeeklyClasses} hrs/wk</div>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               <div style={{ marginBottom: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
//                 <p style={{ color: C.text.secondary, fontSize: 13 }}>
//                   <strong>Allocated by Coordinator</strong> - Please review and approve or reject these preferences.
//                 </p>
//               </div>
              
//               <div style={{ display: "flex", gap: 12 }}>
//                 <Button onClick={() => handleApprove(pref.facultyId)} variant="success" fullWidth>
//                   ✓ Approve Preferences
//                 </Button>
//                 <Button onClick={() => handleReject(pref.facultyId)} variant="danger" fullWidth>
//                   ✗ Reject Preferences
//                 </Button>
//               </div>
//             </Card>
//           );
//         })
//       ) : (
//         <Card>
//           <p style={{ color: C.text.tertiary, textAlign: "center", padding: "20px 0" }}>
//             No faculty preferences pending approval
//           </p>
//         </Card>
//       )}
      
//       {/* Approved Preferences Section */}
//       {approvedApprovals.length > 0 && (
//         <Card>
//           <Title level={4}>Approved Preferences ({approvedApprovals.length})</Title>
//           <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
//             {approvedApprovals.map(pref => (
//               <div key={pref.facultyId} style={{ padding: 12, background: C.accent.greenBg, borderRadius: 8 }}>
//                 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                   <span style={{ fontWeight: 600 }}>{pref.facultyName}</span>
//                   <Badge variant="success">Approved</Badge>
//                 </div>
//                 <div style={{ fontSize: 12, color: C.text.secondary, marginTop: 4 }}>
//                   {pref.allocatedSubjects?.length} subjects allocated
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Card>
//       )}
//     </div>
//   );
// }

// // src/components/admin/DeanPreferenceApproval.jsx
// import { useState, useEffect } from "react";
// import { Card, Title, Badge, Button } from "../common";
// import { AppState } from "../../AppState";
// import { C } from "../../styles/theme";

// export function DeanPreferenceApproval() {
//   const [refresh, setRefresh] = useState(0);
//   const [pendingApprovals, setPendingApprovals] = useState([]);
//   const [approvedApprovals, setApprovedApprovals] = useState([]);
//   const [rejectedApprovals, setRejectedApprovals] = useState([]);
  
//   useEffect(() => {
//     loadData();
    
//     const handleStorageChange = () => {
//       loadData();
//       setRefresh(r => r + 1);
//     };
//     window.addEventListener('storage', handleStorageChange);
//     return () => window.removeEventListener('storage', handleStorageChange);
//   }, []);
  
//   const loadData = () => {
//     // Get preferences that are submitted but not yet approved/rejected
//     const allPreferences = AppState.subjectPreferences || [];
//     const pending = allPreferences.filter(p => p.submitted && p.status === "pending");
//     const approved = allPreferences.filter(p => p.status === "approved");
//     const rejected = allPreferences.filter(p => p.status === "rejected");
    
//     setPendingApprovals(pending);
//     setApprovedApprovals(approved);
//     setRejectedApprovals(rejected);
//   };
  
//   const handleApprove = (facultyId, preferences) => {
//     // Dean approves the preferences as they are - no allocation needed
//     AppState.updatePreferenceStatus(facultyId, "approved", "");
//     window.dispatchEvent(new Event('storage'));
//     loadData();
//     alert("Preference approved successfully! Faculty can now submit course details.");
//   };
  
//   const handleReject = (facultyId) => {
//     const reason = prompt("Enter rejection reason:");
//     if (reason) {
//       AppState.updatePreferenceStatus(facultyId, "rejected", reason);
//       window.dispatchEvent(new Event('storage'));
//       loadData();
//       alert("Preference rejected!");
//     }
//   };
  
//   const getSubjectTypeBadge = (subjectType) => {
//     switch(subjectType) {
//       case "Core": return <Badge variant="primary">Core</Badge>;
//       case "Major": return <Badge variant="success">Major</Badge>;
//       case "Minor": return <Badge variant="warning">Minor</Badge>;
//       default: return <Badge variant="primary">{subjectType}</Badge>;
//     }
//   };
  
//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//       <Title>Faculty Preference Approvals (Dean)</Title>
      
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Pending Approval</p>
//           <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingApprovals.length}</p>
//         </Card>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Approved</p>
//           <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{approvedApprovals.length}</p>
//         </Card>
//         <Card padding="20px">
//           <p style={{ color: C.text.tertiary, fontSize: 12 }}>Rejected</p>
//           <p style={{ color: C.accent.red, fontSize: 32, fontWeight: 700 }}>{rejectedApprovals.length}</p>
//         </Card>
//       </div>
      
//       {pendingApprovals.length > 0 ? (
//         pendingApprovals.map(pref => {
//           const faculty = AppState.faculty.find(f => f.id === pref.facultyId);
//           return (
//             <Card key={pref.facultyId}>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
//                 <div>
//                   <h4 style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{pref.facultyName}</h4>
//                   <p style={{ color: C.accent.blue, fontSize: 14 }}>{faculty?.designation} - {faculty?.course}</p>
//                   <p style={{ color: C.text.tertiary, fontSize: 12 }}>Email: {faculty?.email} | Contact: {pref.contactNumber || 'N/A'}</p>
//                 </div>
//                 <Badge variant="warning">Pending Dean Approval</Badge>
//               </div>
              
//               <div style={{ marginBottom: 16 }}>
//                 <p style={{ color: C.text.tertiary, fontSize: 12, marginBottom: 8 }}>Selected Preferences:</p>
//                 {pref.preferences?.map(p => {
//                   const subject = AppState.subjects.find(s => s.id === p.subjectId);
//                   return (
//                     <div key={p.level} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", marginBottom: 4, background: C.cardHover, borderRadius: 8 }}>
//                       <div>
//                         <span style={{ fontWeight: 600 }}>Preference {p.level}:</span>
//                         <span style={{ marginLeft: 8 }}>{subject?.name}</span>
//                         <span style={{ marginLeft: 8, fontSize: 12, color: C.text.tertiary }}>({subject?.code})</span>
//                         {getSubjectTypeBadge(subject?.subjectType)}
//                       </div>
//                       <div style={{ color: C.accent.purple, fontWeight: 600 }}>{subject?.totalWeeklyClasses} hrs/wk</div>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               <div style={{ marginBottom: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
//                 <p style={{ color: C.text.secondary, fontSize: 13 }}>
//                   <strong>Submitted by Faculty</strong> - Please review and approve or reject these preferences.
//                 </p>
//               </div>
              
//               <div style={{ display: "flex", gap: 12 }}>
//                 <Button onClick={() => handleApprove(pref.facultyId, pref.preferences)} variant="success" fullWidth>
//                   ✓ Approve Preferences
//                 </Button>
//                 <Button onClick={() => handleReject(pref.facultyId)} variant="danger" fullWidth>
//                   ✗ Reject Preferences
//                 </Button>
//               </div>
//             </Card>
//           );
//         })
//       ) : (
//         <Card>
//           <p style={{ color: C.text.tertiary, textAlign: "center", padding: "20px 0" }}>
//             No faculty preferences pending approval
//           </p>
//         </Card>
//       )}
      
//       {/* Approved Preferences Section */}
//       {approvedApprovals.length > 0 && (
//         <Card>
//           <Title level={4}>Approved Preferences ({approvedApprovals.length})</Title>
//           <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
//             {approvedApprovals.map(pref => (
//               <div key={pref.facultyId} style={{ padding: 12, background: C.accent.greenBg, borderRadius: 8 }}>
//                 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                   <span style={{ fontWeight: 600 }}>{pref.facultyName}</span>
//                   <Badge variant="success">Approved by Dean</Badge>
//                 </div>
//                 <div style={{ fontSize: 12, color: C.text.secondary, marginTop: 4 }}>
//                   {pref.preferences?.length} subjects selected
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Card>
//       )}
//     </div>
//   );
// }

// src/components/admin/DeanPreferenceApproval.jsx
import { useState, useEffect } from "react";
import { Card, Title, Badge, Button } from "../common";
import { AppState } from "../../AppState";
import { PreferenceConflictMatrix } from "../shared/PreferenceConflictMatrix";
import * as allocationEngine from "../../services/allocationEngine";
import { uiError, uiSuccess } from "../../utils/uiNotify";
import { C } from "../../styles/theme";

export function DeanPreferenceApproval() {
  const [refresh, setRefresh] = useState(0);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [pendingDeanConfirm, setPendingDeanConfirm] = useState([]);
  const [partialApprovals, setPartialApprovals] = useState([]);
  const [approvedApprovals, setApprovedApprovals] = useState([]);
  const [rejectedApprovals, setRejectedApprovals] = useState([]);
  const [autoApproveMode, setAutoApproveMode] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  useEffect(() => {
    loadData();
    
    const handleStorageChange = () => {
      loadData();
      setRefresh(r => r + 1);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  
  const loadData = () => {
    const allPreferences = AppState.subjectPreferences || [];
    const pending = allPreferences.filter((p) => p.submitted && p.status === "pending");
    const pendingDean = allPreferences.filter((p) => p.status === "pending_dean");
    const partial = allPreferences.filter((p) => p.status === "partially_approved");
    const approved = allPreferences.filter((p) => p.status === "approved" || p.status === "partially_approved");
    const rejected = allPreferences.filter((p) => p.status === "rejected");

    setPendingApprovals(pending);
    setPendingDeanConfirm(pendingDean);
    setPartialApprovals(partial);
    setApprovedApprovals(approved);
    setRejectedApprovals(rejected);
  };

  const cycle = AppState.getActiveCycle();
  const hasConflicts = cycle
    ? allocationEngine.detectOverlappingPreferences(cycle.id, AppState.getAllocationContext()).length > 0
    : false;

  const handleConfirmPartial = (facultyId) => {
    const result = AppState.confirmPartialAllocation(facultyId, null, { role: "dean", userId: "dean" });
    if (!result.ok) {
      uiError(result.error || "Could not confirm allocation");
      return;
    }
    uiSuccess("Partial allocation confirmed. Re-float triggered if subjects remain unassigned.");
    window.dispatchEvent(new Event("storage"));
    loadData();
  };

  const handleApprove = (facultyId) => {
    const pref = AppState.getPreferenceByFacultyId(facultyId);
    const subjectIds = (pref?.preferences || []).map((p) => p.subjectId);
    if (subjectIds.length) {
      const result = AppState.confirmPartialAllocation(facultyId, subjectIds, { role: "dean", userId: "dean" });
      if (!result.ok) {
        uiError(result.error || "Approval failed");
        return;
      }
    } else {
      AppState.updatePreferenceStatus(facultyId, "approved", "");
    }
    window.dispatchEvent(new Event("storage"));
    loadData();
    uiSuccess("Preference approved. Locked subjects are finalized.");
  };
  
  const handleReject = (facultyId) => {
    const reason = prompt("Enter rejection reason:");
    if (reason) {
      AppState.updatePreferenceStatus(facultyId, "rejected", reason);
      window.dispatchEvent(new Event('storage'));
      loadData();
      alert("Preference rejected!");
    }
  };
  
  // Auto-approve all pending preferences
  const handleAutoApproveAll = async () => {
    if (hasConflicts) {
      uiError("Auto-approve disabled while subject preference conflicts exist.");
      return;
    }
    if (pendingApprovals.length === 0) {
      alert("No pending preferences to approve");
      return;
    }

    const confirmed = window.confirm(`Auto-approve all ${pendingApprovals.length} pending preference(s)?\n\nThis will automatically approve all faculty preferences without manual review.`);
    if (!confirmed) return;
    
    setIsProcessing(true);
    let approvedCount = 0;
    
    for (const pref of pendingApprovals) {
      try {
        handleApprove(pref.facultyId);
        approvedCount++;
        // Small delay to prevent UI freeze
        await new Promise(resolve => setTimeout(resolve, 50));
      } catch (error) {
        console.error(`Error approving ${pref.facultyName}:`, error);
      }
    }
    
    window.dispatchEvent(new Event('storage'));
    loadData();
    setIsProcessing(false);
    alert(`✅ Auto-approved ${approvedCount} preference(s) successfully!`);
  };
  
  // Auto-approve remaining pending preferences (keep auto mode on)
  const handleEnableAutoApprove = () => {
    const confirmed = window.confirm(`Enable Auto-Approve Mode?\n\nWhen enabled, all future faculty preferences will be automatically approved. Current pending: ${pendingApprovals.length}`);
    if (confirmed) {
      setAutoApproveMode(true);
      alert("Auto-Approve Mode is now ON. All future preferences will be automatically approved.");
    }
  };
  
  const handleDisableAutoApprove = () => {
    setAutoApproveMode(false);
    alert("Auto-Approve Mode is now OFF. Preferences will require manual approval.");
  };
  
  // Process auto-approve for new submissions
  useEffect(() => {
    if (autoApproveMode && pendingApprovals.length > 0) {
      // Auto-approve any new pending approvals when mode is on
      const timeout = setTimeout(() => {
        handleAutoApproveAll();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [pendingApprovals, autoApproveMode]);
  
  const getSubjectTypeBadge = (subjectType) => {
    switch(subjectType) {
      case "Core": return <Badge variant="primary">Core</Badge>;
      case "Major": return <Badge variant="success">Major</Badge>;
      case "Minor": return <Badge variant="warning">Minor</Badge>;
      default: return <Badge variant="primary">{subjectType}</Badge>;
    }
  };
  
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Title>Faculty Preference Approvals (Dean)</Title>
        <div style={{ display: "flex", gap: 12 }}>
          {autoApproveMode ? (
            <Button onClick={handleDisableAutoApprove} variant="danger" size="sm">
              🔴 Disable Auto-Approve
            </Button>
          ) : (
            <Button onClick={handleEnableAutoApprove} variant="warning" size="sm">
              🟡 Enable Auto-Approve Mode
            </Button>
          )}
          <Button 
            onClick={handleAutoApproveAll} 
            variant="success" 
            size="sm"
            disabled={isProcessing || pendingApprovals.length === 0 || hasConflicts}
          >
            {isProcessing ? "Processing..." : `⚡ Auto-Approve All (${pendingApprovals.length})`}
          </Button>
        </div>
      </div>
      
      {autoApproveMode && (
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
            All faculty preference submissions will be automatically approved without manual review.
            Click "Disable Auto-Approve" to return to manual approval mode.
          </p>
        </div>
      )}

      {cycle && (
        <Card padding="16px" style={{ background: cycle.status === "blocked" ? C.accent.redBg : C.accent.blueBg }}>
          <p style={{ margin: 0, fontSize: 13 }}>
            Cycle #{cycle.cycleNumber} ({cycle.status})
            {hasConflicts && <Badge variant="danger" style={{ marginLeft: 8 }}>Conflicts active</Badge>}
          </p>
        </Card>
      )}

      <PreferenceConflictMatrix cycleId={cycle?.id} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Coordinator Queue</p>
          <p style={{ color: C.accent.blue, fontSize: 32, fontWeight: 700 }}>{pendingDeanConfirm.length}</p>
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Pending Approval</p>
          <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingApprovals.length}</p>
          {autoApproveMode && pendingApprovals.length > 0 && (
            <p style={{ color: C.accent.green, fontSize: 11, marginTop: 4 }}>
              Auto-approving...
            </p>
          )}
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Approved</p>
          <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{approvedApprovals.length}</p>
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Rejected</p>
          <p style={{ color: C.accent.red, fontSize: 32, fontWeight: 700 }}>{rejectedApprovals.length}</p>
        </Card>
      </div>

      {pendingDeanConfirm.length > 0 && (
        <>
          <Title level={4}>Coordinator Proposals — Confirm Partial Allocation</Title>
          {pendingDeanConfirm.map((pref) => (
            <Card key={`dean-${pref.facultyId}`} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <h4 style={{ margin: 0 }}>{pref.facultyName}</h4>
                <Badge variant="warning">Awaiting Dean Confirm</Badge>
              </div>
              {(pref.provisionalAllocations?.length
                ? pref.provisionalAllocations
                : (pref.provisionalSubjectIds || []).map((sid) => ({ subjectId: sid, section: null }))
              ).map((entry) => {
                const subject = AppState.subjects.find((s) => s.id === entry.subjectId);
                return (
                  <Badge key={`${entry.subjectId}-${entry.section || "?"}`} variant="primary" style={{ marginRight: 6, marginBottom: 4 }}>
                    {subject?.name}{entry.section ? ` (Sec ${entry.section})` : ""}
                  </Badge>
                );
              })}
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <Button onClick={() => handleConfirmPartial(pref.facultyId)} variant="success">Confirm & Lock</Button>
                <Button onClick={() => handleReject(pref.facultyId)} variant="danger">Reject</Button>
              </div>
            </Card>
          ))}
        </>
      )}
      
      {pendingApprovals.length > 0 ? (
        pendingApprovals.map(pref => {
          const faculty = AppState.faculty.find(f => f.id === pref.facultyId);
          return (
            <Card key={pref.facultyId}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
                <div>
                  <h4 style={{ color: C.text.primary, fontSize: 18, fontWeight: 600 }}>{pref.facultyName}</h4>
                  <p style={{ color: C.accent.blue, fontSize: 14 }}>{faculty?.designation} - {faculty?.course}</p>
                  <p style={{ color: C.text.tertiary, fontSize: 12 }}>Email: {faculty?.email} | Contact: {pref.contactNumber || 'N/A'}</p>
                </div>
                <Badge variant="warning">Pending Dean Approval</Badge>
              </div>
              
              <div style={{ marginBottom: 16 }}>
                <p style={{ color: C.text.tertiary, fontSize: 12, marginBottom: 8 }}>Selected Preferences:</p>
                {pref.preferences?.map(p => {
                  const subject = AppState.subjects.find(s => s.id === p.subjectId);
                  return (
                    <div key={p.level} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", marginBottom: 4, background: C.cardHover, borderRadius: 8 }}>
                      <div>
                        <span style={{ fontWeight: 600 }}>Preference {p.level}:</span>
                        <span style={{ marginLeft: 8 }}>{subject?.name}</span>
                        <span style={{ marginLeft: 8, fontSize: 12, color: C.text.tertiary }}>({subject?.code})</span>
                        {getSubjectTypeBadge(subject?.subjectType)}
                      </div>
                      <div style={{ color: C.accent.purple, fontWeight: 600 }}>{subject?.totalWeeklyClasses} hrs/wk</div>
                    </div>
                  );
                })}
              </div>
              
              <div style={{ marginBottom: 16, padding: 12, background: C.accent.blueBg, borderRadius: 8 }}>
                <p style={{ color: C.text.secondary, fontSize: 13 }}>
                  <strong>Submitted by Faculty</strong> - Please review and approve or reject these preferences.
                </p>
              </div>
              
              <div style={{ display: "flex", gap: 12 }}>
                <Button 
                  onClick={() => handleApprove(pref.facultyId)} 
                  variant="success" 
                  fullWidth
                  disabled={autoApproveMode}
                >
                  ✓ Approve Preferences
                </Button>
                <Button 
                  onClick={() => handleReject(pref.facultyId)} 
                  variant="danger" 
                  fullWidth
                  disabled={autoApproveMode}
                >
                  ✗ Reject Preferences
                </Button>
              </div>
              {autoApproveMode && (
                <p style={{ color: C.accent.green, fontSize: 11, marginTop: 8, textAlign: "center" }}>
                  Auto-approving...
                </p>
              )}
            </Card>
          );
        })
      ) : (
        <Card>
          <p style={{ color: C.text.tertiary, textAlign: "center", padding: "20px 0" }}>
            No faculty preferences pending approval
          </p>
        </Card>
      )}
      
      {/* Approved Preferences Section */}
      {approvedApprovals.length > 0 && (
        <Card>
          <Title level={4}>Approved Preferences ({approvedApprovals.length})</Title>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {approvedApprovals.map(pref => (
              <div key={pref.facultyId} style={{ padding: 12, background: C.accent.greenBg, borderRadius: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 600 }}>{pref.facultyName}</span>
                  <Badge variant="success">Approved by Dean</Badge>
                </div>
                <div style={{ fontSize: 12, color: C.text.secondary, marginTop: 4 }}>
                  {pref.preferences?.length} subjects selected
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}