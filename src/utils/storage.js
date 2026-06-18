export const STORAGE_KEY = "wedding_rsvps_v2";


export function loadRsvps() {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
}

export function saveRsvps(list) {
  if (typeof window !== "undefined") { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }
}