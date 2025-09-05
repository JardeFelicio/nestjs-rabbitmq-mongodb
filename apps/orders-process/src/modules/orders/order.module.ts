import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrderService } from './services/order.service';
import { OrderConsumer } from './services/order.consumer';
import { rabbitmqConfig } from '@app/shared-rabbitmq';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { Order, OrderSchema } from '@app/shared-database';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    RabbitMQModule.forRootAsync(rabbitmqConfig),
  ],
  providers: [OrderService, OrderConsumer],
  exports: [OrderService],
})
export class OrdersModule {}
