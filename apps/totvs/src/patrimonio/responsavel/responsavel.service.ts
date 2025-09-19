import { Injectable } from '@nestjs/common';
import { Responsavel } from './responsavel.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';

@Injectable()
export class ResponsavelService extends BaseService<Responsavel> {
  constructor(
    @InjectRepository(Responsavel)
    private readonly repo: Repository<Responsavel>,
  ) {
    super(repo);
  }
}
