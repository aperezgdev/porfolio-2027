const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

export const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (char) => HTML_ENTITIES[char]);
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const unbreakable = (html: string) => `<span class="term">${html}</span>`;

export const createTermKeeper = (terms: string[]) => {
  const multiWordTerms = [...new Set(terms.filter((term) => term.includes(" ")))].sort(
    (a, b) => b.length - a.length,
  );
  const pattern = multiWordTerms.length
    ? new RegExp(`(${multiWordTerms.map(escapeRegExp).join("|")})`, "giu")
    : undefined;

  const renderParts = (parts: string[]) =>
    parts
      .map((part, index) => (index % 2 === 1 ? unbreakable(escapeHtml(part)) : escapeHtml(part)))
      .join("");

  return (text: string, trailingHtml = "") => {
    const parts = pattern ? text.split(pattern) : [text];
    if (!trailingHtml) return renderParts(parts);

    const lastPart = parts.at(-1) ?? "";
    if (lastPart === "" && parts.length > 1) {
      const lastTerm = parts.at(-2) ?? "";
      return `${renderParts(parts.slice(0, -2))}${unbreakable(escapeHtml(lastTerm) + trailingHtml)}`;
    }

    const lastSpace = lastPart.lastIndexOf(" ");
    const head = lastPart.slice(0, lastSpace + 1);
    const lastWord = lastPart.slice(lastSpace + 1);
    return `${renderParts([...parts.slice(0, -1), head])}${unbreakable(escapeHtml(lastWord) + trailingHtml)}`;
  };
};
