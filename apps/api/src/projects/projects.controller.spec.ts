import { Test, TestingModule } from '@nestjs/testing';

import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

describe('ProjectsController', () => {
  let controller: ProjectsController;

  const service = { findAll: vi.fn() };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProjectsController],
      providers: [{ provide: ProjectsService, useValue: service }],
    }).compile();

    controller = module.get<ProjectsController>(ProjectsController);
  });

  it('converts query strings to numbers', async () => {
    await controller.findAll('2', '10', 'work');

    expect(service.findAll).toHaveBeenCalledWith(2, 10, 'work');
  });
});
