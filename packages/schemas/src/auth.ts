import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email('Enter a valid email'),
  password: z
    .string()
    .min(1, 'Enter your password')
    .max(128, 'At most 128 characters'),
});

export const registerSchema = loginSchema.extend({
  password: z
    .string()
    .min(8, 'At least 8 characters')
    .max(128, 'At most 128 characters'),
});

export type AuthFormValues = z.infer<typeof loginSchema>;