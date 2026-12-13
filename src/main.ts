import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './todo/filters/http-exception/http-exception.filter';
import { TodoValidationPipe } from './todo/pipe/validation/validation.pipe';
 

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(TodoValidationPipe);
  app.useGlobalFilters(new HttpExceptionFilter());

  await app.listen(3000);
}

bootstrap();