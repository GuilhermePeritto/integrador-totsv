import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoAquisicao } from './tipo-aquisicao.entity';
import { TipoAquisicaoService } from './tipo-aquisicao.service';
import { TipoAquisicaoController } from './tipo-aquisicao.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TipoAquisicao])],
  providers: [TipoAquisicaoService],
  exports: [TipoAquisicaoService],
  controllers: [TipoAquisicaoController],
})
export class TipoAquisicaoModule {}
