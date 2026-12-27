import { describe, expect, it } from 'vitest';
import { parseLinks } from '@repo/schemas';

describe('parseLinks', () => {
  it('находит ссылки и убирает пробелы', () => {
    expect(parseLinks('см. [[API]] и [[ Дизайн ]]')).toEqual(['API', 'Дизайн']);
  });

  it('не повторяет одну ссылку', () => {
    expect(parseLinks('[[API]], снова [[api]]')).toEqual(['API']);
  });

  it('пропускает пустые и незаконченные', () => {
    expect(parseLinks('[[]] [[  ]] [a] [[b')).toEqual([]);
  });
});