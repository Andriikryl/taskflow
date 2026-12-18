import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
  findAll() {
    return [
      {
        id: '1',
        name: 'Personal tasks',
        description: 'My personal project',
      },
      {
        id: '2',
        name: 'Work tasks',
        description: 'Tasks related to work',
      },
    ];
  }
}