import { createHmac } from 'node:crypto';

// только для серверного кода: ключ не должен попасть в браузер
export const apiUrl = process.env.API_PROXY_URL ?? 'http://localhost:3001';

const TOKEN_TTL_SECONDS = 60;

// формат тот же, что проверяет API: <время окончания>.<подпись>
function createServiceToken(key: string) {
  const expiresAt = Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS;
  const signature = createHmac('sha256', key)
    .update(`taskflow-api.${expiresAt}`)
    .digest('base64url');

  return `${expiresAt}.${signature}`;
}

export function withServiceToken(headers: Headers) {
  // то, что прислал клиент, не пересылаем
  headers.delete('x-service-key');
  headers.delete('x-service-token');

  const key = process.env.SERVICE_KEY;
  if (key) {
    headers.set('x-service-token', createServiceToken(key));
  }

  return headers;
}
