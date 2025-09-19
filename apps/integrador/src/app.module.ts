import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

console.log(join(__dirname, '/public'));

let prefix = '';

if (process.env.NODE_ENV === 'production') {
  prefix = '/integrador';
}
@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '/public'),
      serveRoot: prefix + '/public',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
