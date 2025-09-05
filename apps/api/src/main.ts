import { NestFactory } from '@nestjs/core';
import { ApiModule } from './api.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(ApiModule);

  const logger = new Logger('Main');

  const port = process.env.PORT ? parseInt(process.env.PORT) : 3333;

  await app.listen(port, () => {
    logger.verbose(`Application is running on: ${port} `);
  });
}
bootstrap();
