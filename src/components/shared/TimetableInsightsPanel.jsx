import { Card, Title, Badge } from "../common";
import { useC } from "../../context/ThemeContext";

export function TimetableInsightsPanel({ report }) {
  const C = useC();
  if (!report) return null;

  const generatedAt = report.generatedAt
    ? new Date(report.generatedAt).toLocaleString()
    : "Unknown";

  return (
    <Card padding="20px" style={{ borderLeft: `4px solid ${C.accent.blue}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <div>
          <Title level={4} style={{ marginBottom: 4 }}>Why this timetable was generated</Title>
          <p style={{ fontSize: 12, color: C.text.secondary, margin: 0 }}>
            Last generated: {generatedAt}
            {report.filters && (
              <> · Scope: Course {report.filters.course}, Semester {report.filters.semester}, Section {report.filters.section}</>
            )}
          </p>
        </div>
        <Badge variant="secondary">{report.approvedCourseCount ?? 0} approved subjects</Badge>
      </div>

      <ul style={{ margin: "0 0 16px", paddingLeft: 20, color: C.text.primary, fontSize: 13, lineHeight: 1.6 }}>
        {(report.summaryLines || []).map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>

      {(report.mismatches || []).map((m) => (
        <div
          key={`${m.course}_${m.semester}`}
          style={{
            marginBottom: 12,
            padding: 12,
            borderRadius: 8,
            background: m.aligned ? C.cardHover : C.accent.redBg,
          }}
        >
          <p style={{ fontSize: 13, fontWeight: 600, color: C.text.primary, margin: "0 0 6px" }}>
            {m.course} · Semester {m.semester}
          </p>
          <p style={{ fontSize: 12, color: C.text.secondary, margin: "0 0 4px" }}>
            Director sections ({m.numberOfSections}):{" "}
            <strong>{(m.sections || []).join(", ") || "—"}</strong>
          </p>
          <p style={{ fontSize: 12, color: C.text.secondary, margin: "0 0 4px" }}>
            In timetable: <strong>{(m.generated || []).join(", ") || "none"}</strong>
          </p>
          {m.missing?.length > 0 && (
            <p style={{ fontSize: 12, color: C.accent.red, margin: "4px 0 0" }}>
              Missing from timetable: {m.missing.join(", ")} — regenerate with Section = All after Director saves Semester Details.
            </p>
          )}
          {m.extra?.length > 0 && (
            <p style={{ fontSize: 12, color: C.accent.gold, margin: "4px 0 0" }}>
              Extra sections (not in director list): {m.extra.join(", ")}
            </p>
          )}
        </div>
      ))}

      <Title level={5} style={{ marginTop: 8, marginBottom: 8 }}>Why there are free slots</Title>
      <ul style={{ margin: 0, paddingLeft: 20, color: C.text.secondary, fontSize: 12, lineHeight: 1.55 }}>
        {(report.freeSlotReasons || []).map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>

      {report.grid && (
        <p style={{ fontSize: 11, color: C.text.tertiary, marginTop: 12, marginBottom: 0 }}>
          Weekly grid: {report.grid.classSlotsPerDay} class periods × {report.grid.days} days = {report.grid.totalCells} cells;
          {report.grid.blockedCells} blocked (minor/elective windows); ~{report.grid.availableCells} available for scheduling.
        </p>
      )}

      {report.sectionDetails?.length > 0 && (
        <div style={{ marginTop: 16, overflowX: "auto" }}>
          <Title level={5} style={{ marginBottom: 8 }}>Per-section utilization</Title>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                <th style={{ textAlign: "left", padding: 8, color: C.text.secondary }}>Section</th>
                <th style={{ textAlign: "right", padding: 8, color: C.text.secondary }}>Classes</th>
                <th style={{ textAlign: "right", padding: 8, color: C.text.secondary }}>Scheduled</th>
                <th style={{ textAlign: "right", padding: 8, color: C.text.secondary }}>Free</th>
                <th style={{ textAlign: "right", padding: 8, color: C.text.secondary }}>Blocked</th>
                <th style={{ textAlign: "right", padding: 8, color: C.text.secondary }}>Fill %</th>
              </tr>
            </thead>
            <tbody>
              {report.sectionDetails.map((row) => (
                <tr key={`${row.course}_${row.semester}_${row.section}`} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: 8, color: C.text.primary }}>
                    {row.course} S{row.semester} · {row.section}
                  </td>
                  <td style={{ padding: 8, textAlign: "right", color: C.text.primary }}>{row.classCount}</td>
                  <td style={{ padding: 8, textAlign: "right", color: C.accent.green }}>{row.scheduledCells}</td>
                  <td style={{ padding: 8, textAlign: "right", color: C.accent.gold }}>{row.freeCells}</td>
                  <td style={{ padding: 8, textAlign: "right", color: C.text.tertiary }}>{row.blockedCells}</td>
                  <td style={{ padding: 8, textAlign: "right", color: C.accent.blue }}>{row.utilizationPct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
