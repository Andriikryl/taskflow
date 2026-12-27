export function assertEnv(env: NodeJS.ProcessEnv = process.env) {
  const required = ['DATABASE_URL'];

  // локально у WEB_ORIGIN есть значение по умолчанию, в проде оно обязательно
  if (env.NODE_ENV === 'production') {
    required.push('WEB_ORIGIN');
  }

  const missing = required.filter((name) => !env[name]);

  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
  }
}
