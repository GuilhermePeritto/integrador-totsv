import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { TipoBem } from './tipo-bem.entity';

@Injectable()
export class TipoBemService extends BaseService<TipoBem> {
  constructor(
    @InjectRepository(TipoBem)
    private readonly repo: Repository<TipoBem>,
  ) {
    super(repo);
  }
}