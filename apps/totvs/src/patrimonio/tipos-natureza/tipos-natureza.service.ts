import { Injectable } from '@nestjs/common';
import { BaseService } from '../../../../../commons/base-service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposNatureza } from './tipos-natureza.entity';

@Injectable()
export class TiposNaturezaService extends BaseService<TiposNatureza> {
  constructor(
    @InjectRepository(TiposNatureza)
    private readonly repo: Repository<TiposNatureza>,
  ) {
    super(repo);
  }
}
