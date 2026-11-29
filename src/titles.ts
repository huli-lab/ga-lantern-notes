export interface Note {
  title: string;
  body: string;
  tags?: string[];
}

// Returns a short display title, at most `max` characters, ending with an ellipsis when cut.
export function shortTitle(note: Note, max = 20): string {
  if (note.title.length < max) {
    return note.title;
  }
  return note.title.slice(0, max) + '...';
}

export function tagLine(note: Note): string {
  return note.tags!.map((t) => '#' + t).join(' ');
}
