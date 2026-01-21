import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Event } from 'src/events/event.entity';

@Entity()
export class TicketType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string; // e.g., "VIP", "General Standing"

  @Column()
  price: number; // e.g., 5000

  @Column()
  totalSeats: number; // e.g., 100

  // We track sold seats here instead of "availableSeats"
  // It's safer to count up than count down in concurrent systems
  @Column({ default: 0 })
  seatsSold: number;

  // RELATIONS: Many Types belong to One Event
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
  @ManyToOne(() => Event, (event) => event.ticketTypes)
  @JoinColumn({ name: 'eventId' })
  event: Event;
}
