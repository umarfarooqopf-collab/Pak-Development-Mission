// Shared by the public forms (in the browser) and the API routes (on the server).

export const VOLUNTEER_INTERESTS = [
  "Health",
  "Education",
  "Livelihood & community development",
  "Women & youth empowerment",
  "Emergency relief",
  "Events & awareness",
  "Media & communications",
  "Other",
] as const;

export const AVAILABILITY = ["Weekdays", "Weekends", "Evenings", "Flexible", "One-off events"] as const;

export const RESPONSE_STATUSES = ["new", "reviewed", "replied"] as const;
export type ResponseStatus = (typeof RESPONSE_STATUSES)[number];
export const STATUS_LABELS: Record<ResponseStatus, string> = { new: "New", reviewed: "Reviewed", replied: "Replied" };
export const statusBadge: Record<ResponseStatus, string> = {
  new: "bg-pdm-green/15 text-green-800",
  reviewed: "bg-amber-100 text-amber-800",
  replied: "bg-blue-100 text-blue-800",
};

const EMAIL = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;
const LINK = /(https?:\/\/|www\.)/gi;

type Errors = Record<string, string>;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function common(raw: Record<string, unknown>, errors: Errors) {
  const name = str(raw.name);
  const email = str(raw.email).toLowerCase();
  const phone = str(raw.phone);
  const message = str(raw.message);
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 120) errors.name = "The name is too long.";
  else if (/https?:|www\./i.test(name)) errors.name = "Please enter a real name.";
  if (!EMAIL.test(email) || email.length > 190) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (message.length > 3000) errors.message = "Please keep the message under 3000 characters.";
  else if ((message.match(LINK) ?? []).length > 2) errors.message = "Please include no more than two links.";
  return { name, email, phone, message };
}

export function validateVolunteer(raw: Record<string, unknown>) {
  const errors: Errors = {};
  const base = common(raw, errors);
  const city = str(raw.city);
  const interest = str(raw.interest);
  const availability = str(raw.availability);
  if (!base.phone && !errors.phone) errors.phone = "Please enter your phone number.";
  if (city.length > 100) errors.city = "The city name is too long.";
  if (!(VOLUNTEER_INTERESTS as readonly string[]).includes(interest)) errors.interest = "Please choose an area of interest.";
  if (availability && !(AVAILABILITY as readonly string[]).includes(availability)) errors.availability = "Please choose your availability.";
  return { errors, data: { ...base, city, interest, availability } };
}

export function validateContact(raw: Record<string, unknown>) {
  const errors: Errors = {};
  const base = common(raw, errors);
  const subject = str(raw.subject);
  if (subject.length > 160) errors.subject = "The subject is too long.";
  if (base.message.length < 10 && !errors.message) errors.message = "Please write a message of at least 10 characters.";
  return { errors, data: { ...base, subject } };
}

/**
 * Spam signals: the hidden "website" field was filled in, or the form was sent
 * less than 3 seconds after it loaded (or with a missing/stale timestamp).
 */
export function looksLikeSpam(raw: Record<string, unknown>): boolean {
  if (str(raw.website)) return true;
  const started = Number(raw.startedAt);
  if (!Number.isFinite(started)) return true;
  const elapsed = Date.now() - started;
  return elapsed < 3000 || elapsed > 24 * 60 * 60 * 1000;
}
