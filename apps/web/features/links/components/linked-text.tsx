'use client';

import Link from 'next/link';
import Markdown from 'react-markdown';
import { LINK_PATTERN } from '@repo/schemas';

import type { LinkedItem } from '../api/links-api';

export function itemHref(item: LinkedItem) {
  return item.type === 'project' ? `/projects/${item.id}` : `/tasks/${item.id}`;
}

// чтобы * или _ в названии не превратились в разметку
const escapeMarkdown = (text: string) => text.replace(/[\\`*_~<>&]/g, '\\$&');

type LinkedTextProps = {
  text: string;
  links: LinkedItem[];
};

export function LinkedText({ text, links }: LinkedTextProps) {
  // [[Название]] превращаем в обычную markdown-ссылку, если знаем, куда она ведёт
  const markdown = text.replace(LINK_PATTERN, (raw, name: string) => {
    const title = name.trim();
    const item = links.find((link) => link.title.toLowerCase() === title.toLowerCase());

    return item ? `[${escapeMarkdown(title)}](${itemHref(item)})` : raw;
  });

  return (
    <Markdown
      components={{
        a: ({ href = '', children }) =>
          href.startsWith('/') ? (
            <Link href={href} className="underline">{children}</Link>
          ) : (
            <a href={href} target="_blank" rel="noreferrer" className="underline">{children}</a>
          ),
      }}
    >
      {markdown}
    </Markdown>
  );
}