// Helper function to convert entries to markdown
export function entriesToMarkdown(entries, type) {
  if (!entries?.length) return "";

  return (
    `## ${type}\n\n` +
    entries
      .map((entry) => {
        const dateRange = entry.current
          ? `${entry.startDate} – Present`
          : `${entry.startDate} – ${entry.endDate}`;
        // Title line, then the date on its own line (the PDF export puts it on
        // the right of the title), then the description / bullet points
        return `### ${entry.title} | ${entry.organization}\n${dateRange}\n\n${entry.description}`;
      })
      .join("\n\n")
  );
}
