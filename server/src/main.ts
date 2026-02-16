import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api');

    app.enableCors({
        origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
        credentials: true,
    });

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );

    const port = process.env.PORT || 5000;
    await app.listen(port);

    console.log(`
  ╔═══════════════════════════════════════════════════╗
  ║     EONVERSE Scheduling — NestJS API Server       ║
  ║     AI-Powered Movie Production Management        ║
  ╠═══════════════════════════════════════════════════╣
  ║  Running on: http://localhost:${port}                ║
  ║  Environment: ${(process.env.NODE_ENV || 'development').padEnd(33)}║
  ║  Database: PostgreSQL (Prisma)                    ║
  ╚═══════════════════════════════════════════════════╝
  `);
}

bootstrap();
