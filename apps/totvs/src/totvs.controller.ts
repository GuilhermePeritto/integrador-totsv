import { Controller, Get, Res } from '@nestjs/common';
import { TotvsService } from './totvs.service';
import { Response } from 'express';

@Controller('docs')
export class TotvsController {
  constructor(private readonly totvsService: TotvsService) {}

  /**
   * Retorna a pagina html da documentação no padrão Redoc
   */
  @Get('')
  async redoc(@Res() response: Response) {
    return response.sendFile(process.cwd() + '/docs/open-api/redoc.html');
  }

  /**
   * Retorna o JSON OpenAPI 3.0.0
   */
  @Get('openapi')
  async openApi(@Res() response: Response) {
    return response.sendFile(process.cwd() + '/docs/open-api/swagger.json');
  }

  @Get('logo')
  async logo(@Res() response: Response) {
    return response.sendFile(process.cwd() + '/docs/open-api/assets/logo.png');
  }
}
