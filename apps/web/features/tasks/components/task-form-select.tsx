'use client';

import { type Control, Controller } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { TaskFormValues } from '../schemas/task-schema';

type TaskFormSelectProps = {
  control: Control<TaskFormValues>;
  name: 'status' | 'priority';
  items: { value: string; label: string }[];
};

export function TaskFormSelect({ control, name, items }: TaskFormSelectProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Select
          items={items}
          value={field.value}
          onValueChange={(value) => value && field.onChange(value)}
        >
          <SelectTrigger className="w-full" aria-label={name}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    />
  );
}