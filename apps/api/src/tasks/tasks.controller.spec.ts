import { Test, TestingModule } from '@nestjs/testing';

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
    }).compile();

    controller = module.get<TasksController>(TasksController);
  });

  it('converts query strings to numbers', async () => {
    await controller.findAll('p1', '2', '10', 'done', 'high');

    expect(service.findAll).toHaveBeenCalledWith('p1', 2, 10, 'done', 'high');
  });
});
