import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './event.entity';
import { TicketType } from 'src/tickets/ticket-type.entity';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { EventsGateway } from './events.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Event, TicketType])], //Dept Manager:Owns the Event table
  controllers: [EventsController],
  providers: [EventsService, EventsGateway],
  exports: [EventsGateway],
})
export class EventsModule {}
