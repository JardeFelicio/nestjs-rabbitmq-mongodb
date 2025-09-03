import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from './schemas/order.schema';
import { OrderService } from './services/order.service';
import { OrderConsumer } from './services/order.consumer';
import { RMQModule } from '../rabbitmq/rabbitmq.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    RMQModule,
  ],
  providers: [OrderService, OrderConsumer],
  exports: [OrderService],
})
export class OrdersModule {}
