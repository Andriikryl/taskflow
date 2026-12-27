import { cookies } from 'next/headers';
import { ApiError } from './api';
import { apiUrl, withServiceToken } from './api-server-config';

export async function serverFetch<T>(endpoint: string): Promise<T> {
  const session = (await cookies()).get('session')?.value;

  const headers = withServiceToken(new Headers());
  if (session) {
    headers.set('cookie', `session=${session}`);
  }

  const response = await fetch(`${apiUrl}/api${endpoint}`, {
    headers,
    cache: 'no-store',
    signal: AbortSignal.timeout(3000),
  });

  if (!response.ok) {
    throw new ApiError(response.status, `API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}