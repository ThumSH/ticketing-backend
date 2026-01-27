import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller('events') // This means all URLs start with /events
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post() // Request: POST localhost:3000/events
  create(@Body() body: any) {
    return this.eventsService.create(body); //sends to the chef(the service)
  }

  @Get() // Request: GET localhost:3000/events
  async findAll() {
    return this.eventsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventsService.findOne(+id); // The '+' converts string to number
  }
}
