import { Module } from '@nestjs/common';
import { OrdersService } from './services/order.service';
import { OrdersController } from './controllers/order.controller';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { rabbitmqConfig } from '@app/shared-rabbitmq';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from '@app/shared-database';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    RabbitMQModule.forRootAsync(rabbitmqConfig),
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrderModule {}
