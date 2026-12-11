import { Test, TestingModule } from '@nestjs/testing';
import { BooksService } from './books.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BooksService', () => {
  let service: BooksService;
  let prisma: PrismaService;

  const mockPrisma = {
    book: {
      findMany: jest.fn().mockResolvedValue([{ id: 1, title: 'Test Book' }]),
      findUnique: jest.fn().mockResolvedValue({ id: 1, title: 'Test Book' }),
      create: jest.fn().mockResolvedValue({ id: 1, title: 'New Book' }),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BooksService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<BooksService>(BooksService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an array of books', async () => {
    const result = await service.findAll();
    expect(result).toEqual([{ id: 1, title: 'Test Book' }]);
  });

  it('should create a book', async () => {
    const dto = { title: 'New Book', author: 'Author', isbn: '123', description: 'Desc', totalCopies: 1, genreId: 1 };
    const result = await service.create(dto);
    expect(result.title).toBe('New Book');
  });
});
