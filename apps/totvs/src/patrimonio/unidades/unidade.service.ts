import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { Unidade } from './unidade.entity';

@Injectable()
export class UnidadeService extends BaseService<Unidade> {
    constructor(
        @InjectRepository(Unidade)
        private readonly repo: Repository<Unidade>,
    ) {
        super(repo);
    }
}
