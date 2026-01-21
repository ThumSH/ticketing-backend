import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { OrdersProcessor } from './orders.processor';
import { Event } from 'src/events/event.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsModule } from 'src/events/events.module';
import { Ticket } from 'src/tickets/ticket.entity';

@Module({
  imports: [
    // ticket queue managing dept
    BullModule.registerQueue({
      name: 'ticket-queue',
    }),
    TypeOrmModule.forFeature([Event, Ticket]),
    EventsModule,
  ],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersProcessor],
})
export class OrdersModule {}
