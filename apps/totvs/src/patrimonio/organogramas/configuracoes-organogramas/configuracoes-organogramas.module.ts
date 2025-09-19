import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfiguracaoOrganograma } from './configuracoes-organogramas.entity';
import { ConfiguracoesOrganogramasService } from './configuracoes-organogramas.service';

@Module({
  imports: [TypeOrmModule.forFeature([ConfiguracaoOrganograma])],
  providers: [ConfiguracoesOrganogramasService],
  exports: [ConfiguracoesOrganogramasService]
})
export class ConfiguracoesOrganogramaModule { }