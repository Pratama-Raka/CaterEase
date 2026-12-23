import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { MenuItemsService } from './menu-items.service.js';

describe('MenuItemsService', () => {
  let service: MenuItemsService;
  let prisma: {
    menuItem: Record<
      'findMany' | 'findUnique' | 'findFirst' | 'create' | 'update' | 'delete',
      ReturnType<typeof vi.fn>
    >;
  };

  beforeEach(async () => {
    prisma = {
      menuItem: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MenuItemsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<MenuItemsService>(MenuItemsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll mengembalikan semua menu', async () => {
    const items = [
      { id: 1, day: 'Senin', mealTime: 'Pagi', name: 'Soto Ayam' },
    ];
    prisma.menuItem.findMany.mockResolvedValue(items);

    await expect(service.findAll()).resolves.toEqual(items);
    expect(prisma.menuItem.findMany).toHaveBeenCalledWith({
      where: undefined,
      orderBy: { id: 'asc' },
    });
  });

  it('findAll memfilter menu berdasarkan hari', async () => {
    prisma.menuItem.findMany.mockResolvedValue([]);

    await service.findAll('Senin');
    expect(prisma.menuItem.findMany).toHaveBeenCalledWith({
      where: { day: 'Senin' },
      orderBy: { id: 'asc' },
    });
  });

  it('findOne mengembalikan menu yang ditemukan', async () => {
    const item = { id: 1, name: 'Soto Ayam' };
    prisma.menuItem.findUnique.mockResolvedValue(item);

    await expect(service.findOne(1)).resolves.toEqual(item);
  });

  it('findOne melempar NotFoundException jika menu tidak ada', async () => {
    prisma.menuItem.findUnique.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('create melempar ConflictException jika menu duplikat', async () => {
    prisma.menuItem.findFirst.mockResolvedValue({ id: 1 });

    await expect(
      service.create({ day: 'Senin', mealTime: 'Pagi', name: 'Soto Ayam' }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('create menyimpan menu baru', async () => {
    const dto = { day: 'Senin', mealTime: 'Pagi', name: 'Soto Ayam' };
    prisma.menuItem.findFirst.mockResolvedValue(null);
    prisma.menuItem.create.mockResolvedValue({ id: 2, ...dto });

    await expect(service.create(dto)).resolves.toEqual({ id: 2, ...dto });
    expect(prisma.menuItem.create).toHaveBeenCalledWith({ data: dto });
  });

  it('update memperbarui menu yang ada', async () => {
    prisma.menuItem.findUnique.mockResolvedValue({ id: 1, name: 'Soto Ayam' });
    prisma.menuItem.update.mockResolvedValue({ id: 1, name: 'Soto Daging' });

    await expect(service.update(1, { name: 'Soto Daging' })).resolves.toEqual({
      id: 1,
      name: 'Soto Daging',
    });
    expect(prisma.menuItem.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { name: 'Soto Daging' },
    });
  });

  it('remove menghapus menu yang ada', async () => {
    const item = { id: 1, name: 'Soto Ayam' };
    prisma.menuItem.findUnique.mockResolvedValue(item);
    prisma.menuItem.delete.mockResolvedValue(item);

    await expect(service.remove(1)).resolves.toEqual(item);
    expect(prisma.menuItem.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });
});
