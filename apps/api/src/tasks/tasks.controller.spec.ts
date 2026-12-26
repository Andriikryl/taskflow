import { Test, TestingModule } from '@nestjs/testing';

import { AuthGuard } from '../auth/auth.guard.js';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

describe('TasksController', () => {
  let controller: TasksController;

  const service = { findAll: vi.fn() };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [{ provide: TasksService, useValue: service }],
    })
      // Guard проверяется отдельно, здесь только контроллер
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<TasksController>(TasksController);
  });

  it('converts query strings to numbers', async () => {
    await controller.findAll('u1', 'p1', '2', '10', 'done', 'high');

    expect(service.findAll).toHaveBeenCalledWith(
      'u1',
      'p1',
      2,
      10,
      'done',
      'high',
    );
  });
});
