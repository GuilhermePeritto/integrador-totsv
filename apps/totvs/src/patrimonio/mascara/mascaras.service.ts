import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { Mascara } from './mascaras.entity';

@Injectable()
export class MascarasService extends BaseService<Mascara> {
  constructor(
    @InjectRepository(Mascara)
    private readonly repo: Repository<Mascara>,
  ) {
    super(repo);
  }
}