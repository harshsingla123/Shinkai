// Turns the resume's rendered markdown HTML into a print-ready, one-page,
// ATS-friendly document ("Modern accent" design). Pure string functions so it
// can also run in Node.

const ACCENT = "#0f766e"; // teal, matches the app's brand colour

const ENTRY_DATE =
  /^(?:[A-Z][a-z]{2,8}\.? \d{4}|\d{4})\s*[-–—]\s*(?:[A-Z][a-z]{2,8}\.? \d{4}|\d{4}|Present)?$/;

const escapeHtml = (text = "") =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const stripTags = (html) => html.replace(/<[^>]+>/g, "").trim();

// "Title | Organization" (current format) or "Title @ Organization" (older
// resumes) -> [title, organization]
const splitTitle = (titleHtml) => {
  const match = titleHtml.match(/^([\s\S]*?)\s+(?:\||@)\s+([\s\S]*)$/);
  return match ? [match[1], match[2]] : [titleHtml, ""];
};

/** Cleans the HTML produced by the markdown preview. */
export function cleanResumeHtml(bodyHtml) {
  return (
    bodyHtml
      // heading anchor links/icons added by the markdown previewer
      .replace(/<a[^>]*class="anchor"[^>]*>[\s\S]*?<\/a>/g, "")
      // resumes saved by older versions: "## <div align="center">Name</div>"
      .replace(
        /<h2[^>]*>\s*<div align="center">([\s\S]*?)<\/div>\s*<\/h2>/g,
        "<h1>$1</h1>"
      )
      .replace(/<div align="center">\s*([\s\S]*?)\s*<\/div>/g, "$1")
      // emoji icons from older contact lines
      .replace(/(📧|📱|💼|🐦)\s?/gu, "")
      // name + contact line -> header block
      .replace(
        /<h1[^>]*>([\s\S]*?)<\/h1>\s*(<p>[\s\S]*?<\/p>)?/,
        (match, name, contact = "") =>
          `<header class="resume-header"><h1>${name}</h1>${contact.replace(
            "<p>",
            '<p class="contact">'
          )}</header>`
      )
      // job/project title + date line -> title and date on one row,
      // organization underneath
      .replace(
        /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g,
        (match, titleHtml, dateHtml) => {
          if (!ENTRY_DATE.test(stripTags(dateHtml))) return match;
          const [title, org] = splitTitle(titleHtml.trim());
          return `<div class="entry-head"><h3>${title}</h3><span class="date">${stripTags(
            dateHtml
          )}</span></div>${org ? `<div class="org">${org}</div>` : ""}`;
        }
      )
  );
}

/** Wraps the cleaned resume HTML in the print stylesheet. */
export function buildResumeDocument(bodyHtml, name = "Resume") {
  const title = escapeHtml(name ? `${name} - Resume` : "Resume");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${title}</title>
<style>
  /* Zero page margins stop the browser printing its own date/URL header and
     footer; the repeating table header/footer adds margins on every page. */
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; background: #fff; }
  body {
    font-family: "Segoe UI", Calibri, Carlito, Arial, Helvetica, sans-serif;
    font-size: 10.5pt;
    line-height: 1.38;
    color: #1f2933;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page { width: 100%; border-collapse: collapse; }
  .page td { padding: 0 16mm; }
  .page thead td, .page tfoot td { height: 13mm; padding: 0; }

  /* Header: name, contact line, accent rule */
  .resume-header {
    text-align: center;
    padding-bottom: 8pt;
    margin-bottom: 4pt;
    border-bottom: 2pt solid ${ACCENT};
  }
  h1 {
    margin: 0;
    font-size: 23pt;
    font-weight: 700;
    letter-spacing: 2.5pt;
    text-transform: uppercase;
    color: ${ACCENT};
  }
  .contact { margin: 3pt 0 0; font-size: 9.5pt; color: #52606d; }
  .contact a { color: #52606d; }

  /* Section headings: accent text with a bar on the left */
  h2 {
    margin: 11pt 0 5pt;
    padding: 1pt 0 1pt 7pt;
    border-left: 3.5pt solid ${ACCENT};
    font-size: 10.5pt;
    font-weight: 700;
    letter-spacing: 1.5pt;
    text-transform: uppercase;
    color: ${ACCENT};
    break-after: avoid;
  }

  /* Entries: title + date, organization underneath */
  .entry-head {
    display: flex; justify-content: space-between; align-items: baseline; gap: 12pt;
    margin-top: 8pt; break-after: avoid; break-inside: avoid;
  }
  h2 + .entry-head { margin-top: 0; }
  h3 { margin: 0; font-size: 10.5pt; font-weight: 700; color: #111827; }
  .entry-head .date { font-size: 9.5pt; font-weight: 600; color: ${ACCENT}; white-space: nowrap; }
  .org { font-size: 10pt; font-style: italic; color: #52606d; margin: 0 0 2pt; break-after: avoid; }

  p { margin: 0 0 3pt; }
  strong { font-weight: 700; color: #111827; }
  ul, ol { margin: 2pt 0 4pt; padding-left: 15pt; }
  li { margin: 0 0 2pt; padding-left: 2pt; break-inside: avoid; }
  li::marker { color: ${ACCENT}; }
  a { color: inherit; text-decoration: none; }
  hr { display: none; }

  .tip {
    position: fixed; top: 12px; left: 50%; transform: translateX(-50%);
    background: ${ACCENT}; color: #fff; padding: 10px 18px; border-radius: 8px;
    font: 13px/1.4 "Segoe UI", Arial, sans-serif; box-shadow: 0 4px 12px rgba(0,0,0,.2);
  }
  @media print { .tip { display: none; } }
</style>
</head>
<body>
<div class="tip">In the print dialog, choose <b>Save as PDF</b> and set <b>Margins: Default</b>.</div>
<table class="page">
  <thead><tr><td></td></tr></thead>
  <tbody><tr><td>${bodyHtml}</td></tr></tbody>
  <tfoot><tr><td></td></tr></tfoot>
</table>
<script>
  // Shrink the body text a little (never below 9pt) when the resume is just
  // over one A4 page, so it prints on a single page.
  function fitToPage() {
    const page = document.querySelector(".page");
    const a4 = (297 / 25.4) * 96; // A4 height in CSS pixels
    let size = 10.5;
    while (page.offsetHeight > a4 && size > 9) {
      size -= 0.25;
      document.body.style.fontSize = size + "pt";
    }
  }
  window.onload = () => {
    fitToPage();
    setTimeout(() => window.print(), 300);
  };
</script>
</body>
</html>`;
}
