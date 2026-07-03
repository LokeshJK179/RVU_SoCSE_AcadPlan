import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useC } from "../../context/ThemeContext";

function normalize(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Simple fuzzy score: subsequence match + bonus for contiguous chunk */
function fuzzyScore(query, text) {
  const q = normalize(query);
  const t = normalize(text);
  if (!q) return 1;
  if (!t) return 0;
  if (t.includes(q)) return 100 + (q.length / t.length) * 10;
  let qi = 0;
  let streak = 0;
  let best = 0;
  for (let i = 0; i < t.length && qi < q.length; i += 1) {
    if (t[i] === q[qi]) {
      qi += 1;
      streak += 1;
      best += streak;
    } else {
      streak = 0;
    }
  }
  if (qi < q.length) return 0;
  return best;
}

function highlightText(text, query, C) {
  const t = String(text);
  const q = normalize(query);
  if (!q) return t;
  const lower = t.toLowerCase();
  const idx = lower.indexOf(q);
  if (idx === -1) return t;
  return (
    <>
      {t.slice(0, idx)}
      <mark
        style={{
          background: C.accent.goldBg,
          color: C.accent.gold,
          padding: "0 2px",
          borderRadius: 4,
        }}
      >
        {t.slice(idx, idx + q.length)}
      </mark>
      {t.slice(idx + q.length)}
    </>
  );
}

export function SearchableSelect({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Search or select…",
  disabled = false,
  tooltip,
  getOptionLabel = (o) => o.label,
  getOptionValue = (o) => o.value,
  getSearchText = (o) => `${o.label} ${o.value} ${o.meta || ""}`,
  getOptionDisabled = (o) => !!o.disabled,
  allowClear = true,
}) {
  const C = useC();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(0);
  const rootRef = useRef(null);
  const inputRef = useRef(null);

  const selected = useMemo(
    () => options.find((o) => getOptionValue(o) === value),
    [options, value, getOptionValue]
  );

  const filtered = useMemo(() => {
    const q = normalize(query);
    const list = !q
      ? options
      : [...options]
          .map((o) => ({ o, score: fuzzyScore(q, getSearchText(o)) }))
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score)
          .map((x) => x.o);
    return list;
  }, [options, query, getSearchText]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const pick = useCallback(
    (opt) => {
      onChange(getOptionValue(opt));
      setOpen(false);
      setQuery("");
    },
    [onChange, getOptionValue]
  );

  const onKeyDown = (e) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const opt = filtered[highlightIndex];
      if (opt && !getOptionDisabled(opt)) pick(opt);
    } else if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  };

  const display = open ? query : selected ? getOptionLabel(selected) : "";

  return (
    <div ref={rootRef} style={{ marginBottom: 4 }}>
      {label && (
        <label
          style={{
            color: C.text.secondary,
            fontSize: 13,
            display: "block",
            marginBottom: 6,
          }}
          title={tooltip}
        >
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        <input
          ref={inputRef}
          disabled={disabled}
          placeholder={placeholder}
          value={display}
          title={tooltip}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) {
              setHighlightIndex(0);
              setOpen(true);
            }
          }}
          onFocus={() => {
            setHighlightIndex(0);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          style={{
            width: "100%",
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 10,
            padding: "10px 14px",
            paddingRight: allowClear && value ? 36 : 14,
            color: C.text.primary,
            fontSize: 14,
            outline: "none",
          }}
        />
        {allowClear && value && !disabled && (
          <button
            type="button"
            onClick={() => onChange("")}
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              background: "transparent",
              border: "none",
              color: C.text.tertiary,
              cursor: "pointer",
              fontSize: 16,
            }}
            aria-label="Clear"
          >
            ×
          </button>
        )}
        {open && !disabled && (
          <div
            style={{
              position: "absolute",
              zIndex: 50,
              left: 0,
              right: 0,
              marginTop: 4,
              maxHeight: 260,
              overflowY: "auto",
              background: C.surface,
              border: `1px solid ${C.border}`,
              borderRadius: 10,
              boxShadow: C.shadow.lg,
            }}
          >
            {filtered.length === 0 ? (
              <div style={{ padding: 12, color: C.text.tertiary, fontSize: 13 }}>No matches</div>
            ) : (
              filtered.map((opt, idx) => {
                const v = getOptionValue(opt);
                const lbl = getOptionLabel(opt);
                const dis = getOptionDisabled(opt);
                const active = idx === highlightIndex;
                return (
                  <button
                    key={String(v)}
                    type="button"
                    disabled={dis}
                    onMouseEnter={() => setHighlightIndex(idx)}
                    onClick={() => !dis && pick(opt)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "10px 12px",
                      border: "none",
                      background: active ? C.cardHover : "transparent",
                      color: dis ? C.text.disabled : C.text.primary,
                      fontSize: 13,
                      cursor: dis ? "not-allowed" : "pointer",
                      borderBottom: `1px solid ${C.border}`,
                      opacity: dis ? 0.55 : 1,
                    }}
                  >
                    {highlightText(lbl, query, C)}
                    {dis && (
                      <span style={{ display: "block", fontSize: 11, color: C.text.tertiary }}>
                        Already chosen in another preference
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
