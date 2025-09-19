import { Controller } from '@nestjs/common';
import { EstadoConservacao } from './estado-conservacao.entity';
import { EstadoConservacaoService } from './estado-conservacao.service';
import { BaseController } from '../../../../../commons/base-controller';

@Controller('estados-conservacao')
export class EstadoConservacaoController extends BaseController<EstadoConservacao> {
  constructor(private readonly service: EstadoConservacaoService) {
    super(service, EstadoConservacao);
  }
}
