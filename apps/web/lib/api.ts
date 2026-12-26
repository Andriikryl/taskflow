export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function apiFetch<T>(
  endpoint: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`/api${endpoint}`, init);

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const message = Array.isArray(body?.message)
      ? body.message.join(', ')
      : body?.message;

    throw new ApiError(
      response.status,
      message ?? `API request failed: ${response.status}`,
    );
  }

  // 204 (например, выход) приходит без тела
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}