import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './orders.dto';
import { ClerkAuthGuard } from '../auth/clerk-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UseGuards(ClerkAuthGuard) // <--- 1. The Bouncer stands here
  async placeOrder(
    @Body() body: CreateOrderDto,
    @CurrentUser() user: any, // <--- 2. We extract the SAFE user
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    console.log('🔒 Authenticated User:', user.id);
    // 3. Overwrite the Body's userId with the Verified User ID
    // Even if the hacker sent "admin_id", we ignore it and use the token's ID
    const safeOrderData = {
      ...body,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      userId: user.id,
    };

    return this.ordersService.placeOrder(safeOrderData);
  }
}
