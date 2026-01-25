import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. ADD THIS LINE
  // This tells the server: "Allow websites to talk to me"
  app.enableCors();

  await app.listen(3001, '0.0.0.0');
}
bootstrap();
