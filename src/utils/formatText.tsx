import React from "react";

// Compiled once at module load to avoid creating a new RegExp instance per paragraph.
const INLINE_LINK_REGEX = /(?:\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\))|(https?:\/\/[^\s)]+)/g;
const INTERNAL_ORIGIN_PREFIX = "https://lensandlattitude.in";
const URL_DISPLAY_TRIM_REGEX = /^https?:\/\/(www\.)?/;

/**
 * Parses a string containing Markdown links `[label](url)` and bare URLs (`https://...`)
 * and converts them into safe, high-contrast accessible anchor elements.
 */
export function formatInlineText(text?: string | null): React.ReactNode {
  if (!text) return null;

  const elements: React.ReactNode[] = [];
  let cursor = 0;

  // `matchAll` avoids mutating global regex state across concurrent/recursive calls.
  for (const match of text.matchAll(INLINE_LINK_REGEX)) {
    const matchIndex = match.index ?? 0;
    const rawMatch = match[0];

    // Append plain text preceding this link match.
    if (matchIndex > cursor) {
      elements.push(text.slice(cursor, matchIndex));
    }

    const markdownLabel = match[1];
    const markdownHref = match[2];
    const bareUrl = match[3];

    if (markdownLabel && markdownHref) {
      const isExternal =
        /^https?:\/\//i.test(markdownHref) && !markdownHref.startsWith(INTERNAL_ORIGIN_PREFIX);

      elements.push(
        <a
          key={`link-${matchIndex}`}
          href={markdownHref}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-accent hover:opacity-80 underline underline-offset-4 decoration-accent/60 hover:decoration-accent transition-colors font-semibold"
        >
          {markdownLabel}
        </a>
      );
    } else if (bareUrl) {
      const displayLabel = bareUrl.replace(URL_DISPLAY_TRIM_REGEX, "").replace(/\/$/, "");
      elements.push(
        <a
          key={`link-${matchIndex}`}
          href={bareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:opacity-80 underline underline-offset-4 decoration-accent/60 hover:decoration-accent transition-colors font-semibold break-all"
        >
          {displayLabel}
        </a>
      );
    }

    cursor = matchIndex + rawMatch.length;
  }

  // Fast path: return original string directly when no links were found.
  if (cursor === 0) {
    return text;
  }

  if (cursor < text.length) {
    elements.push(text.slice(cursor));
  }

  return elements.length === 1 && typeof elements[0] === "string" ? elements[0] : elements;
}
