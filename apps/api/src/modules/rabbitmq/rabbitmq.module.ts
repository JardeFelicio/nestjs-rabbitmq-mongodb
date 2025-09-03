import { Module } from '@nestjs/common';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { rabbitmqConfig } from './config/rabbitmq.config';

@Module({
  imports: [RabbitMQModule.forRootAsync(rabbitmqConfig)],
})
export class RMQModule {}
