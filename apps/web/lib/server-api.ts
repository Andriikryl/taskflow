import { cookies } from 'next/headers';
import { ApiError } from './api';

const apiUrl = process.env.API_PROXY_URL ?? 'http://localhost:3001';

export async function serverFetch<T>(endpoint: string): Promise<T> {
  const session = (await cookies()).get('session')?.value;

  const response = await fetch(`${apiUrl}/api${endpoint}`, {
    headers: session ? { cookie: `session=${session}` } : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(3000),
  });

  if (!response.ok) {
    throw new ApiError(response.status, `API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}