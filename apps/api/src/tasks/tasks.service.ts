import { Injectable, NotFoundException } from '@nestjs/common';

import type { Task, TaskPriority, TaskStatus } from './task.types.js';
import { ProjectsService } from '../projects/projects.service.js';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];

    constructor(
        private readonly projectsService: ProjectsService,
    ) { }

    findAll(projectId?: string,
        page = 1,
        limit = 5,
        status?: TaskStatus,
        priority?: TaskPriority,) {
        const filteredTasks = this.tasks.filter(
            (task) =>
                (!projectId || task.projectId === projectId) &&
                (!status || task.status === status) &&
                (!priority || task.priority === priority),
        );

        const total = filteredTasks.length;
        const totalPages = Math.ceil(total / limit);
        const startIndex = (page - 1) * limit;

        const data = filteredTasks.slice(
            startIndex,
            startIndex + limit,
        );

        return {
            data,
            total,
            page,
            limit,
            totalPages,
        };
    }

    findOne(id: string) {
        const task = this.tasks.find((task) => task.id === id);

        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }

        return task;
    }

    create(data: Omit<Task, 'id'>) {
        // Проверяем, существует ли проект
        this.projectsService.findOne(data.projectId);

        const task: Task = {
            id: crypto.randomUUID(),
            ...data,
        };

        this.tasks.push(task);

        return task;
    }

    update(id: string, data: Partial<Omit<Task, 'id' | 'projectId'>>) {
        const task = this.findOne(id);

        const definedEntries = Object.entries(data).filter(
            ([, value]) => value !== undefined,
        );

        Object.assign(task, Object.fromEntries(definedEntries));

        return task;
    }

    remove(id: string) {
        const task = this.findOne(id);

        this.tasks = this.tasks.filter((task) => task.id !== id);

        return task;
    }
}