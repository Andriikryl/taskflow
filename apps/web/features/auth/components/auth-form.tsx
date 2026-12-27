'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLogin } from '../hooks/use-login';
import {
  type AuthFormValues,
  loginSchema,
  registerSchema,
} from '../schemas/auth-schema';

export function AuthForm() {
  const [isNew, setIsNew] = useState(false);
  const loginMutation = useLogin();
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(isNew ? registerSchema : loginSchema),
    defaultValues: { email: '', password: '' },
  });

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <form
        noValidate
        className="w-full max-w-sm space-y-4"
        onSubmit={handleSubmit((values) =>
          loginMutation.mutate({ ...values, isNew }),
        )}
      >
        <h1 className="text-2xl font-semibold">
          {isNew ? 'Create account' : 'Sign in'}
        </h1>

        <div className="space-y-1">
          <Input
            type="email"
            placeholder="Email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <Input
            type="password"
            placeholder="Password"
            autoComplete={isNew ? 'new-password' : 'current-password'}
            aria-invalid={Boolean(errors.password)}
            {...register('password')}
          />
          {errors.password && (
            <p className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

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
            clearErrors();
            loginMutation.reset();
          }}
        >
          {isNew ? 'I already have an account' : 'Create an account'}
        </Button>
      </form>
    </main>
  );
}