import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { Localizacao } from './localizacoes.entity';

@Injectable()
export class LocalizacoesService extends BaseService<Localizacao> {
  constructor(
    @InjectRepository(Localizacao)
    private readonly repo: Repository<Localizacao>,
  ) {
    super(repo);
  }
}
