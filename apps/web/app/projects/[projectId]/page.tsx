type ProjectPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { projectId } = await params;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">
        Project: {projectId}
      </h1>
    </main>
  );
}