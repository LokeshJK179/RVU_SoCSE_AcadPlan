import { useState, useEffect } from "react";
import { Card, Title, Button, Badge, Select } from "../common";
import { AppState } from "../../AppState";
import { COURSES, SEMESTERS } from "../../data/mockData";
import { C } from "../../styles/theme";
import * as sectionAlloc from "../../services/sectionAllocation";

export function DeanSemesterWorkflow() {
  const [course, setCourse] = useState("BTech");
  const [semester, setSemester] = useState(4);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const h = () => setRefresh((r) => r + 1);
    window.addEventListener("storage", h);
    return () => window.removeEventListener("storage", h);
  }, []);

  const cfg = AppState.semesterDetails?.[course]?.[semester] || {};
  const pendingList = AppState.getPendingSemesterSubjectLists?.() || [];
  const pendingMapping = AppState.getPendingSectionMappings?.() || [];

  const approveList = () => {
    AppState.approveSemesterSubjectList(course, semester);
    setRefresh((r) => r + 1);
    window.dispatchEvent(new Event("storage"));
    alert("Semester subject list approved. Director can configure section-wise subjects.");
  };

  const rejectList = () => {
    const reason = prompt("Rejection reason for semester subject list:");
    if (!reason) return;
    AppState.rejectSemesterSubjectList(course, semester, reason);
    setRefresh((r) => r + 1);
    window.dispatchEvent(new Event("storage"));
  };

  const approveMapping = () => {
    AppState.approveSectionMapping(course, semester);
    setRefresh((r) => r + 1);
    window.dispatchEvent(new Event("storage"));
    alert("Section mapping approved. Timetable generation will use per-section subjects.");
  };

  const rejectMapping = () => {
    const reason = prompt("Rejection reason for section mapping:");
    if (!reason) return;
    AppState.rejectSectionMapping(course, semester, reason);
    setRefresh((r) => r + 1);
    window.dispatchEvent(new Event("storage"));
  };

  const sections = sectionAlloc.getSectionNames(AppState.semesterDetails, course, semester);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Title>Semester & Section Configuration (Dean)</Title>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        <Select label="Course" value={course} onChange={(e) => setCourse(e.target.value)} options={COURSES.map((c) => ({ value: c, label: c }))} />
        <Select label="Semester" value={semester} onChange={(e) => setSemester(Number(e.target.value))} options={SEMESTERS.map((s) => ({ value: s, label: `Semester ${s}` }))} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        <Card padding="16px">
          <p style={{ fontSize: 12, color: C.text.tertiary }}>Pending subject lists</p>
          <p style={{ fontSize: 28, fontWeight: 700, color: C.accent.gold }}>{pendingList.length}</p>
        </Card>
        <Card padding="16px">
          <p style={{ fontSize: 12, color: C.text.tertiary }}>Pending section mappings</p>
          <p style={{ fontSize: 28, fontWeight: 700, color: C.accent.blue }}>{pendingMapping.length}</p>
        </Card>
      </div>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <Title level={4}>Semester Subject List</Title>
          <Badge variant={cfg.subjectListStatus === "approved" ? "success" : cfg.subjectListStatus === "pending_dean" ? "warning" : "secondary"}>
            {cfg.subjectListStatus || "draft"}
          </Badge>
        </div>
        <p style={{ fontSize: 13, color: C.text.secondary, marginBottom: 12 }}>
          {(cfg.subjects || []).length} subjects · {cfg.numberOfSections || sections.length} sections
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {(cfg.subjects || []).map((id) => {
            const s = AppState.subjects.find((x) => x.id === id);
            return (
              <Badge key={id} variant="primary">
                {s?.code || id}
              </Badge>
            );
          })}
        </div>
        {cfg.subjectListStatus === "pending_dean" && (
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="success" onClick={approveList}>
              Approve Subject List
            </Button>
            <Button variant="danger" onClick={rejectList}>
              Reject
            </Button>
          </div>
        )}
        {cfg.subjectListFeedback && (
          <p style={{ fontSize: 12, color: C.accent.red, marginTop: 8 }}>Feedback: {cfg.subjectListFeedback}</p>
        )}
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <Title level={4}>Section-wise Mapping</Title>
          <Badge variant={cfg.sectionMappingStatus === "approved" ? "success" : cfg.sectionMappingStatus === "pending_dean" ? "warning" : "secondary"}>
            {cfg.sectionMappingStatus || "locked"}
          </Badge>
        </div>
        {cfg.sectionSubjects && (
          <div style={{ marginBottom: 16 }}>
            {sections.map((sec) => (
              <div key={sec} style={{ marginBottom: 12 }}>
                <p style={{ fontWeight: 600, fontSize: 13 }}>Section {sec}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {(cfg.sectionSubjects[sec] || []).map((id) => {
                    const s = AppState.subjects.find((x) => x.id === id);
                    return (
                      <Badge key={id} variant="primary">
                        {s?.name || id}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
        {cfg.sectionMappingStatus === "pending_dean" && (
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="success" onClick={approveMapping}>
              Approve Section Mapping
            </Button>
            <Button variant="danger" onClick={rejectMapping}>
              Reject
            </Button>
          </div>
        )}
      </Card>

      {pendingList.length > 0 && (
        <Card>
          <Title level={4}>All Pending Subject Lists</Title>
          {pendingList.map((item) => (
            <div key={`${item.course}-${item.semester}`} style={{ padding: 8, borderBottom: `1px solid ${C.border}` }}>
              {item.course} — Semester {item.semester} ({item.subjects?.length || 0} subjects)
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
