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

// Splits inline multi-item lists separated by bullet (•), middot (·), or pipe (|) with surrounding whitespace.
const INLINE_POINTER_SPLIT_REGEX = /\s+(?:•|·|\|)\s+/;

export interface FormattedPointersOptions {
  /** Classes applied to the <ul> list wrapper when multiple items are present */
  listClassName?: string;
  /** Classes applied to each <li> row */
  itemClassName?: string;
  /** Classes applied to the leading bullet dot */
  bulletClassName?: string;
  /** Classes applied to the single-item fallback wrapper (if provided) */
  singleClassName?: string;
}

/**
 * Splits a string on inline pointer delimiters (` • `, ` · `, ` | `) when it holds
 * multiple items. Returns null when the string is a single item or empty.
 */
export function splitInlinePointers(text?: string | null): string[] | null {
  if (!text) return null;
  const parts = text
    .split(INLINE_POINTER_SPLIT_REGEX)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length > 1 ? parts : null;
}

/**
 * Renders inline delimiter-separated items (` • `, ` · `, ` | `) as a clean,
 * responsive hanging-indent bullet list (`• Item 1`, `• Item 2`, ...).
 * Single items render directly via `formatInlineText` without a redundant bullet.
 */
export function renderFormattedPointers(
  text?: string | null,
  options: FormattedPointersOptions = {}
): React.ReactNode {
  if (!text) return null;
  const items = splitInlinePointers(text);

  if (!items) {
    const content = formatInlineText(text);
    return options.singleClassName ? (
      <span className={options.singleClassName}>{content}</span>
    ) : (
      content
    );
  }

  const listClassName = options.listClassName ?? "space-y-1.5";
  const itemClassName = options.itemClassName ?? "flex items-start gap-2 min-w-0";
  const bulletClassName =
    options.bulletClassName ?? "text-accent shrink-0 select-none leading-relaxed";

  return (
    <ul className={listClassName}>
      {items.map((item, idx) => (
        <li key={idx} className={itemClassName}>
          <span aria-hidden="true" className={bulletClassName}>
            •
          </span>
          <span className="min-w-0 flex-1 break-words">{formatInlineText(item)}</span>
        </li>
      ))}
    </ul>
  );
}

