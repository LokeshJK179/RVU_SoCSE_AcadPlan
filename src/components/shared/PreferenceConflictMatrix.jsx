import { Card, Badge } from "../common";
import { AppState } from "../../AppState";
import * as allocationEngine from "../../services/allocationEngine";
import { C } from "../../styles/theme";

export function PreferenceConflictMatrix({ cycleId }) {
  const cycle = cycleId
    ? AppState.allocationCycles.find((c) => c.id === cycleId)
    : AppState.getActiveCycle();

  if (!cycle) {
    return (
      <Card>
        <p style={{ color: C.text.tertiary, textAlign: "center", padding: 16 }}>No active allocation cycle</p>
      </Card>
    );
  }

  const ctx = AppState.getAllocationContext(cycle.course || "BTech");
  const conflicts = allocationEngine.detectOverlappingPreferences(cycle.id, ctx);
  const snapshot = allocationEngine.getAllocationSnapshot(cycle.id, ctx);
  const { allocated, unallocated, capacityBySubject } = snapshot;

  return (
    <Card>
      <h4 style={{ color: C.text.primary, marginBottom: 12, fontWeight: 600 }}>
        Allocation & Conflicts — Cycle #{cycle.cycleNumber}
        {cycle.status === "refloat" && <Badge variant="warning" style={{ marginLeft: 8 }}>Re-float</Badge>}
        {cycle.status === "blocked" && <Badge variant="danger" style={{ marginLeft: 8 }}>Blocked</Badge>}
      </h4>

      <StatsRow allocated={allocated.length} unallocated={unallocated.length} conflicts={conflicts.length} />

      {unallocated.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <p style={{ fontSize: 12, color: C.text.tertiary, marginBottom: 8 }}>Subjects with open section capacity</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {unallocated.map((subjectId) => {
              const subject = AppState.subjects.find((s) => s.id === subjectId);
              const cap = capacityBySubject?.[subjectId];
              return (
                <Badge key={subjectId} variant="warning">
                  {subject?.name || subjectId} ({cap?.lockedCount || 0}/{cap?.capacity || "?"})
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      {conflicts.length === 0 ? (
        <p style={{ color: C.text.tertiary, fontSize: 13, marginTop: 12 }}>No overlapping preferences in this cycle.</p>
      ) : (
        <div style={{ marginTop: 16, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                <th style={{ textAlign: "left", padding: 8, color: C.text.tertiary }}>Subject</th>
                <th style={{ textAlign: "left", padding: 8, color: C.text.tertiary }}>Faculty competing</th>
              </tr>
            </thead>
            <tbody>
              {conflicts.map((row) => {
                const subject = AppState.subjects.find((s) => s.id === row.subjectId);
                return (
                  <tr key={row.subjectId} style={{ borderBottom: `1px solid ${C.border}` }}>
                    <td style={{ padding: 8 }}>
                      {subject?.name || row.subjectId}
                      <Badge variant="danger" style={{ marginLeft: 8 }}>{row.facultyIds.length} applicants</Badge>
                    </td>
                    <td style={{ padding: 8, color: C.text.secondary }}>
                      {row.facultyIds.map((fid) => {
                        const f = AppState.faculty.find((x) => x.id === fid);
                        const pref = AppState.getPreferenceByFacultyId(fid);
                        const level = row.choices?.find((c) => c.facultyId === fid)?.level;
                        return (
                          <span key={fid} style={{ display: "inline-block", marginRight: 8, marginBottom: 4 }}>
                            {f?.name || fid}
                            {level != null && <span style={{ color: C.accent.blue }}> (P{level})</span>}
                            {pref?.status === "partially_approved" && (
                              <Badge variant="success" style={{ marginLeft: 4 }}>partial</Badge>
                            )}
                          </span>
                        );
                      })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function StatsRow({ allocated, unallocated, conflicts }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
      <Stat label="Locked" value={allocated} color={C.accent.green} />
      <Stat label="Unassigned" value={unallocated} color={C.accent.gold} />
      <Stat label="Conflicts" value={conflicts} color={C.accent.red} />
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ padding: 10, background: C.cardHover, borderRadius: 8, textAlign: "center" }}>
      <p style={{ fontSize: 11, color: C.text.tertiary }}>{label}</p>
      <p style={{ fontSize: 22, fontWeight: 700, color }}>{value}</p>
    </div>
  );
}
