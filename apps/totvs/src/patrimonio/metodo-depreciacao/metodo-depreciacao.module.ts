import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetodoDepreciacao } from './metodo-depreciacao.entity';
import { MetodoDepreciacaoService } from './metodo-depreciacao.service';

@Module({
  imports: [TypeOrmModule.forFeature([MetodoDepreciacao])],
  providers: [MetodoDepreciacaoService],
  exports: [MetodoDepreciacaoService]
})
export class MetodoDepreciacaoModule { }
