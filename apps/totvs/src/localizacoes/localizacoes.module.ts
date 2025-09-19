import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TotvsRequestModule } from '../request/request.module';
import { TotvsLocalizacoesService } from './localizacoes.service';
import { LocalizacoesService } from '../patrimonio/localizacoes/localizacoes.service';
import { ErrosService } from '../erros/erros.service';
import { Localizacao } from '../patrimonio/localizacoes/localizacoes.entity';

@Module({
  imports: [
    TotvsRequestModule,
    TypeOrmModule.forFeature([Localizacao])
  ],
  providers: [TotvsLocalizacoesService, LocalizacoesService, ErrosService],
  exports: [TotvsLocalizacoesService],
})
export class TotvsLocalizacoesModule {}


