import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOrderDto: CreateOrderDto) {
    const existingOrder = await this.prisma.order.findFirst({
      where: {
        customerName: {
          equals: createOrderDto.customerName,
          mode: 'insensitive',
        },
        service: createOrderDto.service,
        status: { not: 'Selesai' },
      },
    });

    if (existingOrder) {
      throw new ConflictException(
        `Pesanan aktif atas nama "${createOrderDto.customerName}" untuk layanan ${createOrderDto.service} sudah terdaftar!`,
      );
    }

    return this.prisma.order.create({
      data: {
        customerName: createOrderDto.customerName,
        service: createOrderDto.service,
        price: createOrderDto.price,
        status: createOrderDto.status ?? 'Pesanan Baru',
        isPaid: createOrderDto.isPaid ?? false,
      },
    });
  }

  async findAll() {
    return this.prisma.order.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException(`Pesanan dengan ID #${id} tidak ditemukan`);
    }

    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto) {
    await this.findOne(id);

    return this.prisma.order.update({
      where: { id },
      data: updateOrderDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.order.delete({
      where: { id },
    });

    return { message: `Pesanan #${id} berhasil dihapus dari database` };
  }

  async getStats() {
    const [totalOrders, prosesCuci, selesai, belumBayar] = await Promise.all([
      this.prisma.order.count(),
      this.prisma.order.count({ where: { status: 'Proses Cuci' } }),
      this.prisma.order.count({ where: { status: 'Selesai' } }),
      this.prisma.order.count({ where: { isPaid: false } }),
    ]);

    return { totalOrders, prosesCuci, selesai, belumBayar };
  }
}