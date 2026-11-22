import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module'; // <-- tambahkan ObserveInstrument

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument, // <-- tambahkan opsi ini
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors();

  await app.listen(3000);
}
bootstrap();