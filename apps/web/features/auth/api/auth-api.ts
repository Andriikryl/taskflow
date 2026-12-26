import { apiFetch } from '@/lib/api';

export type User = {
  id: string;
  email: string;
};

export type Credentials = {
  email: string;
  password: string;
};

function postJson(body: unknown): RequestInit {
  return {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export function getMe(signal?: AbortSignal) {
  return apiFetch<User>('/auth/me', { signal });
}

export function register(credentials: Credentials) {
  return apiFetch<User>('/auth/register', postJson(credentials));
}

export function login(credentials: Credentials) {
  return apiFetch<User>('/auth/login', postJson(credentials));
}

export function logout() {
  return apiFetch<void>('/auth/logout', { method: 'POST' });
}