import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TotvsResponsaveisService } from './responsaveis.service';
import { TotvsRequestModule } from '../request/request.module';
import { ResponsavelService } from '../patrimonio/responsavel/responsavel.service';
import { ErrosService } from '../erros/erros.service';
import { Responsavel } from '../patrimonio/responsavel/responsavel.entity';

@Module({
  imports: [
    TotvsRequestModule,
    TypeOrmModule.forFeature([Responsavel])
  ],
  providers: [TotvsResponsaveisService, ResponsavelService, ErrosService],
  exports: [TotvsResponsaveisService],
})
export class TotvsResponsaveisModule {}


