import type { NextRequest } from 'next/server';
import { apiUrl, withServiceToken } from '@/lib/api-server-config';

async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const headers = withServiceToken(new Headers(request.headers));
  // эти заголовки описывают соединение браузер → web
  headers.delete('host');
  headers.delete('connection');
  headers.delete('content-length');
  headers.delete('accept-encoding');

  const hasBody = request.method !== 'GET' && request.method !== 'HEAD';

  const response = await fetch(`${apiUrl}${pathname}${search}`, {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
    cache: 'no-store',
    redirect: 'manual',
  });

  // fetch уже распаковал тело, старые длина и сжатие не подходят
  const responseHeaders = new Headers(response.headers);
  responseHeaders.delete('content-encoding');
  responseHeaders.delete('content-length');

  return new Response(response.body, {
    status: response.status,
    headers: responseHeaders,
  });
}

export {
  proxy as GET,
  proxy as POST,
  proxy as PUT,
  proxy as PATCH,
  proxy as DELETE,
};
