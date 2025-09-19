import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { EstadoConservacao } from './estado-conservacao.entity';

@Injectable()
export class EstadoConservacaoService extends BaseService<EstadoConservacao> {
  constructor(
    @InjectRepository(EstadoConservacao)
    private readonly repo: Repository<EstadoConservacao>,
  ) {
    super(repo);
  }
}
