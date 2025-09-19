import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TotvsRequestModule } from '../request/request.module';
import { TotvsPatrimoniosService } from './patrimonios.service';
import { PatrimoniosService } from '../patrimonio/patrimonios/patrimonios.service';
import { ErrosService } from '../erros/erros.service';
import { Patrimonio } from '../patrimonio/patrimonios/patrimonios.entity';

@Module({
  imports: [
    TotvsRequestModule,
    TypeOrmModule.forFeature([Patrimonio])
  ],
  providers: [TotvsPatrimoniosService, PatrimoniosService, ErrosService],
  exports: [TotvsPatrimoniosService],
})
export class TotvsPatrimoniosModule {}


