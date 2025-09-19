import { Controller } from '@nestjs/common';
import { Localizacao } from './localizacoes.entity';
import { LocalizacoesService } from './localizacoes.service';
import { BaseController } from '../../../../../commons/base-controller';

@Controller('localizacoes')
export class LocalizacoesController extends BaseController<Localizacao> {
  constructor(private readonly service: LocalizacoesService) {
    super(service, Localizacao);
  }
}
