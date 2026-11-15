import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order } from './entities/order.entity';

@Injectable()
export class OrdersService {
  private orders: Order[] = [
    {
      id: 1,
      customerName: 'Ahmad Fikri',
      service: 'Deep Cleaning',
      price: 45000,
      status: 'Proses Cuci',
      isPaid: true,
    },
    {
      id: 2,
      customerName: 'Budi Santoso',
      service: 'Fast Cleaning',
      price: 25000,
      status: 'Selesai',
      isPaid: true,
    },
  ];
  private nextId = 3;

  create(createOrderDto: CreateOrderDto): Order {
    const isDuplicate = this.orders.some(
      (order) =>
        order.customerName.toLowerCase() ===
          createOrderDto.customerName.toLowerCase() &&
        order.service === createOrderDto.service &&
        order.status !== 'Selesai',
    );

    if (isDuplicate) {
      throw new ConflictException(
        `Pesanan aktif atas nama "${createOrderDto.customerName}" untuk layanan ${createOrderDto.service} sudah terdaftar!`,
      );
    }

    const newOrder: Order = {
      id: this.nextId++,
      customerName: createOrderDto.customerName,
      service: createOrderDto.service,
      price: createOrderDto.price,
      status: createOrderDto.status ?? 'Pesanan Baru',
      isPaid: createOrderDto.isPaid ?? false,
    };

    this.orders.push(newOrder);
    return newOrder;
  }

  findAll(): Order[] {
    return this.orders;
  }

  findOne(id: number): Order {
    const order = this.orders.find((item) => item.id === id);
    if (!order) {
      throw new NotFoundException(`Pesanan dengan ID #${id} tidak ditemukan`);
    }
    return order;
  }

  update(id: number, updateOrderDto: UpdateOrderDto): Order {
    const order = this.findOne(id);
    Object.assign(order, updateOrderDto);
    return order;
  }

  remove(id: number): { message: string } {
    const index = this.orders.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Pesanan dengan ID #${id} tidak ditemukan`);
    }
    this.orders.splice(index, 1);
    return { message: `Pesanan #${id} berhasil dihapus` };
  }
}