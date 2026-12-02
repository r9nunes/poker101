const INTERNAL_CONTENT_LINKS = Object.freeze({
  "glossary.md": Object.freeze({ type: "reference", path: "content/v1/glossary.md" }),
  "m05-best-five.md": Object.freeze({ type: "module", id: "m05" }),
  "quick-reference.md": Object.freeze({ type: "reference", path: "content/v2/quick-reference.md" }),
});

/** Map known Markdown links to destinations rendered inside the application. */
export function resolveInternalContentLink(href) {
  if (typeof href !== "string" || /^https?:\/\//i.test(href)) return null;
  const path = href.split(/[?#]/, 1)[0];
  const filename = path.slice(path.lastIndexOf("/") + 1);
  return INTERNAL_CONTENT_LINKS[filename] ?? null;
}
