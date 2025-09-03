import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from '../schemas/order.schema';
import { CreateOrderDto } from '../dto/create-order.dto';
import { UpdateOrderDto } from '../dto/update-order.dto';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import {
  RMQ_EXCHANGE,
  RMQ_ROUTING_KEYS,
} from '../../rabbitmq/config/rabbitmq.contants';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<OrderDocument>,
    private readonly amqpConnection: AmqpConnection,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<void> {
    await this.amqpConnection.publish(
      RMQ_EXCHANGE,
      RMQ_ROUTING_KEYS.ORDER_CREATE,
      createOrderDto,
    );
  }

  async findAll(): Promise<Order[]> {
    return await this.orderModel.find().exec();
  }

  async findById(id: string): Promise<Order> {
    const order = await this.orderModel.findById(id).lean().exec();

    if (!order) {
      throw new NotFoundException(`Order ${id} not found`);
    }

    return order;
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<void> {
    await this.findById(id);

    await this.amqpConnection.publish(
      RMQ_EXCHANGE,
      RMQ_ROUTING_KEYS.ORDER_UPDATE,
      {
        orderId: id,
        data: updateOrderDto,
      },
    );
  }

  async delete(id: string): Promise<void> {
    await this.findById(id);

    await this.amqpConnection.publish(
      RMQ_EXCHANGE,
      RMQ_ROUTING_KEYS.ORDER_DELETE,
      {
        orderId: id,
      },
    );
  }
}
