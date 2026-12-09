/** Helpers for the admin Articles screen. */

import type { Article } from "@/lib/articles";

/**
 * Word count for an article, computed from its real content (intro, sections, tables,
 * FAQs and closing) with the markdown-ish link syntax stripped so link targets are not
 * counted as words. Used to show the substance behind each published piece.
 */
export function articleWordCount(article: Article): number {
  const chunks: string[] = [...article.intro, article.closingHeading, ...article.closing];

  for (const section of article.sections) {
    chunks.push(section.heading, ...section.paragraphs);
    if (section.list) chunks.push(...section.list);
    if (section.table) {
      chunks.push(...section.table.head);
      for (const row of section.table.rows) chunks.push(...row);
    }
  }
  for (const faq of article.faqs) chunks.push(faq.q, faq.a);

  const cleaned = chunks
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // [anchor](/path) -> anchor
    .replace(/\*\*/g, "");

  const words = cleaned.split(/\s+/).filter((w) => /[a-zA-Z0-9]/.test(w));
  return words.length;
}
