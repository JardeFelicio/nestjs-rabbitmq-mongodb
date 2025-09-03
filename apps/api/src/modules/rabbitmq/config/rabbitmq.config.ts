import { RabbitMQConfig } from '@golevelup/nestjs-rabbitmq';
import { ConfigurableModuleAsyncOptions } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  RMQ_EXCHANGE,
  RMQ_QUEUES,
  RMQ_ROUTING_KEYS,
} from './rabbitmq.contants';

export const rabbitmqConfig: ConfigurableModuleAsyncOptions<
  RabbitMQConfig,
  'create'
> = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService): RabbitMQConfig => ({
    exchanges: [
      {
        name: RMQ_EXCHANGE,
        type: 'direct',
      },
    ],
    queues: [
      {
        name: RMQ_QUEUES.ORDER_CREATE,
        exchange: RMQ_EXCHANGE,
        routingKey: RMQ_ROUTING_KEYS.ORDER_CREATE,
      },
      {
        name: RMQ_QUEUES.ORDER_UPDATE,
        exchange: RMQ_EXCHANGE,
        routingKey: RMQ_ROUTING_KEYS.ORDER_UPDATE,
      },
      {
        name: RMQ_QUEUES.ORDER_DELETE,
        exchange: RMQ_EXCHANGE,
        routingKey: RMQ_ROUTING_KEYS.ORDER_DELETE,
      },
    ],
    uri: configService.get<string>('RABBITMQ_URI'),
    connectionInitOptions: { wait: false },
  }),
};
