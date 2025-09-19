import { Module } from '@nestjs/common';
import { TotvsRequestModule } from '../request/request.module';
import { ErrosService } from './erros.service';

@Module({
  providers: [ErrosService],
  imports: [TotvsRequestModule],
  exports: [ErrosService],
})
export class ErrosModule { }
