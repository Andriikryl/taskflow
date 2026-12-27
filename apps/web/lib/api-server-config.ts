// только для серверного кода: ключ не должен попасть в браузер
export const apiUrl = process.env.API_PROXY_URL ?? 'http://localhost:3001';

export function withServiceKey(headers: Headers) {
  // то, что прислал клиент, не пересылаем
  headers.delete('x-service-key');

  const key = process.env.SERVICE_KEY;
  if (key) {
    headers.set('x-service-key', key);
  }

  return headers;
}
