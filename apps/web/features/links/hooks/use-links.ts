import { useQuery } from '@tanstack/react-query';

import { getLinks, type LinkedItem } from '../api/links-api';

export const linksKeys = {
  all: ['links'] as const,
  detail: (type: LinkedItem['type'], id: string) =>
    [...linksKeys.all, type, id] as const,
};

export function useLinks(type: LinkedItem['type'], id: string, enabled = true) {
  return useQuery({
    queryKey: linksKeys.detail(type, id),
    queryFn: ({ signal }) => getLinks(type, id, signal),
    enabled,
  });
}