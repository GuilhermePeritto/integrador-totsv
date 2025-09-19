import { Module } from '@nestjs/common';
import { EstadoConservacao } from './estado-conservacao.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstadoConservacaoService } from './estado-conservacao.service';
import { EstadoConservacaoController } from './estado-conservacao.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EstadoConservacao])],
  providers: [EstadoConservacaoService],
  exports: [EstadoConservacaoService],
  controllers: [EstadoConservacaoController],
})
export class EstadoConservacaoModule {}
