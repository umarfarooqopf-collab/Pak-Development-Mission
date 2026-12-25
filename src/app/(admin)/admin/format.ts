/** Formats a UTC database timestamp in Pakistan time, e.g. "25 Dec 2026, 14:05". */
export function formatWhen(utc: string) {
  const d = new Date(`${utc.replace(" ", "T")}Z`);
  if (Number.isNaN(d.getTime())) return utc;
  return d.toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
