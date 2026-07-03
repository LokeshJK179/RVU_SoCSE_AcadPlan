/** Optional minor / elective blocked windows before timetable generation */

function parseTime(t) {
  return new Date(`1970-01-01T${t}:00`).getTime();
}

function formatTime(ms) {
  return new Date(ms).toTimeString().substring(0, 5);
}

const GENERIC_MINOR_LABELS = new Set(["Minor Subjects", "Minor Slot", ""]);

/** Minor subject names from the approved subject list */
export function getMinorSubjectNames(subjects = [], { course, semester } = {}) {
  let list = (subjects || []).filter(
    (s) => String(s.subjectType || "").toLowerCase() === "minor"
  );
  if (course && course !== "all") {
    list = list.filter((s) => s.course === course);
  }
  if (semester != null && semester !== "all" && !Number.isNaN(Number(semester))) {
    list = list.filter((s) => Number(s.semester) === Number(semester));
  }
  return [...new Set(list.map((s) => s.name).filter(Boolean))];
}

export function buildMinorBlockLabel(subjects = [], opts = {}) {
  const names = getMinorSubjectNames(subjects, opts);
  return names.length ? names.join(" · ") : "Minor Subjects";
}

function getGeneralElectiveSubjectNames(subjects = [], { course, semester } = {}) {
  let list = (subjects || []).filter(
    (s) => String(s.subjectType || "").toLowerCase() === "general elective"
  );
  if (course && course !== "all") {
    list = list.filter((s) => s.course === course);
  }
  if (semester != null && semester !== "all" && !Number.isNaN(Number(semester))) {
    list = list.filter((s) => Number(s.semester) === Number(semester));
  }
  return [...new Set(list.map((s) => s.name).filter(Boolean))];
}

export function syncBlockedWindowLabels(config, subjects = [], opts = {}) {
  if (!config?.blockedSlotWindows?.length) return config;
  const minorLabel = buildMinorBlockLabel(subjects, opts);
  return {
    ...config,
    blockedSlotWindows: config.blockedSlotWindows.map((w) =>
      w.type === "minor" ? { ...w, label: minorLabel } : w
    ),
  };
}

function timeAllowsAnotherClassAfter(fromTime, config, end, lunchStart, lunchEnd, lunchAdded) {
  let current = new Date(fromTime);
  const classMs = config.classDuration * 60000;
  let slotEnd = new Date(current.getTime() + classMs);
  if (!lunchAdded && slotEnd > lunchStart && current < lunchEnd) {
    current = new Date(lunchEnd);
    slotEnd = new Date(current.getTime() + classMs);
  }
  return slotEnd <= end;
}

/** True if a short break should appear in the grid / timeline at this point */
export function isBreakNearBlockedWindow(breakStart, breakEnd, config) {
  const windows = getBlockedSlotWindows(config);
  if (!windows.length) return false;
  const startMs = parseTime(breakStart);
  const endMs = parseTime(breakEnd);

  // Only prevent breaks that actually overlap a blocked window.
  // Breaks are allowed immediately before/after minors or electives,
  // and in the gaps between different blocked windows.
  for (const w of windows) {
    const wStart = parseTime(w.startTime);
    const wEnd = parseTime(w.endTime);
    if (slotRangeOverlaps(startMs, endMs, wStart, wEnd)) return true;
  }
  return false;
}

export function shouldInsertShortBreak(currentAfterClass, config, { lunchAdded = false } = {}) {
  const breakDuration = config?.breakDuration ?? 0;
  if (breakDuration <= 0) return false;

  const end = new Date(`1970-01-01T${config.endTime}:00`);
  const lunchStart = new Date(`1970-01-01T${config.lunchBreak.start}:00`);
  const lunchEnd = new Date(lunchStart.getTime() + config.lunchBreak.duration * 60000);

  const breakStartMs = currentAfterClass.getTime();
  const breakEndMs = breakStartMs + breakDuration * 60000;
  const breakStart = formatTime(breakStartMs);
  const breakEnd = formatTime(breakEndMs);

  if (!lunchAdded) {
    if (breakEndMs > lunchStart.getTime() && breakStartMs < lunchEnd.getTime()) return false;
    if (breakEndMs > lunchStart.getTime()) return false;
  } else if (breakEndMs > end.getTime()) {
    return false;
  }

  if (
    !timeAllowsAnotherClassAfter(
      new Date(breakEndMs),
      config,
      end,
      lunchStart,
      lunchEnd,
      lunchAdded
    )
  ) {
    return false;
  }

  if (isBreakNearBlockedWindow(breakStart, breakEnd, config)) return false;

  return true;
}

