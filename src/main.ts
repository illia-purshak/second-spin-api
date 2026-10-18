import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe.js';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '@app/app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Accept',
  });
  app.useGlobalPipes(
new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
