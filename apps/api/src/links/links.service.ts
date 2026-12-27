import { Injectable, NotFoundException } from '@nestjs/common';
import { parseLinks } from '@repo/schemas';

import { PrismaService } from '../prisma/prisma.service.js';

export type LinkSource = { sourceProjectId: string } | { sourceTaskId: string };

export type LinkedItem = {
    type: 'project' | 'task';
    id: string;
    title: string;
    projectId: string;
};

// as const нужен, чтобы Prisma видела именно true и знала типы результата
const projectFields = { select: { id: true, name: true } } as const;
const taskFields = { select: { id: true, title: true, projectId: true } } as const;

function toItem(
    project: { id: string; name: string } | null,
    task: { id: string; title: string; projectId: string } | null,
): LinkedItem {
    if (project) {
        return { type: 'project', id: project.id, title: project.name, projectId: project.id };
    }

    const { id, title, projectId } = task!;
    return { type: 'task', id, title, projectId };
}

@Injectable()
export class LinksService {
    constructor(private readonly prisma: PrismaService) { }


    async sync(userId: string, source: LinkSource, text: string) {
        const found = await Promise.all(
            parseLinks(text).map((title) => this.findTarget(userId, title)),
        );

        const sourceId = Object.values(source)[0];
        const data = found
            .filter((target) => target !== null)

            .filter((target) => Object.values(target)[0] !== sourceId)
            .map((target) => ({ ...source, ...target }));

        await this.prisma.$transaction([
            this.prisma.link.deleteMany({ where: source }),
            this.prisma.link.createMany({ data }),
        ]);
    }

    async findFor(userId: string, type: 'project' | 'task', id: string) {
        // сначала проверяем, что объект ваш
        const owned =
            type === 'project'
                ? await this.prisma.project.count({ where: { id, ownerId: userId } })
                : await this.prisma.task.count({ where: { id, project: { ownerId: userId } } });
        if (!owned) throw new NotFoundException();

        const [outgoing, incoming] = await this.prisma.$transaction([
            this.prisma.link.findMany({
                where: type === 'project' ? { sourceProjectId: id } : { sourceTaskId: id },
                include: { targetProject: projectFields, targetTask: taskFields },
                orderBy: { createdAt: 'asc' },
            }),
            this.prisma.link.findMany({
                where: type === 'project' ? { targetProjectId: id } : { targetTaskId: id },
                include: { sourceProject: projectFields, sourceTask: taskFields },
                orderBy: { createdAt: 'asc' },
            }),
        ]);

        return {
            outgoing: outgoing.map((link) => toItem(link.targetProject, link.targetTask)),
            incoming: incoming.map((link) => toItem(link.sourceProject, link.sourceTask)),
        };
    }


    private async findTarget(userId: string, title: string) {
        // % и _ в названии должны искаться как обычные символы, а не как шаблон ILIKE
        const escaped = title.replace(/[\\%_]/g, '\\$&');
        const sameName = { equals: escaped, mode: 'insensitive' as const };

        const project = await this.prisma.project.findFirst({
            where: { ownerId: userId, name: sameName },
            orderBy: { createdAt: 'asc' },
            select: { id: true },
        });
        if (project) return { targetProjectId: project.id };

        const task = await this.prisma.task.findFirst({
            where: { title: sameName, project: { ownerId: userId } },
            orderBy: { createdAt: 'asc' },
            select: { id: true },
        });
        return task ? { targetTaskId: task.id } : null;
    }
}