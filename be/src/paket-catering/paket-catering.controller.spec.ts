import { Test, TestingModule } from '@nestjs/testing';
import { PaketCateringController } from './paket-catering.controller.js';
import { PaketCateringService } from './paket-catering.service.js';

describe('PaketCateringController', () => {
  let controller: PaketCateringController;
  const service = {
    findAll: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
    generateDescription: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [PaketCateringController],
      providers: [{ provide: PaketCateringService, useValue: service }],
    }).compile();

    controller = module.get<PaketCateringController>(PaketCateringController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll memanggil service', () => {
    service.findAll.mockReturnValue([]);

    controller.findAll();
    expect(service.findAll).toHaveBeenCalled();
  });

  it('findOne meneruskan id ke service', () => {
    service.findOne.mockReturnValue({ id: 1 });

    controller.findOne(1);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('create meneruskan dto ke service', () => {
    const dto = {
      name: 'Paket Harian',
      description: 'Paket untuk satu hari.',
      price: 30000,
      portions: 2,
      features: ['Nasi putih'],
    };
    service.create.mockReturnValue({ id: 1, ...dto });

    controller.create(dto);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('update meneruskan id dan dto ke service', () => {
    const dto = { price: 35000 };
    service.update.mockReturnValue({ id: 1, ...dto });

    controller.update(1, dto);
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('remove meneruskan id ke service', () => {
    service.remove.mockReturnValue({ id: 1 });

    controller.remove(1);
    expect(service.remove).toHaveBeenCalledWith(1);
  });

  it('generateDescription meneruskan dto ke service', () => {
    const dto = { name: 'Paket Harian' };
    service.generateDescription.mockReturnValue({
      description: 'Paket untuk satu hari.',
    });

    controller.generateDescription(dto);
    expect(service.generateDescription).toHaveBeenCalledWith(dto);
  });
});
