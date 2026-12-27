import { Module } from '@nestjs/common';

import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import { ProjectsModule } from '../projects/projects.module.js';
import { AuthModule } from '../auth/auth.module.js';
import { LinksModule } from '../links/links.module.js';

@Module({
    imports: [AuthModule, ProjectsModule, LinksModule],
  controllers: [TasksController],
  providers: [TasksService],

})
export class TasksModule { }