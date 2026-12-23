import { Test, TestingModule } from '@nestjs/testing';
import { MenuItemsController } from './menu-items.controller.js';
import { MenuItemsService } from './menu-items.service.js';

describe('MenuItemsController', () => {
  let controller: MenuItemsController;
  const service = {
    findAll: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [MenuItemsController],
      providers: [{ provide: MenuItemsService, useValue: service }],
    }).compile();

    controller = module.get<MenuItemsController>(MenuItemsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll meneruskan filter hari ke service', () => {
    service.findAll.mockReturnValue([]);

    controller.findAll('Senin');
    expect(service.findAll).toHaveBeenCalledWith('Senin');
  });

  it('findOne meneruskan id ke service', () => {
    service.findOne.mockReturnValue({ id: 1 });

    controller.findOne(1);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('create meneruskan dto ke service', () => {
    const dto = { day: 'Senin', mealTime: 'Pagi', name: 'Soto Ayam' };
    service.create.mockReturnValue({ id: 1, ...dto });

    controller.create(dto);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('update meneruskan id dan dto ke service', () => {
    const dto = { name: 'Soto Daging' };
    service.update.mockReturnValue({ id: 1, ...dto });

    controller.update(1, dto);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('remove meneruskan id ke service', () => {
    service.remove.mockReturnValue({ id: 1 });

    controller.remove(1);
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
