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
    console.log('🌱 Seeding Database with Premium Events...');

      const eventsData = [
      {
        title: 'Naadagama: The Legend Returns',
        description: 'Experience the biggest musical fusion of the year. Featuring top artists from across the island in an open-air spectacle.',
        date: new Date(new Date().setDate(new Date().getDate() + 14)), // 2 weeks from now
        venue: 'Nuwara Eliya Racecourse',
        image: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2070',
        types: [
          { name: 'General Standing', price: 1500, totalSeats: 2000 },
          { name: 'VIP Front Row', price: 5000, totalSeats: 100 },
          { name: 'Backstage Pass', price: 12000, totalSeats: 20 },
        ]
      },
      {
        title: 'TechStorm 2026: AI Revolution',
        description: 'Sri Lanka’s premier developer conference. Deep dive into LLMs, Rust, and Cloud Architecture with industry experts.',
        date: new Date(new Date().setDate(new Date().getDate() + 30)), // 1 month from now
        venue: 'BMICH, Colombo',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070',
        types: [
          { name: 'Early Bird', price: 2500, totalSeats: 500 },
          { name: 'Professional', price: 4500, totalSeats: 1000 },
        ]
      },
      {
        title: 'LPL Finals: Titans vs Kings',
        description: 'The ultimate cricket showdown. Witness history in the making at the iconic R. Premadasa Stadium.',
        date: new Date(new Date().setDate(new Date().getDate() + 5)), // 5 days from now
        venue: 'R. Premadasa Stadium',
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067',
        types: [
          { name: 'Grand Stand', price: 1000, totalSeats: 5000 },
          { name: 'Pavilion A', price: 3000, totalSeats: 500 },
          { name: 'Corporate Box', price: 25000, totalSeats: 50 },
        ]
      },
      {
        title: 'Colombo Street Food Festival',
        description: 'A culinary journey through the streets of Asia. 50+ stalls, live music, and good vibes.',
        date: new Date(new Date().setDate(new Date().getDate() + 2)), // 2 days from now
        venue: 'Green Path, Colombo',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974',
        types: [
          { name: 'Entry Pass', price: 500, totalSeats: 10000 },
          { name: 'Food Taster VIP', price: 3500, totalSeats: 200 },
        ]
      }
    ];   
    for (const e of eventsData) {
      const event = this.eventRepository.create({
        title: e.title,
        description: e.description,
        date: e.date,
        venue: e.venue,
      });
      const savedEvent = await this.eventRepository.save(event);

      const ticketTypes = e.types.map(t => this.ticketTypeRepository.create({
        ...t,
        event: savedEvent
      }));
      await this.ticketTypeRepository.save(ticketTypes);
    }

    console.log("✅ Database seeded with 4 events!");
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
