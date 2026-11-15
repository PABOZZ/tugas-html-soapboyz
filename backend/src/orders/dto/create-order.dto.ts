import {
  IsBoolean,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateOrderDto {
  @IsString({ message: 'Nama pelanggan harus berupa teks' })
  @IsNotEmpty({ message: 'Nama pelanggan wajib diisi' })
  @MinLength(3, { message: 'Nama pelanggan minimal 3 karakter' })
  customerName: string;

  @IsString()
  @IsIn(['Fast Cleaning', 'Deep Cleaning', 'Unyellowing'], {
    message: 'Layanan harus Fast Cleaning, Deep Cleaning, atau Unyellowing',
  })
  service: string;

  @IsNumber({}, { message: 'Harga harus berupa angka' })
  @Min(10000, { message: 'Harga minimal Rp 10.000' })
  price: number;

  @IsOptional()
  @IsIn(['Pesanan Baru', 'Proses Cuci', 'Selesai'])
  status?: string;

  @IsOptional()
  @IsBoolean({ message: 'Status pembayaran harus boolean (true/false)' })
  isPaid?: boolean;
}