export function getBlockedSlotWindows(config) {
  return Array.isArray(config?.blockedSlotWindows) ? config.blockedSlotWindows : [];
}

export function slotRangeOverlaps(startA, endA, startB, endB) {
  return startA < endB && endA > startB;
}

/** True if a class period starting at slotStart (HH:mm) with given duration overlaps any blocked window on that day */
export function isSlotBlocked(day, slotStart, slotEnd, config) {
  const windows = getBlockedSlotWindows(config);
  if (!windows.length) return false;
  const startMs = parseTime(slotStart);
  const endMs = parseTime(slotEnd);

  for (const w of windows) {
    if (!w.days?.includes(day)) continue;
    const wStart = parseTime(w.startTime);
    const wEnd = parseTime(w.endTime);
    if (slotRangeOverlaps(startMs, endMs, wStart, wEnd)) return true;
  }
  return false;
}

export function getBlockedLabel(day, slotStart, slotEnd, config, subjects = []) {
  const windows = getBlockedSlotWindows(config);
  const startMs = parseTime(slotStart);
  const endMs = parseTime(slotEnd);

  const minorNames = getMinorSubjectNames(subjects);
  const electiveNames = getGeneralElectiveSubjectNames(subjects);
  const minorDays = [
    ...new Set(
      windows
        .filter((w) => w.type === "minor")
        .flatMap((w) => w.days || [])
    ),
  ];
  const electiveDays = [
    ...new Set(
      windows
        .filter((w) => w.type === "elective")
        .flatMap((w) => w.days || [])
    ),
  ];

  for (const w of windows) {
    if (!w.days?.includes(day)) continue;
    const wStart = parseTime(w.startTime);
    const wEnd = parseTime(w.endTime);
    if (slotRangeOverlaps(startMs, endMs, wStart, wEnd)) {
      if (w.type === "minor" && minorNames.length) {
        const idx = Math.max(0, minorDays.indexOf(day));
        return minorNames[(idx >= 0 ? idx : 0) % minorNames.length];
      }
      if (w.type === "elective" && electiveNames.length) {
        const idx = Math.max(0, electiveDays.indexOf(day));
        return electiveNames[(idx >= 0 ? idx : 0) % electiveNames.length];
      }
      return w.label || (w.type === "minor" ? "Minor Slot" : w.type === "elective" ? "General Elective" : "Blocked");
    }
  }
  return null;
}

/** Inject blocked markers into display slots (for timetable grid) */
export function annotateSlotsWithBlocked(slots, config) {
  if (!getBlockedSlotWindows(config).length) return slots;

  const out = [];
  const seen = new Set();

  for (const slot of slots) {
    if (slot.isLunch || slot.isBreak) {
      out.push(slot);
      continue;
    }
    const label = getBlockedLabel(config.days?.[0] || "Monday", slot.time, slot.endTime, config);
    // annotate per-day in view layer instead
    out.push({ ...slot, _blockedCheck: true });
  }
  return out;
}

export function isDisplaySlotBlocked(day, slot, config, subjects = []) {
  if (!slot?.time || !slot?.endTime) return null;
  return getBlockedLabel(day, slot.time, slot.endTime, config, subjects);
}

export function createDefaultBlockedWindow(type = "minor", subjects = [], opts = {}) {
  const isMinor = type === "minor";
  const label = isMinor ? buildMinorBlockLabel(subjects, opts) : "General Elective";
  return {
    id: `blk_${Date.now()}`,
    type,
    label,
    days: ["Tuesday"],
    startTime: isMinor ? "13:50" : "15:40",
    endTime: isMinor ? "15:40" : "16:50",
  };
}
