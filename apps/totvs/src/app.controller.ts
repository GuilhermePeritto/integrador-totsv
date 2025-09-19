import { Controller, Get } from '@nestjs/common';

@Controller('')
export class AppController {
  @Get('/application/health')
  async ok() {
    return 'OK';
  }
}
