/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from './ticket.entity';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,
  ) {}

  async getTicketsByUser(userId: string) {
    return this.ticketRepository.find({
      where: { userId: userId },
      // RELATIONS: Crucial! We need to load the details, not just IDs
      relations: ['event', 'ticketType'], 
      order: { createdAt: 'DESC' }, // Show newest first
    });
  }
}