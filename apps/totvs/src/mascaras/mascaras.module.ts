import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TotvsRequestModule } from '../request/request.module';
import { TotvsMascarasService } from './mascaras.service';
import { MascarasService } from '../patrimonio/mascara/mascaras.service';
import { Mascara } from '../patrimonio/mascara/mascaras.entity';
import { ErrosService } from '../erros/erros.service';

@Module({
  imports: [
    TotvsRequestModule,
    TypeOrmModule.forFeature([Mascara])
  ],
  providers: [TotvsMascarasService, MascarasService, ErrosService],
  exports: [TotvsMascarasService],
})
export class TotvsMascarasModule {}


