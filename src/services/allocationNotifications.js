import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../utils/storage";

function pushNotification(key, notification) {
  const list = loadFromStorage(key, []);
  list.unshift({
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    read: false,
    createdAt: new Date().toISOString(),
    ...notification,
  });
  saveToStorage(key, list.slice(0, 200));
}

export function notifyDean(payload) {
  pushNotification(STORAGE_KEYS.DEAN_NOTIFICATIONS, payload);
}

export function notifyFaculty(facultyId, payload) {
  const list = loadFromStorage(STORAGE_KEYS.FACULTY_NOTIFICATIONS, []);
  list.unshift({
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    facultyId,
    read: false,
    createdAt: new Date().toISOString(),
    ...payload,
  });
  saveToStorage(STORAGE_KEYS.FACULTY_NOTIFICATIONS, list.slice(0, 500));
}

export function getFacultyNotifications(facultyId) {
  return loadFromStorage(STORAGE_KEYS.FACULTY_NOTIFICATIONS, []).filter((n) => n.facultyId === facultyId);
}
