export type MentorNote = {
  id: string;
  memberEmail: string;
  place: string;
  label: string;
  body: string;
  createdAt: string;
};

const EMAIL = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

export function memberEmail(value: string | null | undefined) {
  const email = value?.trim().toLowerCase() ?? "";
  if (!email || email.length > 120 || !EMAIL.test(email)) return null;
  return email;
}

export function memberHref(href: string, subject: string | null) {
  if (!subject) return href;
  return `${href}?membre=${encodeURIComponent(subject)}`;
}
