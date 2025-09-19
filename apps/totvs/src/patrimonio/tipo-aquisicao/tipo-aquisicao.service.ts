import { Injectable } from '@nestjs/common';
import { BaseService } from '../../../../../commons/base-service';
import { TipoAquisicao } from './tipo-aquisicao.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TipoAquisicaoService extends BaseService<TipoAquisicao> {
  constructor(
    @InjectRepository(TipoAquisicao)
    private readonly repo: Repository<TipoAquisicao>,
  ) {
    super(repo);
  }
}
