import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../../commons/base-service';
import { ConfiguracaoOrganograma } from './configuracoes-organogramas.entity';

@Injectable()
export class ConfiguracoesOrganogramasService extends BaseService<ConfiguracaoOrganograma> {
  constructor(
    @InjectRepository(ConfiguracaoOrganograma)
    private readonly repo: Repository<ConfiguracaoOrganograma>,
  ) {
    super(repo);
  }
}