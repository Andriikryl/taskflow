import { ProjectDetails } from '@/features/projects/components/project-details';

type ProjectPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { projectId } = await params;

  return <ProjectDetails projectId={projectId} />;
}