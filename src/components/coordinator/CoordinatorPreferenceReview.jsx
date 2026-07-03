import { useState, useEffect } from "react";
import { Card, Title, Badge, Button } from "../common";
import { AppState } from "../../AppState";
import { PreferenceConflictMatrix } from "../shared/PreferenceConflictMatrix";
import { CoordinatorSectionAllocationBoard } from "./CoordinatorSectionAllocationBoard";
import { loadFromStorage, STORAGE_KEYS } from "../../utils/storage";
import { C } from "../../styles/theme";
import { uiError, uiSuccess } from "../../utils/uiNotify";

export function CoordinatorPreferenceReview() {
  const [refresh, setRefresh] = useState(0);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [allocatedSubjects, setAllocatedSubjects] = useState([]);

  useEffect(() => {
    const handleStorageChange = () => setRefresh((r) => r + 1);
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const cycle = AppState.getActiveCycle();
  const pendingPrefs = AppState.getPendingCoordinatorAllocations();
  const pendingDean = AppState.getPendingDeanPreferenceApprovals();
  const lockedAll = AppState.subjectAllocations.filter((a) => a.status === "locked");

  const handlePropose = (facultyId) => {
    if (allocatedSubjects.length === 0) {
      uiError("Select at least one subject to allocate");
      return;
    }
    const formStatus = loadFromStorage(STORAGE_KEYS.FORM_STATUS, {});
    const result = AppState.proposeSubjectsForFaculty(facultyId, allocatedSubjects, {
      role: "coordinator",
      userId: "coordinator",
      expectedVersion: formStatus.allocationVersion,
    });
    if (!result.ok) {
      uiError(result.error || "Allocation failed");
      return;
    }
    uiSuccess("Proposed allocation sent to Dean for confirmation");
    setSelectedFaculty(null);
    setAllocatedSubjects([]);
    window.dispatchEvent(new Event("storage"));
    setRefresh((r) => r + 1);
  };

  const getCapacity = (subjectId) => {
    if (!cycle) return null;
    const course = cycle.course || "BTech";
    const allocSem = AppState.getCycleAcademicSemester?.(cycle, course) ?? cycle.semester;
    return AppState.getSubjectCapacitySummary(subjectId, cycle.schoolId, allocSem, course);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Title>Subject Preference Review & Allocation</Title>

      {cycle && (
        <Card padding="16px" style={{ background: C.accent.blueBg }}>
          <p style={{ margin: 0, fontSize: 13, color: C.text.secondary }}>
            Active cycle #{cycle.cycleNumber} ({cycle.status}) — {cycle.subjectPool?.length || 0} subjects in pool
          </p>
        </Card>
      )}

      <PreferenceConflictMatrix cycleId={cycle?.id} />

      <CoordinatorSectionAllocationBoard />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Awaiting Coordinator</p>
          <p style={{ color: C.accent.gold, fontSize: 32, fontWeight: 700 }}>{pendingPrefs.length}</p>
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Awaiting Dean</p>
          <p style={{ color: C.accent.blue, fontSize: 32, fontWeight: 700 }}>{pendingDean.length}</p>
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Locked Assignments</p>
          <p style={{ color: C.accent.green, fontSize: 32, fontWeight: 700 }}>{lockedAll.length}</p>
        </Card>
        <Card padding="20px">
          <p style={{ color: C.text.tertiary, fontSize: 12 }}>Workload Used</p>
          <p style={{ color: C.accent.purple, fontSize: 32, fontWeight: 700 }}>
            {AppState.faculty.reduce((sum, f) => sum + (f.assignedHours || 0), 0)}h
          </p>
        </Card>
      </div>

      <div>
        <h4 style={{ color: C.text.primary, fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Pending Reviews</h4>
        {pendingPrefs.length === 0 ? (
          <Card>
            <p style={{ color: C.text.tertiary, textAlign: "center", padding: "20px 0" }}>No pending preference forms</p>
          </Card>
        ) : (
          pendingPrefs.map((pref) => {
            const faculty = AppState.faculty.find((f) => f.id === pref.facultyId);
            const lockedIds = new Set((pref.lockedAllocations || []).map((l) => l.subjectId));

            return (
              <Card key={pref.facultyId} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: `${faculty?.color || C.accent.blue}20`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: faculty?.color || C.accent.blue,
                        fontWeight: 700,
                      }}
                    >
                      {pref.avatar}
                    </div>
                    <div>
                      <p style={{ color: C.text.primary, fontWeight: 600, fontSize: 16 }}>{pref.facultyName}</p>
                      <p style={{ color: C.text.secondary, fontSize: 13 }}>
                        {faculty?.designation} · {faculty?.course}
                      </p>
                    </div>
                  </div>
                  <Badge variant="warning">Pending Allocation</Badge>
                </div>

                {(pref.lockedAllocations || []).length > 0 && (
                  <div style={{ marginBottom: 12, padding: 10, background: C.accent.greenBg, borderRadius: 8 }}>
                    <p style={{ fontSize: 12, color: C.accent.green, fontWeight: 600, marginBottom: 6 }}>Locked (prior cycles)</p>
                    {pref.lockedAllocations.map((l) => {
                      const subject = AppState.subjects.find((s) => s.id === l.subjectId);
                      return (
                        <Badge key={l.subjectId} variant="success" style={{ marginRight: 6, marginBottom: 4 }}>
                          {subject?.name}
                        </Badge>
                      );
                    })}
                  </div>
                )}

                <div style={{ marginBottom: 8 }}>
                  <p style={{ color: C.text.tertiary, fontSize: 12 }}>Workload:</p>
                  <p
                    style={{
                      color: (faculty?.assignedHours || 0) <= (faculty?.maxHours || 24) ? C.accent.green : C.accent.red,
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    Assigned: {faculty?.assignedHours || 0}h / {faculty?.maxHours}h | Remaining: {faculty?.remainingHours ?? faculty?.maxHours}h
                  </p>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <p style={{ color: C.text.tertiary, fontSize: 12, marginBottom: 8 }}>Subject Preferences:</p>
                  {pref.preferences?.map((p) => {
                    const subject = AppState.subjects.find((s) => s.id === p.subjectId);
                    const cap = getCapacity(p.subjectId);
                    const isLockedForThis = lockedIds.has(p.subjectId);

                    return (
                      <div
                        key={p.level}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 12px",
                          marginBottom: 4,
                          background: C.cardHover,
                          borderRadius: 8,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontWeight: 700, color: C.accent.gold }}>P{p.level}</span>
                          <span>{subject?.name}</span>
                          {cap && (
                            <Badge variant={cap.remaining === 0 ? "danger" : "secondary"}>
                              {cap.lockedCount}/{cap.capacity} sections
                            </Badge>
                          )}
                          {isLockedForThis && <Badge variant="success">Locked for this faculty</Badge>}
                        </div>
                        <span style={{ color: C.accent.blue, fontSize: 12 }}>{subject?.totalWeeklyClasses}h</span>
                      </div>
                    );
                  })}
                </div>

                {selectedFaculty === pref.facultyId ? (
                  <div>
                    <p style={{ color: C.accent.gold, fontSize: 13, marginBottom: 12 }}>
                      Select subjects to propose (max {faculty?.remainingHours ?? faculty?.maxHours}h remaining):
                    </p>
                    {pref.preferences?.map((p) => {
                      const subject = AppState.subjects.find((s) => s.id === p.subjectId);
                      const isSelected = allocatedSubjects.includes(p.subjectId);
                      const cap = getCapacity(p.subjectId);
                      const totalHours = allocatedSubjects.reduce((sum, sId) => {
                        const sub = AppState.subjects.find((subj) => subj.id === sId);
                        return sum + (sub?.totalWeeklyClasses || 0);
                      }, 0);
                      const wouldExceed =
                        totalHours + (subject?.totalWeeklyClasses || 0) > (faculty?.remainingHours ?? faculty?.maxHours);
                      const disabled = (cap?.remaining === 0) || lockedIds.has(p.subjectId) || (wouldExceed && !isSelected);

                      return (
                        <button
                          key={p.level}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setAllocatedSubjects(allocatedSubjects.filter((s) => s !== p.subjectId));
                            } else if (!disabled) {
                              setAllocatedSubjects([...allocatedSubjects, p.subjectId]);
                            }
                          }}
                          disabled={disabled}
                          style={{
                            display: "block",
                            width: "100%",
                            padding: "10px 12px",
                            marginBottom: 6,
                            background: isSelected ? C.accent.greenBg : "transparent",
                            border: `1px solid ${isSelected ? C.accent.green : C.border}`,
                            borderRadius: 8,
                            cursor: disabled ? "not-allowed" : "pointer",
                            textAlign: "left",
                            color: C.text.primary,
                            opacity: disabled ? 0.5 : 1,
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>
                              {subject?.name} (Pref {p.level})
                              {cap?.remaining === 0 ? " — all sections filled" : ""}
                            </span>
                            <span style={{ color: C.accent.blue }}>{subject?.totalWeeklyClasses}h</span>
                          </div>
                        </button>
                      );
                    })}
                    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                      <Button onClick={() => handlePropose(pref.facultyId)} variant="success" disabled={allocatedSubjects.length === 0}>
                        Submit to Dean
                      </Button>
                      <Button
                        onClick={() => {
                          setSelectedFaculty(null);
                          setAllocatedSubjects([]);
                        }}
                        variant="secondary"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button onClick={() => { setSelectedFaculty(pref.facultyId); setAllocatedSubjects([]); }} variant="primary">
                    Allocate Subjects
                  </Button>
                )}
              </Card>
            );
          })
        )}
      </div>

      {lockedAll.length > 0 && (
        <div>
          <h4 style={{ color: C.text.primary, fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Locked Allocations</h4>
          <Card>
            {lockedAll.map((a) => {
              const subject = AppState.subjects.find((s) => s.id === a.subjectId);
              const faculty = AppState.getFacultyById(a.facultyId);
              return (
                <div key={a.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span>{subject?.name}</span>
                  <span style={{ color: C.text.secondary }}>{faculty?.name}</span>
                </div>
              );
            })}
          </Card>
        </div>
      )}
    </div>
  );
}
