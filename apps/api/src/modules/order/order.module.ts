import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrdersService } from './services/order.service';
import { OrdersController } from './controllers/order.controller';
import { Order, OrderSchema } from './schemas/order.schema';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { rabbitmqConfig } from '../rabbitmq/config/rabbitmq.config';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    RabbitMQModule.forRootAsync(rabbitmqConfig),
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrderModule {}
