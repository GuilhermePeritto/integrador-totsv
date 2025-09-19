import { Controller } from '@nestjs/common';
import { Responsavel } from './responsavel.entity';
import { ResponsavelService } from './responsavel.service';
import { BaseController } from '../../../../../commons/base-controller';

@Controller('responsaveis')
export class ResponsavelController extends BaseController<Responsavel> {
  constructor(private readonly service: ResponsavelService) {
    super(service, Responsavel);
  }
}
