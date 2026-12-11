import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  create(userId: number, dto: CreateBorrowRequestDto) {
    return this.prisma.borrowRequest.create({
      data: { userId, bookId: dto.bookId, dueDate: new Date(dto.dueDate) },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany();
  }

  async updateStatus(id: number, status: string, returnDate?: string) {
    const req = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!req) throw new NotFoundException('Borrow request not found');

    let fineAmount = 0;
    if (status === 'RETURNED' && returnDate) {
      fineAmount = calculateFine(req.dueDate, new Date(returnDate), 5); 
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status, returnDate: returnDate ? new Date(returnDate) : undefined, fineAmount },
    });
  }
}
