export interface SavedReading {
  id: string;
  type: string;
  title: string;
  summary: string;
  timestamp: number;
}

const READINGS_KEY = "soulwave-readings";
const CONSENT_KEY = "soulwave-cookie-consent";
const HOROSCOPE_SIGN_KEY = "soulwave-horoscope-sign";
const MAX_READINGS = 20;

function isBrowser() {
  return typeof window !== "undefined";
}

export function getCookieConsent(): "accepted" | "declined" | null {
  if (!isBrowser()) return null;
  const value = localStorage.getItem(CONSENT_KEY);
  if (value === "accepted" || value === "declined") return value;
  return null;
}

export function setCookieConsent(value: "accepted" | "declined") {
  if (!isBrowser()) return;
  localStorage.setItem(CONSENT_KEY, value);
}

export function saveReading(reading: Omit<SavedReading, "id" | "timestamp">) {
  if (!isBrowser()) return;
  const existing = getReadings();
  const entry: SavedReading = {
    ...reading,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
  const updated = [entry, ...existing].slice(0, MAX_READINGS);
  localStorage.setItem(READINGS_KEY, JSON.stringify(updated));
}

export function getReadings(): SavedReading[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(READINGS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SavedReading[];
  } catch {
    return [];
  }
}

export function clearReadings() {
  if (!isBrowser()) return;
  localStorage.removeItem(READINGS_KEY);
}

export function saveHoroscopeSign(signId: string) {
  if (!isBrowser()) return;
  localStorage.setItem(HOROSCOPE_SIGN_KEY, signId);
}

export function getHoroscopeSign(): string | null {
  if (!isBrowser()) return null;
  return localStorage.getItem(HOROSCOPE_SIGN_KEY);
}
