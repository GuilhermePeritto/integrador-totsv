import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../../../commons/base-service';
import { NotaFiscal } from './nota-fiscal.entity';

@Injectable()
export class NotaFiscalService extends BaseService<NotaFiscal> {
  constructor(
    @InjectRepository(NotaFiscal)
    private readonly repo: Repository<NotaFiscal>,
  ) {
    super(repo);
  }
}