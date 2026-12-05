// Prompt and clean-up for the resume builder's "Improve with AI" button.

export const improvePrompt = (current, type, industry) => `
You are an expert resume writer. Rewrite the following ${type} description for a
${industry || "professional"} resume as 2 to 4 concise bullet points.

Original text:
"""
${current}
"""

Rules:
- Start every bullet with "- " and a strong action verb (Built, Led, Designed, Improved...).
- One line per bullet, at most 25 words each. No sub-bullets.
- Keep the technologies, tools and facts from the original and use relevant industry keywords.
- NEVER invent numbers, percentages, user counts, team sizes, uptime or results that are
  not in the original text. Only use numbers that appear in the original. If there are
  none, describe the work and its purpose without metrics.
- No headings, no bold, no intro or closing sentence. Output only the bullet points.
`;

// Makes sure the AI output is a clean markdown bullet list, whatever bullet
// characters or numbering the model used.
export const normalizeBullets = (text) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.replace(/^([-*•‣▪–]|\d+[.)])\s*/, "").replace(/\*\*/g, ""))
    .filter(Boolean)
    .slice(0, 4)
    .map((line) => `- ${line}`)
    .join("\n");
