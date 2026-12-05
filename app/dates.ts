// Everything on the site happens in New Westminster, so "today" is always read in its
// timezone, whatever timezone the visitor's device is set to.
export const MASJID_TIME_ZONE = "America/Vancouver";

/** Today's date at the musallah as YYYY-MM-DD. */
export function todayKey() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: MASJID_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export function addDays(dateKey: string, days: number) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

export function formatDateKey(dateKey: string, options: Intl.DateTimeFormatOptions) {
  return new Date(`${dateKey}T00:00:00Z`).toLocaleDateString("en-CA", { ...options, timeZone: "UTC" });
}
