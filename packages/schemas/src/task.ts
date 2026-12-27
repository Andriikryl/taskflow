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

// форма редактирования
export const taskEditSchema = taskSchema.pick({
  title: true,
  description: true,
});

// тела запросов API
export const createTaskSchema = taskSchema.extend({
  projectId: z.string().min(1),
});
export const updateTaskSchema = taskSchema.partial();

export type TaskFormValues = z.infer<typeof taskSchema>;
export type TaskEditValues = z.infer<typeof taskEditSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;