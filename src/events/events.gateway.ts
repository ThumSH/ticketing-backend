import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*', // Allow connections from anywhere (including your Next.js frontend)
  },
})
export class EventsGateway {
  @WebSocketServer()
  server: Server;

  // This function allows other parts of the app to broadcast messages
  notifyClients(payload: any) {
    this.server.emit('seats-updated', payload);
  }
}
