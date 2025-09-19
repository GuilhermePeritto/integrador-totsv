import { Controller } from '@nestjs/common';
import { PatrimoniosService } from './patrimonios.service';
import { Patrimonio } from './patrimonios.entity';
import { BaseController } from '../../../../../commons/base-controller';

@Controller('patrimonios')
export class PatrimoniosController extends BaseController<Patrimonio> {
  constructor(private readonly service: PatrimoniosService) {
    super(service, Patrimonio);
  }
}
