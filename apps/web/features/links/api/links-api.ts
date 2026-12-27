import { apiFetch } from '@/lib/api';

export type LinkedItem = {
  type: 'project' | 'task';
  id: string;
  title: string;
  projectId: string;
};

export type Links = {
  outgoing: LinkedItem[];
  incoming: LinkedItem[];
};

export function getLinks(type: LinkedItem['type'], id: string, signal?: AbortSignal) {
  return apiFetch<Links>(`/links/${type}/${id}`, { signal });
}