export const SECTION_IDS = [
  "about",
  "members",
  "works",
  "awards",
  "certifications",
  "contact",
];

export const sectionPath = (id) => (id ? `/${id}` : "/");

export const sectionFromPath = (path) => {
  const clean = path.replace(/\/+$/, "");
  if (clean === "") return "";
  const id = clean.slice(1);
  return SECTION_IDS.includes(id) ? id : null;
};

export const scrollToSection = (id, behavior = "smooth") => {
  if (!id) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
};
