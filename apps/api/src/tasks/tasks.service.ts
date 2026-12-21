
import { Injectable, NotFoundException } from '@nestjs/common';

import type { Task } from './task.types.js';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  findAll(projectId?: string) {
    if (projectId) {
      return this.tasks.filter((task) => task.projectId === projectId);
    }

    return this.tasks;
  }

  findOne(id: string) {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  create(data: Omit<Task, 'id'>) {
    const task: Task = {
      id: crypto.randomUUID(),
      ...data,
    };

    this.tasks.push(task);

    return task;
  }

  update(id: string, data: Partial<Omit<Task, 'id' | 'projectId'>>) {
    const task = this.findOne(id);

    Object.assign(task, data);

    return task;
  }

  remove(id: string) {
    const task = this.findOne(id);

    this.tasks = this.tasks.filter((task) => task.id !== id);

    return task;
  }
}
