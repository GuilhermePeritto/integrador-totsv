import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TotvsRequestService } from './request.service';
import { PatrimonioRequestService } from './patrimonio-request.service';

@Module({
  providers: [TotvsRequestService, PatrimonioRequestService],
  imports: [HttpModule],
  exports: [TotvsRequestService, PatrimonioRequestService],
})
export class TotvsRequestModule {}
