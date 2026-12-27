// [[Название]]: внутри нет квадратных скобок и переносов строки
export const LINK_PATTERN = /\[\[([^\[\]\n]+)\]\]/g;

export function parseLinks(text: string): string[] {
  // ключ в нижнем регистре убирает повторы: [[API]] и [[api]] это одно
  const titles = new Map<string, string>();

  for (const match of text.matchAll(LINK_PATTERN)) {
    const title = match[1]!.trim();
    const key = title.toLowerCase();

    if (title && !titles.has(key)) {
      titles.set(key, title);
    }
  }

  return [...titles.values()];
}