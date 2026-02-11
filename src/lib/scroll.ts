export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth" });
}

const CONTACT_PATH_KEY = "contactFormPath";

export type ContactPath = "strategy" | "review";

export const CONTACT_PATH_EVENT = "vyral:contactFormPath";

export function scrollToContactWithPath(path: ContactPath) {
  sessionStorage.setItem(CONTACT_PATH_KEY, path);
  window.dispatchEvent(new CustomEvent(CONTACT_PATH_EVENT, { detail: path }));
  scrollToSection("contact");
}

export function getContactPath(): ContactPath | null {
  const val = sessionStorage.getItem(CONTACT_PATH_KEY);
  if (val === "strategy" || val === "review") return val;
  return null;
}

export function clearContactPath() {
  sessionStorage.removeItem(CONTACT_PATH_KEY);
}
