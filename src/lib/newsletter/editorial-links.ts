export type EditorialSegment = { text: string; href?: string };

// Editorial notes support simple HTTPS links without interpreting arbitrary HTML.
export function splitEditorialLinks(paragraph: string): EditorialSegment[] {
  const segments: EditorialSegment[] = [];
  const pattern = /\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)/g;
  let lastIndex = 0;
  for (const match of Array.from(paragraph.matchAll(pattern))) {
    const index = match.index ?? lastIndex;
    if (index > lastIndex) segments.push({ text: paragraph.slice(lastIndex, index) });
    segments.push({ text: match[1], href: match[2] });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < paragraph.length) segments.push({ text: paragraph.slice(lastIndex) });
  return segments;
}
