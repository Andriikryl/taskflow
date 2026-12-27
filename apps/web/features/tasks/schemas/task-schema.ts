import { z } from 'zod';

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Enter a title')
    .max(100, 'At most 100 characters'),
  description: z
    .string()
    .trim()
    .min(1, 'Enter a description')
    .max(500, 'At most 500 characters'),
  status: z.enum(['todo', 'in_progress', 'done']),
  priority: z.enum(['low', 'medium', 'high']),
});

export const taskEditSchema = taskSchema.pick({
  title: true,
  description: true,
});

export type TaskFormValues = z.infer<typeof taskSchema>;
export type TaskEditValues = z.infer<typeof taskEditSchema>;