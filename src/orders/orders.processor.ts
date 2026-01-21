/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Ticket } from '../tickets/ticket.entity';
import { TicketType } from 'src/tickets/ticket-type.entity';
import { EventsGateway } from '../events/events.gateway';

@Processor('ticket-queue')
export class OrdersProcessor extends WorkerHost {
  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,
    private dataSource: DataSource,
    private eventsGateway: EventsGateway,
  ) {
    super();
  }

  // NOTE: The job data now expects { ticketTypeId, eventId, userId }
  async process(job: Job<{ ticketTypeId: number; eventId: number; userId: string }>): Promise<any> {
    const { ticketTypeId, eventId, userId } = job.data;
    console.log(`Processing Order for User ${userId}, Type: ${ticketTypeId}...`);

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Lock the SPECIFIC TICKET TYPE (VIP, General, etc.)
      // We don't lock the whole event anymore. This is more efficient.
      const ticketType = await queryRunner.manager.findOne(TicketType, {
        where: { id: ticketTypeId },
        lock: { mode: 'pessimistic_write' }, 
      });

      if (!ticketType) {
        throw new Error('Ticket Type not found');
      }

      // 2. Check Availability
      if (ticketType.seatsSold >= ticketType.totalSeats) {
        throw new Error('SOLD OUT');
      }

      // 3. Create the Ticket Receipt
      const ticket = new Ticket();
      ticket.userId = userId;
      ticket.eventId = eventId;
      ticket.ticketTypeId = ticketTypeId; // <--- Record the type

      await queryRunner.manager.save(Ticket, ticket);

      // 4. Update Inventory (Increment Sold Count)
      ticketType.seatsSold += 1;
      await queryRunner.manager.save(TicketType, ticketType);

      // 5. Commit Transaction
      await queryRunner.commitTransaction();
      
      console.log(`SUCCESS: Ticket ${ticket.id} (Type: ${ticketType.name}) sold.`);
      
      // 6. Broadcast Update
      // We send the specific type ID so the frontend knows WHICH button to update
      this.eventsGateway.notifyClients({
        ticketTypeId: ticketTypeId, 
        newSold: ticketType.seatsSold,
        total: ticketType.totalSeats
      });

    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.error(`FAILED: ${error.message}`);
    } finally {
      await queryRunner.release();
    }
  }
}