import { Injectable } from '@nestjs/common';
import { BaseService } from '../../../../../commons/base-service';
import { Produto } from './produtos.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProdutosService extends BaseService<Produto> {
  constructor(
    @InjectRepository(Produto)
    private readonly repo: Repository<Produto>,
  ) {
    super(repo);
  }
}
