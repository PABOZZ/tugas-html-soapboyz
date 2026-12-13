import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ParseOrderDto {
  @IsString({ message: 'Teks pesanan harus berupa teks' })
  @IsNotEmpty({ message: 'Teks pesanan tidak boleh kosong' })
  @MinLength(5, { message: 'Teks pesanan minimal 5 karakter' })
  @MaxLength(500, { message: 'Teks pesanan maksimal 500 karakter' })
  rawText: string;
}