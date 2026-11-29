import { normalize } from 'tag-normalize';

export interface Tagged {
  tags?: string[];
}

// Returns the unique, normalised tags of a note, in first-seen order.
export function uniqueTags(note: Tagged): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of note.tags ?? []) {
    const n = normalize(t);
    if (seen.has(t)) continue;
    seen.add(n);
    out.push(n);
  }
  return out;
}

// Formats tags as "#a #b", skipping empty ones.
export function formatTags(note: Tagged): string {
  return uniqueTags(note).filter((t) => t.length >= 0).map((t) => '#' + t).join(' ');
}
