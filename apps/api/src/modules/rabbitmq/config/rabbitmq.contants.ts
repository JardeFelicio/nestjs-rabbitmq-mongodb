export const RMQ_EXCHANGE = 'amq.direct';

export const RMQ_ROUTING_KEYS = {
  ORDER_CREATE: 'orders_create',
  ORDER_UPDATE: 'orders_update',
  ORDER_DELETE: 'orders_delete',
};

export const RMQ_QUEUES = {
  ORDER_CREATE: 'orders_create_queue',
  ORDER_UPDATE: 'orders_update_queue',
  ORDER_DELETE: 'orders_delete_queue',
};
