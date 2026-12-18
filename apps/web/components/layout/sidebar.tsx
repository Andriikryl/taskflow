import Link from 'next/link';

const navigation = [
  { label: 'Overview', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'My tasks', href: '/tasks' },
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r bg-sidebar p-6 md:block">
      <Link href="/" className="text-xl font-bold tracking-tight">
        TaskFlow
      </Link>

      <p className="mb-8 mt-2 text-xs text-muted-foreground">
        PROJECT MANAGEMENT
      </p>

      <nav className="space-y-1">
        {navigation.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-md px-3 py-2 text-sm transition-colors ${
              index === 0
                ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-10">
        <div className="rounded-lg border p-3">
          <p className="text-sm font-medium">Personal workspace</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Free plan
          </p>
        </div>
      </div>
    </aside>
  );
}