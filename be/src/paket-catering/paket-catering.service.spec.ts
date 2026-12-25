import {
  BadGatewayException,
  ConflictException,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { PaketCateringService } from './paket-catering.service.js';

describe('PaketCateringService', () => {
  let service: PaketCateringService;
  let prisma: {
    paketCatering: Record<
      'findMany' | 'findUnique' | 'findFirst' | 'create' | 'update' | 'delete',
      ReturnType<typeof vi.fn>
    >;
  };

  beforeEach(async () => {
    prisma = {
      paketCatering: {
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
        PaketCateringService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<PaketCateringService>(PaketCateringService);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll mengembalikan semua paket', async () => {
    const pakets = [{ id: 1, name: 'Paket Mingguan' }];
    prisma.paketCatering.findMany.mockResolvedValue(pakets);

    await expect(service.findAll()).resolves.toEqual(pakets);
    expect(prisma.paketCatering.findMany).toHaveBeenCalledWith({
      orderBy: { id: 'asc' },
    });
  });

  it('findOne mengembalikan paket yang ditemukan', async () => {
    const paket = { id: 1, name: 'Paket Mingguan' };
    prisma.paketCatering.findUnique.mockResolvedValue(paket);

    await expect(service.findOne(1)).resolves.toEqual(paket);
  });

  it('findOne melempar NotFoundException jika paket tidak ada', async () => {
    prisma.paketCatering.findUnique.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('create melempar ConflictException jika nama paket duplikat', async () => {
    prisma.paketCatering.findFirst.mockResolvedValue({ id: 1 });

    await expect(
      service.create({
        name: 'Paket Mingguan',
        description: 'Paket untuk satu minggu.',
        price: 192000,
        portions: 12,
        features: ['Gratis ongkir'],
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('create menyimpan paket baru', async () => {
    const dto = {
      name: 'Paket Harian',
      description: 'Paket untuk satu hari.',
      price: 30000,
      portions: 2,
      features: ['Nasi putih'],
    };
    prisma.paketCatering.findFirst.mockResolvedValue(null);
    prisma.paketCatering.create.mockResolvedValue({ id: 1, ...dto });

    await expect(service.create(dto)).resolves.toEqual({ id: 1, ...dto });
    expect(prisma.paketCatering.create).toHaveBeenCalledWith({ data: dto });
  });

  it('update memperbarui paket yang ada', async () => {
    prisma.paketCatering.findUnique.mockResolvedValue({
      id: 1,
      name: 'Paket Mingguan',
    });
    prisma.paketCatering.update.mockResolvedValue({
      id: 1,
      price: 200000,
    });

    await expect(service.update(1, { price: 200000 })).resolves.toEqual({
      id: 1,
      price: 200000,
    });
    expect(prisma.paketCatering.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { price: 200000 },
    });
  });

  it('update menolak nama yang sudah dipakai paket lain', async () => {
    prisma.paketCatering.findUnique.mockResolvedValue({
      id: 1,
      name: 'Paket Mingguan',
    });
    prisma.paketCatering.findFirst.mockResolvedValue({ id: 2 });

    await expect(
      service.update(1, { name: 'Paket Bulanan' }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('remove menghapus paket yang ada', async () => {
    const paket = { id: 1, name: 'Paket Mingguan' };
    prisma.paketCatering.findUnique.mockResolvedValue(paket);
    prisma.paketCatering.delete.mockResolvedValue(paket);

    await expect(service.remove(1)).resolves.toEqual(paket);
    expect(prisma.paketCatering.delete).toHaveBeenCalledWith({
      where: { id: 1 },
    });
  });

  it('generateDescription gagal jika GROQ_API_KEY belum diset', async () => {
    vi.stubEnv('GROQ_API_KEY', '');
    const fetchMock = vi.spyOn(globalThis, 'fetch');

    await expect(
      service.generateDescription({ name: 'Paket Harian' }),
    ).rejects.toBeInstanceOf(ServiceUnavailableException);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('generateDescription memanggil Groq API dan mengembalikan deskripsi', async () => {
    vi.stubEnv('GROQ_API_KEY', 'test-key');
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        choices: [
          { message: { content: '  Paket hemat untuk satu minggu.  ' } },
        ],
      }),
    } as Response);

    await expect(
      service.generateDescription({
        name: 'Paket Mingguan',
        price: 192000,
        portions: 12,
        features: ['Gratis ongkir'],
      }),
    ).resolves.toEqual({ description: 'Paket hemat untuk satu minggu.' });

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.groq.com/openai/v1/chat/completions');
    expect(init?.headers).toMatchObject({
      Authorization: 'Bearer test-key',
    });
  });

  it('generateDescription melempar BadGatewayException jika LLM gagal', async () => {
    vi.stubEnv('GROQ_API_KEY', 'test-key');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as Response);

    await expect(
      service.generateDescription({ name: 'Paket Harian' }),
    ).rejects.toBeInstanceOf(BadGatewayException);
  });
});
