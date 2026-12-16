// Matches GitHub's heading anchors, so links also work when viewing the .md on GitHub
export function toHeadingId(heading: string): string {
  return heading
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

// Takes all of an article's headings in document order. Like GitHub,
// repeated headings get "-1", "-2"... suffixes
export function toUniqueHeadingIds(headings: string[]): string[] {
  const occurrences = new Map<string, number>();
  return headings.map((heading) => {
    const base = toHeadingId(heading);
    let id = base;
    while (occurrences.has(id)) {
      const count = (occurrences.get(base) ?? 0) + 1;
      occurrences.set(base, count);
      id = `${base}-${count}`;
    }
    occurrences.set(id, 0);
    return id;
  });
}
