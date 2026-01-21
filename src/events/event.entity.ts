import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Ticket } from 'src/tickets/ticket.entity';
import { TicketType } from 'src/tickets/ticket-type.entity';

@Entity()
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  date: Date;

  @Column()
  venue: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => TicketType, (type) => type.event)
  ticketTypes: TicketType[];

  @OneToMany(() => Ticket, (ticket) => ticket.event)
  tickets: Ticket[];
}
