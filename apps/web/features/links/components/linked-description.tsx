'use client';

import Link from 'next/link';

import { useLinks } from '../hooks/use-links';
import type { LinkedItem } from '../api/links-api';
import { itemHref, LinkedText } from './linked-text';

type LinkedDescriptionProps = {
  type: LinkedItem['type'];
  id: string;
  text: string;
  showBacklinks?: boolean;
};

export function LinkedDescription({ type, id, text, showBacklinks }: LinkedDescriptionProps) {
  // запрос нужен, только если в тексте есть ссылки или мы показываем обратные;
  // у временной (ещё не сохранённой) задачи id начинается с temp-
  const enabled = !id.startsWith('temp-') && (showBacklinks || text.includes('[['));
  const { data } = useLinks(type, id, enabled);

  return (
    <>
      <LinkedText text={text} links={data?.outgoing ?? []} />

      {showBacklinks && data && data.incoming.length > 0 && (
        <p className="mt-2 text-sm">
          Ссылаются сюда:{' '}
          {data.incoming.map((item) => (
            <Link key={item.id} href={itemHref(item)} className="mr-2 underline">
              {item.title}
            </Link>
          ))}
        </p>
      )}
    </>
  );
}
