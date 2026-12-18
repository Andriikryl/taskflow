import { apiFetch } from '../lib/api';
import type { Project } from '../types/project';

export default async function Home() {
  const projects = await apiFetch<Project[]>('/projects');

  return (
    <main style={{ maxWidth: '800px', margin: '60px auto', padding: '24px' }}>
      <h1>TaskFlow</h1>
      <p>Manage your projects and tasks.</p>

      <section style={{ marginTop: '40px' }}>
        <h2>Projects</h2>

        <ul style={{ padding: 0, listStyle: 'none' }}>
          {projects.map((project) => (
            <li
              key={project.id}
              style={{
                padding: '20px',
                marginBottom: '12px',
                border: '1px solid #ddd',
                borderRadius: '8px',
              }}
            >
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}