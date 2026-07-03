// src/components/shared/TimetableConfigModal.jsx
import { useState, useEffect, useMemo } from "react";
import { Title, Button, Input, Select } from "../common";
import { AppState } from "../../AppState";
import { COURSES, SEMESTERS } from "../../data/mockData";
import { useC } from "../../context/ThemeContext";
import {
  createDefaultBlockedWindow,
  syncBlockedWindowLabels,
} from "../../utils/timetableBlockedSlots";
import { generateTimeSlots } from "../../utils/timetableUtils";
import * as sectionAlloc from "../../services/sectionAllocation";

function collectAllConfiguredSections(semesterDetails) {
  const names = new Set();
  for (const course of COURSES) {
    const semesters = Object.keys(semesterDetails?.[course] || {})
      .map((k) => parseInt(k, 10))
      .filter((n) => !Number.isNaN(n));
    for (const sem of semesters) {
      sectionAlloc
        .getSectionNames(semesterDetails, course, sem)
        .forEach((s) => names.add(s));
    }
  }
  return [...names].sort();
}

export function TimetableConfigModal({ isOpen, onClose, onGenerate, initialFilters = {} }) {
  const C = useC();
  const [config, setConfig] = useState({ ...AppState.timetableConfig });
  const [filters, setFilters] = useState({
    course: initialFilters.course || "all",
    semester: initialFilters.semester || "all",
    section: initialFilters.section || "all",
  });
  const [refreshKey, setRefreshKey] = useState(0);

  const blockedLabelOpts = useMemo(() => {
    const semester =
      filters.semester !== "all"
        ? parseInt(filters.semester, 10)
        : 4;
    return {
      course: filters.course !== "all" ? filters.course : "BTech",
      semester,
    };
  }, [filters.course, filters.semester, refreshKey]);

  useEffect(() => {
    if (!isOpen) return;
    const loaded = syncBlockedWindowLabels(
      { ...AppState.timetableConfig },
      AppState.subjects || [],
      blockedLabelOpts
    );
    setConfig(loaded);
    const onStorage = () => setRefreshKey((k) => k + 1);
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [isOpen]);

  const semesterOptions = useMemo(() => {
    if (filters.course === "all") {
      const all = new Set(SEMESTERS);
      COURSES.forEach((c) => {
        (AppState.getSemestersForCourse?.(c) || SEMESTERS).forEach((s) => all.add(s));
      });
      return [...all].sort((a, b) => a - b);
    }
    return AppState.getSemestersForCourse?.(filters.course) || SEMESTERS;
  }, [filters.course, refreshKey]);

  const sectionOptions = useMemo(() => {
    const details = AppState.semesterDetails || {};
    if (filters.course === "all" || filters.semester === "all") {
      return collectAllConfiguredSections(details);
    }
    return sectionAlloc.getSectionNames(details, filters.course, parseInt(filters.semester, 10));
  }, [filters.course, filters.semester, refreshKey]);

  const sectionCountHint = useMemo(() => {
    if (filters.course === "all" || filters.semester === "all") {
      const n = collectAllConfiguredSections(AppState.semesterDetails || {}).length;
      return n > 0 ? `${n} section(s) configured across courses` : "Using default sections A–C until Director configures more";
    }
    const cfg = AppState.semesterDetails?.[filters.course]?.[filters.semester];
    const n = sectionAlloc.getSectionNames(AppState.semesterDetails, filters.course, parseInt(filters.semester, 10)).length;
    return cfg?.numberOfSections
      ? `Director configured ${n} section(s): ${sectionAlloc.getSectionNames(AppState.semesterDetails, filters.course, parseInt(filters.semester, 10)).join(", ")}`
      : `${n} section(s) available`;
  }, [filters.course, filters.semester, refreshKey]);

  const updateConfig = (field, value) => {
    setConfig({ ...config, [field]: value });
  };

  const updateLunchBreak = (field, value) => {
    setConfig({ ...config, lunchBreak: { ...config.lunchBreak, [field]: value } });
  };

  const blockedSlotWindows = config.blockedSlotWindows || [];

  const updateBlockedWindow = (index, field, value) => {
    const next = blockedSlotWindows.map((w, i) => (i === index ? { ...w, [field]: value } : w));
    setConfig({ ...config, blockedSlotWindows: next });
  };

  const toggleBlockedDay = (index, day) => {
    const w = blockedSlotWindows[index];
    const days = w.days || [];
    const nextDays = days.includes(day) ? days.filter((d) => d !== day) : [...days, day];
    updateBlockedWindow(index, "days", nextDays);
  };

  const addBlockedWindow = (type) => {
    const existing = blockedSlotWindows.filter((w) => w.type === type);
    const nextWindow = createDefaultBlockedWindow(
      type,
      AppState.subjects || [],
      blockedLabelOpts
    );
    if (type === "elective" && existing.length === 0) {
      const minorWin = blockedSlotWindows.find((w) => w.type === "minor");
      if (minorWin?.endTime) nextWindow.startTime = minorWin.endTime;
    }
    setConfig({
      ...config,
      blockedSlotWindows: [...blockedSlotWindows, nextWindow],
    });
  };

  const removeBlockedWindow = (index) => {
    setConfig({
      ...config,
      blockedSlotWindows: blockedSlotWindows.filter((_, i) => i !== index),
    });
  };

  const handleGenerate = () => {
    const synced = syncBlockedWindowLabels(config, AppState.subjects || [], blockedLabelOpts);
    AppState.updateTimetableConfig(synced);
    onGenerate({ config: synced, filters });
  };

  const periods = useMemo(() => {
    return generateTimeSlots(config).map((slot) => ({
      type: slot.isLunch ? "lunch" : slot.isBreak ? "break" : "class",
      start: slot.time,
      end: slot.endTime,
      period: slot.period,
    }));
  }, [config]);

  if (!isOpen) return null;

  const modalShell = {
    maxWidth: 650,
    width: "min(92vw, 650px)",
    maxHeight: "min(90vh, 900px)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    background: C.card,
    borderRadius: 16,
    border: `1px solid ${C.border}`,
    boxShadow: C.shadow.xl,
  };

  const headerFooterPad = { paddingLeft: 24, paddingRight: 24 };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Timetable configuration"
      style={{
        position: "fixed",
        inset: 0,
        background: C.overlay,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "clamp(12px, 3vh, 24px)",
      }}
    >
      <div style={modalShell}>
        <div
          style={{
            flexShrink: 0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
            paddingTop: 20,
            paddingBottom: 16,
            borderBottom: `1px solid ${C.border}`,
            ...headerFooterPad,
          }}
        >
          <Title level={3}>Timetable Configuration</Title>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              background: "none",
              border: "none",
              color: C.text.tertiary,
              fontSize: 26,
              lineHeight: 1,
              cursor: "pointer",
              padding: 4,
              marginTop: -4,
            }}
          >
            ×
          </button>
        </div>

        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            WebkitOverflowScrolling: "touch",
            scrollBehavior: "smooth",
            paddingTop: 16,
            paddingBottom: 20,
            ...headerFooterPad,
          }}
        >
          <div
            style={{
              marginBottom: 20,
              padding: 12,
              background: C.cardHover,
              borderRadius: 8,
            }}
          >
            <Title level={4}>Generate For</Title>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                gap: 12,
              }}
            >
              <Select
                label="Course"
                value={filters.course}
                onChange={(e) =>
                  setFilters({ ...filters, course: e.target.value, section: "all" })
                }
                options={[
                  { value: "all", label: "All Courses" },
                  ...COURSES.map((c) => ({ value: c, label: c })),
                ]}
              />
              <Select
                label="Semester"
                value={filters.semester}
                onChange={(e) =>
                  setFilters({ ...filters, semester: e.target.value, section: "all" })
                }
                options={[
                  { value: "all", label: "All Semesters" },
                  ...semesterOptions.map((s) => ({
                    value: String(s),
                    label: `Semester ${s}`,
                  })),
                ]}
              />
              <Select
                label="Section"
                value={filters.section}
                onChange={(e) =>
                  setFilters({ ...filters, section: e.target.value })
                }
                options={[
                  { value: "all", label: "All Sections" },
                  ...sectionOptions.map((s) => ({ value: s, label: `Section ${s}` })),
                ]}
              />
            </div>
            <p style={{ fontSize: 12, color: C.accent.blue, marginTop: 8, marginBottom: 0 }}>
              {sectionCountHint}
            </p>
            <p style={{ fontSize: 12, color: C.text.tertiary, marginTop: 6, marginBottom: 0 }}>
              Sections come from Director → Semester Details. Generating &quot;All&quot; builds every configured section (e.g. A–I).
            </p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <Title level={4}>Daily Schedule</Title>

            <Input
              label="Start Time"
              type="time"
              value={config.startTime}
              onChange={(e) => updateConfig("startTime", e.target.value)}
            />

            <Input
              label="End Time"
              type="time"
              value={config.endTime}
              onChange={(e) => updateConfig("endTime", e.target.value)}
            />

            <Input
              label="Class Duration (minutes)"
              type="number"
              min="30"
              max="120"
              step="5"
              value={config.classDuration}
              onChange={(e) =>
                updateConfig("classDuration", parseInt(e.target.value, 10))
              }
            />

            <Input
              label="Break After Every 2 Classes (minutes)"
              type="number"
              min="0"
              max="30"
              step="5"
              value={config.breakDuration}
              onChange={(e) =>
                updateConfig("breakDuration", parseInt(e.target.value, 10))
              }
            />

            <div
              style={{
                marginTop: 8,
                padding: 8,
                background: C.accent.blueBg,
                borderRadius: 6,
              }}
            >
              <p style={{ color: C.accent.blue, fontSize: 12, margin: 0 }}>
                Schedule Pattern:{" "}
                <strong>
                  Class → Class → Break → Class → Class → Lunch → Class → Class →
                  Break → Class → Class
                </strong>
              </p>
              <p style={{ color: C.accent.blue, fontSize: 11, margin: "4px 0 0 0" }}>
                A {config.breakDuration} minute break will be given after
                every 2 classes
              </p>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <Title level={4}>Lunch Break</Title>
            <p style={{ fontSize: 12, color: C.text.tertiary, marginBottom: 8 }}>
              Lunch will be automatically placed after every 4 class periods in the day.
            </p>
            <Input
              label="Lunch Break Duration (minutes)"
              type="number"
              min="30"
              max="90"
              step="5"
              value={config.lunchBreak.duration}
              onChange={(e) =>
                updateLunchBreak("duration", parseInt(e.target.value, 10))
              }
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <Title level={4}>Optional Blocked Slots (Minor / Elective)</Title>
            <p style={{ fontSize: 12, color: C.text.tertiary, marginBottom: 12 }}>
              Optional. Blocked windows reserve time — no regular classes will be scheduled there.
            </p>
            {blockedSlotWindows.map((w, idx) => (
              <div
                key={w.id || idx}
                style={{ padding: 12, marginBottom: 12, border: `1px solid ${C.border}`, borderRadius: 8, background: C.cardHover }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <strong style={{ fontSize: 13 }}>{w.label || w.type}</strong>
                  <button type="button" onClick={() => removeBlockedWindow(idx)} style={{ background: "none", border: "none", color: C.accent.red, cursor: "pointer" }}>Remove</button>
                </div>
                <p style={{ fontSize: 12, color: C.text.tertiary, marginBottom: 4 }}>Days</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                  {config.days.map((day) => (
                    <button key={day} type="button" onClick={() => toggleBlockedDay(idx, day)} style={{ padding: "4px 10px", borderRadius: 6, border: `1px solid ${(w.days || []).includes(day) ? C.accent.purple : C.border}`, background: (w.days || []).includes(day) ? "#f3e8ff" : "transparent", fontSize: 11, cursor: "pointer" }}>{day.slice(0, 3)}</button>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <Input label="Start" type="time" value={w.startTime} onChange={(e) => updateBlockedWindow(idx, "startTime", e.target.value)} />
                  <Input label="End" type="time" value={w.endTime} onChange={(e) => updateBlockedWindow(idx, "endTime", e.target.value)} />
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="secondary" onClick={() => addBlockedWindow("minor")}>+ Minor block</Button>
              <Button variant="secondary" onClick={() => addBlockedWindow("elective")}>+ Elective block</Button>
            </div>
          </div>

          <div
            style={{
              marginBottom: 0,
              padding: 16,
              background: C.cardHover,
              borderRadius: 12,
            }}
          >
            <Title level={4}>Preview</Title>
            <div>
              {periods.map((slot, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px 12px",
                    marginBottom: 4,
                    borderRadius: 6,
                    background:
                      slot.type === "lunch"
                        ? C.accent.goldBg
                        : slot.type === "break"
                          ? C.accent.blueBg
                          : "transparent",
                    borderBottom:
                      i < periods.length - 1 ? `1px solid ${C.border}` : "none",
                  }}
                >
                  <span
                    style={{
                      width: 60,
                      fontSize: 12,
                      fontWeight: 600,
                      color:
                        slot.type === "lunch"
                          ? C.accent.gold
                          : slot.type === "break"
                            ? C.accent.blue
                            : C.text.primary,
                    }}
                  >
                    {slot.period}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      color:
                        slot.type === "lunch"
                          ? C.accent.gold
                          : slot.type === "break"
                            ? C.accent.blue
                            : C.text.primary,
                      fontSize: 13,
                      fontWeight: slot.type === "lunch" ? 600 : 400,
                    }}
                  >
                    {slot.type === "lunch" && "🍽️ "}
                    {slot.type === "break" && "☕ "}
                    {slot.start} - {slot.end}
                    {slot.type === "break" && " (Short Break)"}
                    {slot.type === "lunch" && " (Lunch Break)"}
                  </span>
                  {slot.type === "class" && (
                    <span style={{ fontSize: 11, color: C.text.tertiary }}>
                      {config.classDuration} min
                    </span>
                  )}
                  {slot.type === "break" && (
                    <span style={{ fontSize: 11, color: C.accent.blue }}>
                      {config.breakDuration} min
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            flexShrink: 0,
            borderTop: `1px solid ${C.border}`,
            paddingTop: 14,
            paddingBottom: 20,
            ...headerFooterPad,
            background: C.card,
          }}
        >
          <div
            style={{
              marginBottom: 14,
              padding: 12,
              background: C.accent.greenBg,
              borderRadius: 8,
            }}
          >
            <p
              style={{
                color: C.accent.green,
                fontSize: 12,
                margin: 0,
                textAlign: "center",
              }}
            >
              Summary: {periods.filter((p) => p.type === "class").length}{" "}
              classes | {periods.filter((p) => p.type === "break").length} short
              breaks | 1 lunch break
            </p>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <Button onClick={handleGenerate} variant="success" fullWidth>
              Generate Timetable
            </Button>
            <Button onClick={onClose} variant="secondary" fullWidth>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
