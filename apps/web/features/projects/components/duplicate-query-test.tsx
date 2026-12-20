'use client';

import { useProjects } from '../hooks/use-projects';

export function DuplicateQueryTest() {
  const { data, isPending, isFetching } = useProjects();

  if (isPending) {
    return <p>Loading duplicate query...</p>;
  }

  return (
    <div className="rounded-md border p-3">
      <p>Projects count: {data?.length}</p>
      <p>Fetching: {String(isFetching)}</p>
    </div>
  );
}