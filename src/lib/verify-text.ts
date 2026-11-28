/** Parsing for the free-text fields on the public credential page. */

const BULLET = /^\s*(?:[-–—*•·‣▪]\s*|\d+[.)]\s+)/;

/** Commas that are not inside parentheses. */
const LIST_COMMA = /,(?![^(]*\))/;

function clean(items: string[]): string[] {
  const seen = new Set<string>();
  return items
    .map((item) => item.replace(BULLET, "").trim())
    .filter((item) => {
      if (!item || seen.has(item.toLowerCase())) return false;
      seen.add(item.toLowerCase());
      return true;
    });
}

/** Skills are short labels, so every separator (including commas) splits them. */
export function parseSkills(value: unknown): string[] {
  if (typeof value !== "string") return [];
  return clean(
    value
      .split(/\r?\n|;|•|·|\s[-–—]\s/)
      .flatMap((part) => part.split(LIST_COMMA))
  );
}

/**
 * Projects and responsibilities. Line breaks, semicolons, bullets and dash
 * prefixes always separate items. Commas separate items only in a plain one-line
 * list, so that sentences such as "Implemented ingestion, extraction and checks."
 * stay whole.
 */
export function parseBullets(value: unknown): string[] {
  if (typeof value !== "string") return [];
  const parts = value
    .split(/\r?\n|;|•|·|(?:^|\s)[-–—]\s+(?=[A-Z])/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 1 && !/[.!?]$/.test(parts[0])) {
    return clean(parts[0].split(LIST_COMMA));
  }
  return clean(rejoinSentences(parts));
}

const SENTENCE_END = /[.!?]$/;

/**
 * Some records have a line break in the middle of a sentence ("Implemented
 * ingestion" / "extraction and checks."). When a field is written in sentences,
 * join an unfinished, unbulleted line to the one that follows it.
 */
function rejoinSentences(parts: string[]): string[] {
  const finished = parts.filter((part) => SENTENCE_END.test(part)).length;
  if (finished * 2 < parts.length) return parts;
  const joined: string[] = [];
  let open = "";
  for (const part of parts) {
    const text = part.replace(BULLET, "").trim();
    open = open ? `${open}, ${text}` : text;
    if (SENTENCE_END.test(open)) {
      joined.push(open);
      open = "";
    }
  }
  if (open) joined.push(open);
  return joined;
}
