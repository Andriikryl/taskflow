import { createParser, parseAsStringLiteral } from 'nuqs/server';
import type { TaskPriority, TaskStatus } from './types/task';

const statuses: TaskStatus[] = ['todo', 'in_progress', 'done'];
const priorities: TaskPriority[] = ['low', 'medium', 'high'];

const parseAsPage = createParser({
  parse: (value) => {
    const page = Number(value);
    return Number.isInteger(page) && page > 0 ? page : null;
  },
  serialize: String,
});

export const taskSearchParams = {
  page: parseAsPage.withDefault(1),
  status: parseAsStringLiteral(statuses),
  priority: parseAsStringLiteral(priorities),
};

