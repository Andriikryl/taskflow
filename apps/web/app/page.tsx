import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardHeader } from '@/components/layout/dashboard-header';
import { Sidebar } from '@/components/layout/sidebar';
import { ProjectsSection } from '@/features/projects/components/projects-section';
import { QueryKeyLab } from '@/features/projects/components/query-key-lab';
import { DuplicateQueryTest } from '@/features/projects/components/duplicate-query-test';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <DashboardHeader />

        <main className="mx-auto max-w-6xl space-y-8 p-6 lg:p-10">
          <section>
            <h1 className="text-2xl font-semibold tracking-tight">
              Overview
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Welcome back! Here is what's happening with your projects.
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Your workspace
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">TaskFlow</p>
              </CardContent>
            </Card>
          </section>

          <ProjectsSection />
          <QueryKeyLab />
          <DuplicateQueryTest />
        </main>
      </div>
    </div>
  );
}