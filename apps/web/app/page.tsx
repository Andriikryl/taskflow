import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardHeader } from '@/components/layout/dashboard-header';
import { Sidebar } from '@/components/layout/sidebar';
import { apiFetch } from '@/lib/api';
import type { Project } from '@/types/project';

export default async function Home() {
  const projects = await apiFetch<Project[]>('/projects');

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
                  Total projects
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">{projects.length}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">0</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Completed tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">0</p>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold">Your projects</h2>
              <p className="text-sm text-muted-foreground">
                All your projects in one place.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.id}>
                  <CardHeader>
                    <CardTitle>{project.name}</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}