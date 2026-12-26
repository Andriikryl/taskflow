'use client';

import type { TaskFilters } from '../api/tasks-api';
import type { TaskPriority, TaskStatus } from '../types/task';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const statusItems: { value: TaskStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
];

const priorityItems: { value: TaskPriority | 'all'; label: string }[] = [
  { value: 'all', label: 'All priorities' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

type Props = {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
};

export function TaskFiltersBar({ filters, onChange }: Props) {
  return (
    <div className="flex gap-3">
      <Select<TaskStatus | 'all'>
        items={statusItems}
        value={filters.status ?? 'all'}
        onValueChange={(value) =>
          onChange({
            ...filters,
            status: !value || value === 'all' ? undefined : value,
          })
        }
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {statusItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select<TaskPriority | 'all'>
        items={priorityItems}
        value={filters.priority ?? 'all'}
        onValueChange={(value) =>
          onChange({
            ...filters,
            priority: !value || value === 'all' ? undefined : value,
          })
        }
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {priorityItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}