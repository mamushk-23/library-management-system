import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: new Date(dto.date),
        OR: [
          { startTime: { lt: new Date(dto.endTime) }, endTime: { gt: new Date(dto.startTime) } }
        ]
      }
    });

    if (conflict) {
      throw new ConflictException('Space is already booked for this time slot.');
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: new Date(dto.date),
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
      },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({ include: { space: true } });
  }
}
