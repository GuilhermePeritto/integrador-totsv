import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Localizacao } from './localizacoes.entity';
import { LocalizacoesService } from './localizacoes.service';
import { LocalizacoesController } from './localizacoes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Localizacao])],
  providers: [LocalizacoesService],
  exports: [LocalizacoesService],
  controllers: [LocalizacoesController],
})
export class LocalizacoesModule {}
