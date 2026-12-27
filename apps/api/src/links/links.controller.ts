import { Controller, Get, Param } from '@nestjs/common';

import { CurrentUserId } from '../auth/current-user.decorator.js';
import { LinksService } from './links.service.js';

@Controller('links')
export class LinksController {
  constructor(private readonly linksService: LinksService) {}

  @Get('project/:id')
  forProject(@CurrentUserId() userId: string, @Param('id') id: string) {
    return this.linksService.findFor(userId, 'project', id);
  }

  @Get('task/:id')
  forTask(@CurrentUserId() userId: string, @Param('id') id: string) {
    return this.linksService.findFor(userId, 'task', id);
  }
}