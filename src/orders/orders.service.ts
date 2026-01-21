import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { CreateOrderDto } from './orders.dto';

@Injectable()
export class OrdersService {
  constructor(@InjectQueue('ticket-queue') private ticketQueue: Queue) {}

  async placeOrder(orderData: CreateOrderDto) {
    // 1. Add the user to the Redis Queue
    // We give the job a name ('buy-ticket') and some data (eventId, userId)
    console.log('🚀 Adding Job to Queue:', orderData);
    await this.ticketQueue.add('buy-ticket', {
      userId: orderData.userId,
      eventId: orderData.eventId,
      ticketTypeId: orderData.ticketTypeId,
    });

    // 2. Return a message immediately (Don't make them wait for the database!)
    return { message: 'You are in the queue! We are processing your order.' };
  }
}
