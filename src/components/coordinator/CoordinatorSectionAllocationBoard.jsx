import { Card, Badge, Title } from "../common";
import { AppState } from "../../AppState";
import { C } from "../../styles/theme";
import {
  SEMESTER4_SECTION_PLAN,
  SEMESTER4_COURSE,
  SEMESTER4_NUM,
} from "../../data/semester4AllocationPlan";

function trackVariant(track) {
  if (track === "AIML") return "primary";
  if (track === "AIDS") return "purple";
  if (track === "CYS") return "warning";
  if (track === "CC") return "success";
  return "secondary";
}

export function CoordinatorSectionAllocationBoard() {
  const subjects = AppState.subjects || [];
  const faculty = AppState.faculty || [];
  const allocations = AppState.subjectAllocations?.filter((a) => a.status === "locked") || [];
  const allPrefs = AppState.subjectPreferences?.filter((p) => p.submitted) || [];

  const getFacultyName = (id) => faculty.find((f) => f.id === id)?.name || `Faculty #${id}`;
  const getSubjectName = (id) => subjects.find((s) => s.id === id)?.name || id;

  const resolveFacultyForSlot = (section, subjectId, presetIds) => {
    const fromAlloc = allocations
      .filter((a) => a.section === section && a.subjectId === subjectId)
      .map((a) => a.facultyId);
    const ids = fromAlloc.length > 0 ? fromAlloc : presetIds;
    return ids.map(getFacultyName);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <Title level={3} style={{ marginBottom: 4 }}>
          Semester {SEMESTER4_NUM} — Section allocation overview
        </Title>
        <p style={{ margin: 0, fontSize: 13, color: C.text.secondary }}>
          {SEMESTER4_COURSE} · Sections A–I · Co-instructors per subject · P1 = allotted subject, P2–P3 = alternates
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 16,
        }}
      >
        {SEMESTER4_SECTION_PLAN.map((block) => (
          <Card
            key={block.section}
            padding="0"
            hover={false}
            style={{
              overflow: "hidden",
              border: `1px solid ${C.border}`,
              boxShadow: C.shadow.sm,
            }}
          >
            <div
              style={{
                padding: "14px 16px",
                background: `linear-gradient(135deg, ${C.accent.blueBg} 0%, ${C.surface} 100%)`,
                borderBottom: `1px solid ${C.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 700, color: C.text.primary }}>
                Section {block.section}
              </span>
              <Badge variant={trackVariant(block.track)}>{block.track}</Badge>
            </div>

            <ul style={{ listStyle: "none", margin: 0, padding: "8px 0" }}>
              {block.slots.map((slot) => {
                const names = resolveFacultyForSlot(block.section, slot.subjectId, slot.facultyIds);
                return (
                  <li
                    key={slot.subjectId}
                    style={{
                      padding: "10px 16px",
                      borderBottom: `1px solid ${C.border}`,
                    }}
                  >
                    <p
                      style={{
                        margin: "0 0 6px",
                        fontSize: 13,
                        fontWeight: 600,
                        color: C.text.primary,
                        lineHeight: 1.35,
                      }}
                    >
                      {getSubjectName(slot.subjectId)}
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {names.map((name) => (
                        <span
                          key={name}
                          style={{
                            fontSize: 12,
                            padding: "4px 10px",
                            borderRadius: 20,
                            background: C.accent.blueBg,
                            color: C.accent.blue,
                            fontWeight: 500,
                          }}
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>

      <Card padding="20px" style={{ border: `1px solid ${C.border}` }}>
        <Title level={4} style={{ marginBottom: 16 }}>
          Faculty preference summary
        </Title>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {allPrefs.length === 0 ? (
            <p style={{ color: C.text.tertiary, fontSize: 13, margin: 0 }}>
              No submitted preferences yet. Run autofill on the login page or wait for faculty submissions.
            </p>
          ) : (
            allPrefs.map((pref) => {
              const f = faculty.find((x) => x.id === pref.facultyId);
              const locks = allocations.filter((a) => a.facultyId === pref.facultyId);
              const allottedIds = [...new Set(locks.map((a) => a.subjectId))];

              return (
                <div
                  key={pref.facultyId}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: C.cardHover,
                    border: `1px solid ${C.border}`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: 8,
                      marginBottom: 10,
                    }}
                  >
                    <div>
                      <p style={{ margin: 0, fontWeight: 600, color: C.text.primary, fontSize: 15 }}>
                        {pref.facultyName || f?.name}
                      </p>
                      <p style={{ margin: "2px 0 0", fontSize: 12, color: C.text.tertiary }}>
                        {f?.designation} · {locks.length ? `Teaching ${locks.length} slot(s)` : "No locks yet"}
                      </p>
                    </div>
                    {allottedIds.length > 0 && (
                      <Badge variant="success">Allotted: {allottedIds.length} subject(s)</Badge>
                    )}
                  </div>

                  {locks.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <p
                        style={{
                          fontSize: 11,
                          color: C.text.tertiary,
                          margin: "0 0 6px",
                          textTransform: "uppercase",
                          letterSpacing: 0.5,
                        }}
                      >
                        Assigned sections
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {locks.map((a) => (
                          <span
                            key={a.id}
                            style={{
                              fontSize: 11,
                              padding: "3px 8px",
                              borderRadius: 6,
                              background: C.accent.greenBg,
                              color: C.accent.green,
                            }}
                          >
                            {getSubjectName(a.subjectId)} · Sec {a.section}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <p
                    style={{
                      fontSize: 11,
                      color: C.text.tertiary,
                      margin: "0 0 6px",
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    Preference order
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {pref.preferences?.map((p) => {
                      const isAllotted = allottedIds.includes(p.subjectId);
                      return (
                        <div
                          key={p.level}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "6px 10px",
                            borderRadius: 8,
                            background: isAllotted ? C.accent.goldBg : C.surface,
                            border: `1px solid ${isAllotted ? C.accent.gold : C.border}`,
                          }}
                        >
                          <span style={{ fontSize: 13, color: C.text.primary }}>
                            <strong style={{ color: C.accent.gold }}>P{p.level}</strong>
                            {" · "}
                            {p.subjectName || getSubjectName(p.subjectId)}
                            {isAllotted && (
                              <span
                                style={{
                                  marginLeft: 8,
                                  fontSize: 11,
                                  color: C.accent.green,
                                  fontWeight: 600,
                                }}
                              >
                                Allotted
                              </span>
                            )}
                            {!isAllotted && p.level > 1 && (
                              <span style={{ marginLeft: 8, fontSize: 11, color: C.text.tertiary }}>
                                Alternate
                              </span>
                            )}
                          </span>
                          <span style={{ fontSize: 12, color: C.accent.blue }}>{p.totalHours}h</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Card>
    </div>
  );
}
