import { NestFactory } from '@nestjs/core';
import { OrderProcessModule } from './order-process.module';

async function bootstrap() {
  const app = await NestFactory.create(OrderProcessModule);
  await app.init();
}
bootstrap();
