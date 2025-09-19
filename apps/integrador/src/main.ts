import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule } from '@nestjs/swagger';

console.log('Iniciando app: INTEGRADOR');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  let prefix = '';

  if (process.env.NODE_ENV === 'production') {
    prefix = '/integrador';
    app.setGlobalPrefix(prefix, { exclude: ['hc'] });
  } else {
    app.enableCors();
  }

  SwaggerModule.setup(prefix + '/docs', app, undefined, {
    swaggerUrl: prefix + '/public/openapi.json',
    customSiteTitle: 'Atualiza Sistemas',
  });

  await app.listen(3000);
}
bootstrap();
