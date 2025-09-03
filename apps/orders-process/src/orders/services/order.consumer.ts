import { Injectable, Logger } from '@nestjs/common';
import { Nack, RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { OrderService } from './order.service';
import { CreateOrderDto } from '../dto/create-order.dto';
import { UpdateOrderDto } from '../dto/update-order.dto';
import {
  RMQ_EXCHANGE,
  RMQ_QUEUES,
  RMQ_ROUTING_KEYS,
} from '../../rabbitmq/config/rabbitmq.contants';

@Injectable()
export class OrderConsumer {
  private readonly logger = new Logger(OrderConsumer.name);

  constructor(private readonly orderService: OrderService) {}

  @RabbitSubscribe({
    exchange: RMQ_EXCHANGE,
    routingKey: RMQ_ROUTING_KEYS.ORDER_CREATE,
    queue: RMQ_QUEUES.ORDER_CREATE,
  })
  public async handleOrderCreate(msg: CreateOrderDto) {
    try {
      this.logger.log(
        `[CREATE] Recebendo mensagem para criação de pedido: ${JSON.stringify(msg)}`,
      );

      await this.orderService.create(msg);

      this.logger.log(`[CREATE] Pedido criado com sucesso no banco de dados!`);
    } catch (error) {
      return new Nack(false);
    }
  }

  @RabbitSubscribe({
    exchange: RMQ_EXCHANGE,
    routingKey: RMQ_ROUTING_KEYS.ORDER_UPDATE,
    queue: RMQ_QUEUES.ORDER_UPDATE,
  })
  public async handleOrderUpdate(msg: {
    orderId: string;
    data: UpdateOrderDto;
  }) {
    this.logger.log(
      `[UPDATE] Recebendo mensagem para atualização de pedido: ${JSON.stringify(msg)}`,
    );

    await this.orderService.update(msg.orderId, msg.data);

    this.logger.log(
      `[UPDATE] Pedido atualizado com sucesso no banco de dados!`,
    );
  }

  @RabbitSubscribe({
    exchange: RMQ_EXCHANGE,
    routingKey: RMQ_ROUTING_KEYS.ORDER_DELETE,
    queue: RMQ_QUEUES.ORDER_DELETE,
  })
  public async handleOrderDelete(msg: { orderId: string }) {
    this.logger.log(
      `[DELETE] Recebendo mensagem para exclusão de pedido: ${JSON.stringify(msg)}`,
    );
    await this.orderService.delete(msg.orderId);

    this.logger.log(`[DELETE] Pedido excluído com sucesso do banco de dados!`);
  }
}
