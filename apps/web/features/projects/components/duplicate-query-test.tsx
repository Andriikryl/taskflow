'use client';

import { useProjects } from '../hooks/use-projects';

export function DuplicateQueryTest() {
  const { data, isPending, isError, isFetching } = useProjects();

  if (isPending) {
    return <p>Loading duplicate query...</p>;
  }

  if (isError) {
    return <p>Failed to load duplicate query.</p>;
  }

  return (
    <div className="rounded-md border p-3">
      <p>Projects count: {data.total}</p>
      <p>Fetching: {String(isFetching)}</p>
    </div>
  );
}