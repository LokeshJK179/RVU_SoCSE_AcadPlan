import { useState, useEffect } from "react";
import { Card, Title, Button, Select, Badge } from "../common";
import { AppState } from "../../AppState";
import { COURSES, SEMESTERS } from "../../data/mockData";
import { C } from "../../styles/theme";
import * as sectionAlloc from "../../services/sectionAllocation";

export function DirectorSectionSubjectMapping() {
  const [course, setCourse] = useState("BTech");
  const [semester, setSemester] = useState(4);
  const [semesterOptions, setSemesterOptions] = useState([4]);
  const [sectionSubjects, setSectionSubjects] = useState({});
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const handler = () => {
      setRefresh((r) => r + 1);
      const list = AppState.getSemestersForCourse?.(course) || SEMESTERS;
      setSemesterOptions(list);
    };
    handler();
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [course]);

  const cfg = AppState.semesterDetails?.[course]?.[semester] || {};
  const sections = sectionAlloc.getSectionNames(AppState.semesterDetails, course, semester);
  const pool = cfg.subjects || [];
  const canEdit = cfg.subjectListStatus === "approved" && cfg.sectionMappingStatus !== "pending_dean";
  const mappingApproved = cfg.sectionMappingStatus === "approved";

  useEffect(() => {
    const existing = cfg.sectionSubjects || {};
    const init = {};
    sections.forEach((sec) => {
      init[sec] = [...(existing[sec] || [])];
    });
    setSectionSubjects(init);
  }, [course, semester, refresh, sections.join(",")]);

  const toggleSubject = (section, subjectId) => {
    setSectionSubjects((prev) => {
      const list = prev[section] || [];
      const next = list.includes(subjectId) ? list.filter((id) => id !== subjectId) : [...list, subjectId];
      return { ...prev, [section]: next };
    });
  };

  const handleSave = () => {
    if (!canEdit) {
      alert("Section mapping unlocks after the Dean approves the semester subject list.");
      return;
    }
    AppState.saveSectionSubjectMapping(course, semester, sectionSubjects, { submitForDean: false });
    alert("Section-wise mapping saved as draft.");
    setRefresh((r) => r + 1);
    window.dispatchEvent(new Event("storage"));
  };

  const handleSubmitToDean = () => {
    if (!canEdit) return;
    const empty = sections.some((s) => !(sectionSubjects[s]?.length > 0));
    if (empty) {
      alert("Assign at least one subject to every section before submitting.");
      return;
    }
    AppState.saveSectionSubjectMapping(course, semester, sectionSubjects, { submitForDean: true });
    alert("Section mapping submitted to Dean for approval.");
    setRefresh((r) => r + 1);
    window.dispatchEvent(new Event("storage"));
  };

  const statusBadge = () => {
    if (mappingApproved) return <Badge variant="success">Mapping approved</Badge>;
    if (cfg.sectionMappingStatus === "pending_dean") return <Badge variant="warning">Awaiting Dean</Badge>;
    if (cfg.subjectListStatus === "pending_dean") return <Badge variant="warning">Subject list pending Dean</Badge>;
    if (cfg.subjectListStatus !== "approved") return <Badge variant="secondary">Configure semester subjects first</Badge>;
    return <Badge variant="primary">Ready to map</Badge>;
  };

  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <Title level={4}>Section-wise Subject Configuration</Title>
        {statusBadge()}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, marginBottom: 20 }}>
        <Select label="Course" value={course} onChange={(e) => setCourse(e.target.value)} options={COURSES.map((c) => ({ value: c, label: c }))} />
        <Select
          label="Semester"
          value={semester}
          onChange={(e) => setSemester(Number(e.target.value))}
          options={semesterOptions.map((s) => ({ value: s, label: `Semester ${s}` }))}
        />
      </div>

      <p style={{ fontSize: 13, color: C.text.secondary, marginBottom: 16 }}>
        {sections.length} section(s): {sections.join(", ")}. Each subject&apos;s allocation capacity equals the number of sections where it appears.
      </p>

      {!canEdit && (
        <div style={{ padding: 12, background: C.accent.goldBg, borderRadius: 8, marginBottom: 16 }}>
          <p style={{ margin: 0, fontSize: 13, color: C.accent.gold }}>
            {cfg.subjectListStatus === "pending_dean"
              ? "Dean must approve the semester subject list before section mapping."
              : "Save semester details and submit the subject list for Dean approval in Semester Details."}
          </p>
        </div>
      )}

      {pool.length === 0 ? (
        <p style={{ color: C.text.tertiary }}>No subjects in semester list. Add subjects in Semester Details.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {sections.map((sec) => (
            <div key={sec} style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
              <h5 style={{ margin: "0 0 12px", color: C.text.primary }}>Section {sec}</h5>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {pool.map((subjectId) => {
                  const subject = AppState.subjects.find((s) => s.id === subjectId);
                  const selected = (sectionSubjects[sec] || []).includes(subjectId);
                  return (
                    <button
                      key={subjectId}
                      type="button"
                      disabled={!canEdit}
                      onClick={() => toggleSubject(sec, subjectId)}
                      style={{
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: `1px solid ${selected ? C.accent.green : C.border}`,
                        background: selected ? C.accent.greenBg : C.cardHover,
                        cursor: canEdit ? "pointer" : "not-allowed",
                        opacity: canEdit ? 1 : 0.6,
                        fontSize: 12,
                      }}
                    >
                      {subject?.code || subjectId} — {subject?.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <Button onClick={handleSave} variant="secondary" disabled={!canEdit}>
          Save Draft
        </Button>
        <Button onClick={handleSubmitToDean} variant="success" disabled={!canEdit || cfg.sectionMappingStatus === "pending_dean"}>
          Submit to Dean
        </Button>
      </div>
    </Card>
  );
}
