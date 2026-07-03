/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  TOAST_EVENT,
  CONFIRM_OPEN_EVENT,
  CONFIRM_REPLY_EVENT,
} from "../utils/uiNotify";
import { useC } from "./ThemeContext";
import { Button } from "../components/common/Button";

const NotificationContext = createContext(null);

function ToastStack({ toasts, onDismiss, C }) {
  const colors = {
    success: { bg: C.accent.greenBg, border: C.accent.green, text: C.accent.green },
    error: { bg: C.accent.redBg, border: C.accent.red, text: C.accent.red },
    warning: { bg: C.accent.goldBg, border: C.accent.gold, text: C.accent.gold },
    info: { bg: C.accent.blueBg, border: C.accent.blue, text: C.accent.blue },
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 100000,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        maxWidth: 400,
        width: "min(400px, calc(100vw - 32px))",
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => {
        const c = colors[t.type] || colors.info;
        return (
          <div
            key={t.id}
            role="status"
            style={{
              pointerEvents: "auto",
              background: c.bg,
              border: `1px solid ${c.border}`,
              color: C.text.primary,
              borderRadius: 12,
              padding: "12px 14px",
              boxShadow: C.shadow.lg,
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
            }}
          >
            <span style={{ color: c.text, fontWeight: 700, fontSize: 12, marginTop: 2 }}>
              {t.type.toUpperCase()}
            </span>
            <p style={{ margin: 0, flex: 1, fontSize: 13, lineHeight: 1.45 }}>{t.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss"
              style={{
                background: "transparent",
                border: "none",
                color: C.text.tertiary,
                cursor: "pointer",
                fontSize: 18,
                lineHeight: 1,
                padding: 0,
              }}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}

function ConfirmModal({ open, payload, onConfirm, onCancel, C }) {
  if (!open || !payload) return null;
  const danger = payload.variant === "danger";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100001,
        background: C.overlay,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          background: C.surface,
          borderRadius: 16,
          padding: 24,
          maxWidth: 440,
          width: "100%",
          border: `1px solid ${C.border}`,
          boxShadow: C.shadow.xl,
        }}
      >
        <h3 style={{ margin: "0 0 12px", color: C.text.primary, fontSize: 18 }}>{payload.title}</h3>
        <p style={{ margin: "0 0 20px", color: C.text.secondary, fontSize: 14, lineHeight: 1.5 }}>
          {payload.message}
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", flexWrap: "wrap" }}>
          <Button variant="secondary" onClick={onCancel}>
            {payload.cancelText}
          </Button>
          <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>
            {payload.confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function NotificationProvider({ children }) {
  const C = useC();
  const [toasts, setToasts] = useState([]);
  const [confirm, setConfirm] = useState(null);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type, message, duration) => {
      const id = `${Date.now()}_${Math.random()}`;
      setToasts((prev) => [...prev, { id, type, message }]);
      if (duration > 0) {
        setTimeout(() => dismissToast(id), duration);
      }
    },
    [dismissToast]
  );

  useEffect(() => {
    const onToast = (e) => {
      const { type, message, duration } = e.detail || {};
      if (!message) return;
      addToast(type || "info", message, duration ?? 4800);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => window.removeEventListener(TOAST_EVENT, onToast);
  }, [addToast]);

  useEffect(() => {
    const onOpen = (e) => {
      const d = e.detail;
      if (!d?.id) return;
      setConfirm(d);
    };
    window.addEventListener(CONFIRM_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONFIRM_OPEN_EVENT, onOpen);
  }, []);

  const reply = useCallback((id, confirmed) => {
    window.dispatchEvent(
      new CustomEvent(CONFIRM_REPLY_EVENT, { detail: { id, confirmed } })
    );
    setConfirm(null);
  }, []);

  const value = { toast: addToast };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <ToastStack toasts={toasts} onDismiss={dismissToast} C={C} />
      <ConfirmModal
        open={!!confirm}
        payload={confirm}
        C={C}
        onConfirm={() => confirm && reply(confirm.id, true)}
        onCancel={() => confirm && reply(confirm.id, false)}
      />
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return ctx;
}
