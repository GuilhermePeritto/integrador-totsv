import { Injectable } from '@nestjs/common';
import { BaseService } from '../../../../../commons/base-service';
import { Patrimonio } from './patrimonios.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class PatrimoniosService extends BaseService<Patrimonio> {
  constructor(
    @InjectRepository(Patrimonio)
    private readonly repo: Repository<Patrimonio>,
  ) {
    super(repo);
  }
}
