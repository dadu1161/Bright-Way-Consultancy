// Statuses the current backend can actually return. Shown as stored, never invented.
// (The target lifecycle in docs/SPEC.md arrives with the case model in the backend phase.)
export const STATUS_TONE = {
  Pending: "neutral",
  "Under Review": "info",
  "Interview Scheduled": "info",
  Approved: "good",
  Rejected: "bad",
};

export function toneFor(status) {
  return STATUS_TONE[status] || "neutral";
}

export function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}
