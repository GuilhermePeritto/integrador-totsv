import { Injectable } from '@nestjs/common';
import { ProdutoCaracteristica } from './produtos-caracteristicas.entity';
import { BaseService } from '../../../../../commons/base-service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProdutosCaracteristicasService extends BaseService<ProdutoCaracteristica> {
  constructor(
    @InjectRepository(ProdutoCaracteristica)
    private readonly repo: Repository<ProdutoCaracteristica>,
  ) {
    super(repo);
  }
}
