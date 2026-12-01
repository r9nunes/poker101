/** Render the project's small Markdown subset without trusting embedded HTML. */
export function renderMarkdown(markdown) {
  const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  let paragraph = [];
  let listType = null;
  let listItems = [];
  let tableRows = [];

  const flushParagraph = () => {
    if (paragraph.length) html.push(`<p>${inline(paragraph.join(" "))}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (listType) {
      html.push(`<${listType}>${listItems.map((item) => `<li>${inline(item)}</li>`).join("")}</${listType}>`);
      listType = null;
      listItems = [];
    }
  };
  const flushTable = () => {
    if (tableRows.length) {
      const rows = tableRows.filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell.trim())));
      if (rows.length) {
        const [head, ...body] = rows;
        html.push(`<table><thead><tr>${head.map((cell) => `<th scope="col">${inline(cell.trim())}</th>`).join("")}</tr></thead><tbody>${body.map((row) => `<tr>${head.map((_, i) => `<td>${inline((row[i] ?? "").trim())}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
      }
      tableRows = [];
    }
  };
  const flushBlocks = () => { flushParagraph(); flushList(); flushTable(); };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();
    if (!trimmed) { flushBlocks(); continue; }
    if (/^\|.*\|$/.test(trimmed)) {
      flushParagraph(); flushList();
      tableRows.push(trimmed.slice(1, -1).split("|"));
      continue;
    }
    flushTable();
    const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (heading) {
      flushParagraph(); flushList();
      const level = heading[1].length;
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }
    if (/^(---+|\*\*\*+)$/.test(trimmed)) { flushBlocks(); html.push("<hr>"); continue; }
    const question = /^\*\*Pergunta:\*\*\s*(.+)$/.exec(trimmed);
    if (question) {
      flushBlocks();
      let answerIndex = index + 1;
      while (answerIndex < lines.length && !lines[answerIndex].trim()) answerIndex += 1;
      const answer = /^\*\*Resposta:\*\*\s*(.+)$/.exec(lines[answerIndex]?.trim() ?? "");
      if (answer) {
        html.push(`<details class="check-question"><summary><strong>Pergunta:</strong> ${inline(question[1])}</summary><p><strong>Resposta:</strong> ${inline(answer[1])}</p></details>`);
        index = answerIndex;
        continue;
      }
    }
    const quote = /^>\s?(.*)$/.exec(trimmed);
    if (quote) { flushParagraph(); flushList(); html.push(`<blockquote><p>${inline(quote[1])}</p></blockquote>`); continue; }
    const unordered = /^[-*+]\s+(.+)$/.exec(trimmed);
    const ordered = /^\d+[.)]\s+(.+)$/.exec(trimmed);
    if (unordered || ordered) {
      flushParagraph();
      const nextType = unordered ? "ul" : "ol";
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      listItems.push((unordered ?? ordered)[1]);
      continue;
    }
    flushList();
    paragraph.push(trimmed);
  }
  flushBlocks();
  return html.join("\n");
}

function inline(value) {
  let text = escapeHtml(value);
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
    const url = href.replaceAll("&amp;", "&");
    const safe = /^https?:\/\//i.test(url) || (/^[a-zA-Z0-9_./#-]+$/.test(url) && !url.startsWith("//"));
    if (!safe) return label;
    const escapedUrl = escapeHtml(url);
    const external = /^https?:\/\//i.test(url);
    return `<a href="${escapedUrl}"${external ? ' target="_blank" rel="noreferrer noopener"' : ""}>${label}</a>`;
  });
  return text;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
