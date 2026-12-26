import { Module } from '@nestjs/common';

import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import { ProjectsModule } from '../projects/projects.module.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule, ProjectsModule],
  controllers: [TasksController],
  providers: [TasksService],

})
export class TasksModule { }