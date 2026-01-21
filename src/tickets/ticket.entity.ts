import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Event } from 'src/events/event.entity';
import { TicketType } from './ticket-type.entity';

@Entity()
export class Ticket {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: string;

  @Column()
  eventId: number;

  @Column()
  ticketTypeId: number;

  @CreateDateColumn()
  createdAt: Date; // Timestamp of purchase

  // RELATIONS: Many Tickets belong to One Event
  @ManyToOne(() => Event, (event) => event.tickets)
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @ManyToOne(() => TicketType)
  @JoinColumn({ name: 'ticketTypeId' })
  ticketType: TicketType;
}
