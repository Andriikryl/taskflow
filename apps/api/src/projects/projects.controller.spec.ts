import { Test, TestingModule } from '@nestjs/testing';

import { AuthGuard } from '../auth/auth.guard.js';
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
    })
      // Guard проверяется отдельно, здесь только контроллер
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ProjectsController>(ProjectsController);
  });

  it('converts query strings to numbers', async () => {
    await controller.findAll('u1', '2', '10', 'work');

    expect(service.findAll).toHaveBeenCalledWith('u1', 2, 10, 'work');
  });
});
