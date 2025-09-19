import { Controller } from '@nestjs/common';
import { TipoAquisicaoService } from './tipo-aquisicao.service';
import { TipoAquisicao } from './tipo-aquisicao.entity';
import { BaseController } from '../../../../../commons/base-controller';

@Controller('tipos-aquisicao')
export class TipoAquisicaoController extends BaseController<TipoAquisicao> {
  constructor(private readonly service: TipoAquisicaoService) {
    super(service);
  }
}
