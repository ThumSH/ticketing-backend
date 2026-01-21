import { Controller, Get, Param } from '@nestjs/common';
import { TicketsService } from './tickets.service';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get('user/:id')
  async getUserTickets(@Param('id') id: string) {
    return this.ticketsService.getTicketsByUser(id);
  }
}
