/**
 * Bridge for non-React modules (AppState, timetableGenerator) → toast / confirm UI.
 * NotificationProvider listens for these events.
 */

export const TOAST_EVENT = "acadplan-toast";
export const CONFIRM_OPEN_EVENT = "acadplan-confirm-open";
export const CONFIRM_REPLY_EVENT = "acadplan-confirm-reply";

let confirmSeq = 0;

export function uiToast(type, message, duration = 4800) {
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, {
      detail: { type, message: String(message), duration },
    })
  );
}

export function uiSuccess(message, duration) {
  uiToast("success", message, duration);
}

export function uiError(message, duration) {
  uiToast("error", message, duration);
}

export function uiWarning(message, duration) {
  uiToast("warning", message, duration);
}

export function uiInfo(message, duration) {
  uiToast("info", message, duration);
}

/**
 * @param {{ title?: string, message: string, confirmText?: string, cancelText?: string, variant?: 'danger' | 'default' }} opts
 * @returns {Promise<boolean>}
 */
export function uiConfirm(opts) {
  const id = ++confirmSeq;
  return new Promise((resolve) => {
    const onReply = (e) => {
      if (e.detail?.id !== id) return;
      window.removeEventListener(CONFIRM_REPLY_EVENT, onReply);
      resolve(!!e.detail?.confirmed);
    };
    window.addEventListener(CONFIRM_REPLY_EVENT, onReply);
    window.dispatchEvent(
      new CustomEvent(CONFIRM_OPEN_EVENT, {
        detail: {
          id,
          title: opts.title || "Confirm",
          message: String(opts.message),
          confirmText: opts.confirmText || "Confirm",
          cancelText: opts.cancelText || "Cancel",
          variant: opts.variant || "default",
        },
      })
    );
  });
}
