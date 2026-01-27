/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './event.entity';
import { TicketType } from 'src/tickets/ticket-type.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private eventRepository: Repository<Event>, // We inject the "Repository" to talk to the Table
    @InjectRepository(TicketType)
    private ticketTypeRepository: Repository<TicketType>,
  ) {}

  async onModuleInit() {
    const count = await this.eventRepository.count();
        if(count === 0){
          console.log('seeding data');

          const event = this.eventRepository.create({
            title : 'Naadagama - Live in Nuwara eliya',
            description : 'The biggest live musical',
            date: new Date(),
            venue: 'Nuwara eliya',
          });
          const savedEvent = await this.eventRepository.save(event);

          const types = [
                this.ticketTypeRepository.create({
              name: 'General Standing',
              price: 1500,
              totalSeats: 3000,
              event: savedEvent,
            }),
            this.ticketTypeRepository.create({
              name: 'VIP Seated',
              price: 5000,
              totalSeats: 200,
              event: savedEvent,
            }),
          ];
          await this.ticketTypeRepository.save(types);
          console.log("database seeded")
        }
        
    }

  // Action 2: Get all events
  async findAll() {
    return this.eventRepository.find({
      relations: ['ticketTypes'],
    });
  }

  async findOne(id: number) {
    return this.eventRepository.findOne({
      where: { id },
      relations: ['ticketTypes'], // We need the ticket types to show prices!
    });
  }
  
  async create(body: any) {
    const event = this.eventRepository.create(body);
    return this.eventRepository.save(event);
  }
}
