import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TodoValidationPipe } from './todo/pipes/validation.pipe';
import { HttpExceptionFilter } from './todo/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(TodoValidationPipe);
  app.useGlobalFilters(new HttpExceptionFilter());

  await app.listen(3000);
}

bootstrap();