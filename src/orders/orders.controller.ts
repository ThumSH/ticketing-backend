import { Controller, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './orders.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async placeOrder(@Body() body: CreateOrderDto) {
    console.log('📥 Controller Received:', body);
    return this.ordersService.placeOrder(body);
  }
}
