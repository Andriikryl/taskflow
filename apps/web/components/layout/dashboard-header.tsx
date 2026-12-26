import { LogoutButton } from '@/features/auth/components/logout-button';
export function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-6">
      <div>
        <p className="text-sm text-muted-foreground">
          Workspace / Overview
        </p>
      </div>

      <div className="flex items-center gap-3">
        <LogoutButton />
        <div className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
          A
        </div>
      </div>
    </header>
  );
}