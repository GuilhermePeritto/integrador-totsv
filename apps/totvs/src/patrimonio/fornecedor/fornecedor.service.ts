import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { Fornecedor } from './fornecedor.entity';

@Injectable()
export class FornecedorService extends BaseService<Fornecedor> {
    constructor(
        @InjectRepository(Fornecedor)
        private readonly repo: Repository<Fornecedor>,
    ) {
        super(repo);
    }
}