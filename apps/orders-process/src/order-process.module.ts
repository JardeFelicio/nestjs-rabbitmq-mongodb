import { Module } from '@nestjs/common';
import { OrdersModule } from './modules/orders/order.module';
import { ConfigModule } from '@nestjs/config';
import { mongooseConfig } from '@app/shared-database';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync(mongooseConfig),
    OrdersModule,
  ],
})
export class OrderProcessModule {}
