export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

export function parseContent(content) {
  const intro = [];
  const sections = [];
  content.split("\n\n").forEach((block) => {
    if (block.startsWith("## ")) sections.push({ title: block.slice(3), paragraphs: [] });
    else if (sections.length) sections.at(-1).paragraphs.push(block);
    else intro.push(block);
  });
  return { intro, sections };
}
