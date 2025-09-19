import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../../commons/base-service';
import { Organograma } from './organogramas.entity';

@Injectable()
export class OrganogramasService extends BaseService<Organograma> {
  constructor(
    @InjectRepository(Organograma)
    private readonly repo: Repository<Organograma>,
  ) {
    super(repo);
  }
}