export type DescriptionSection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
};

/**
 * Parses a job description that uses "## Heading" markers into sections.
 * Returns null if the text has no such markers (legacy plain-text descriptions),
 * so callers can fall back to the old rendering.
 */
export function parseStructuredDescription(text: string): DescriptionSection[] | null {
  if (!text.includes("\n## ")) return null;

  const lines = text.split("\n");
  const sections: DescriptionSection[] = [];
  let current: DescriptionSection | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith("## ")) {
      current = { heading: line.slice(3).trim(), paragraphs: [], bullets: [] };
      sections.push(current);
      continue;
    }
    if (!current || !line) continue;
    if (line.startsWith("- ")) {
      current.bullets.push(line.slice(2).trim());
    } else {
      current.paragraphs.push(line);
    }
  }

  return sections.length > 0 ? sections : null;
}
