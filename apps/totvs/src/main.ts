import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { TotvsModule } from './totvs.module';
import { SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

console.log('Iniciando app: TOTVS');

async function bootstrap() {
  const app = await NestFactory.create(TotvsModule);
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  let prefix = '';

  if (process.env.NODE_ENV === 'production') {
    prefix = '/totvs';
    app.setGlobalPrefix('totvs', { exclude: ['hc'] });
  } else {
    app.enableCors();
  }

  SwaggerModule.setup(prefix + '/docs', app, undefined, {
    swaggerUrl: prefix + '/public/openapi.json',
    customSiteTitle: 'Atualiza Sistemas',
  });

  await app.listen(Number(process.env.PORT) || 3001);
}

bootstrap();
