import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { OrdersModule } from './orders/order.module';
import { ConfigModule } from '@nestjs/config';
import { RMQModule } from './rabbitmq/rabbitmq.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    RMQModule,
    OrdersModule,
  ],
})
export class OrderProcessModule {}
