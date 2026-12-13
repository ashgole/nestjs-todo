import { ValidationPipe } from '@nestjs/common';

export const TodoValidationPipe = new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
});