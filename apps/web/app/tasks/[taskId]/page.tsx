import { TaskPage } from '@/features/tasks/components/task-page';

type TaskRouteProps = {
  params: Promise<{ taskId: string }>;
};

export default async function TaskRoute({ params }: TaskRouteProps) {
  const { taskId } = await params;

  return <TaskPage taskId={taskId} />;
}
