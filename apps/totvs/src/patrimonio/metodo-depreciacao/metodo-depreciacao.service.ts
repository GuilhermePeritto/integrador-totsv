import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { MetodoDepreciacao } from './metodo-depreciacao.entity';

@Injectable()
export class MetodoDepreciacaoService extends BaseService<MetodoDepreciacao> {
  constructor(
    @InjectRepository(MetodoDepreciacao)
    private readonly repo: Repository<MetodoDepreciacao>,
  ) {
    super(repo);
  }
}