import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    if (req.headers['x-api-key'] != process.env.API_KEY) {
      throw new UnauthorizedException('Envie um x-api-key válido', {
        description: 'Não autorizado',
      });
    }

    next();
  }
}
