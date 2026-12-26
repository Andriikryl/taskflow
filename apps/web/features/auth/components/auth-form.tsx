'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLogin } from '../hooks/use-login';

export function AuthForm() {
  const [isNew, setIsNew] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const loginMutation = useLogin();

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <form
        className="w-full max-w-sm space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          loginMutation.mutate({ email, password, isNew });
        }}
      >
        <h1 className="text-2xl font-semibold">
          {isNew ? 'Create account' : 'Sign in'}
        </h1>

        <Input
          type="email"
          placeholder="Email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Input
          type="password"
          placeholder="Password"
          autoComplete={isNew ? 'new-password' : 'current-password'}
          required
          minLength={isNew ? 8 : undefined}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {loginMutation.isError && (
          <p className="text-sm text-destructive">
            {loginMutation.error.message}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
          {loginMutation.isPending ? 'Please wait...' : isNew ? 'Sign up' : 'Sign in'}
        </Button>

        <Button
          type="button"
          variant="link"
          className="w-full"
          onClick={() => {
            setIsNew(!isNew);
            loginMutation.reset();
          }}
        >
          {isNew ? 'I already have an account' : 'Create an account'}
        </Button>
      </form>
    </main>
  );
}