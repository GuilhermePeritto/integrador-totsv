import {
  BadRequestException,
  Body,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BaseService } from './base-service';
import { validateOrReject } from 'class-validator';
import { plainToClass } from 'class-transformer';

export abstract class BaseController<T> {
  constructor(
    private readonly servico: BaseService<T>,
    private readonly model?,
  ) {}

  @Post()
  @HttpCode(201)
  async criar(@Body() data: T) {
    try {
      await validateOrReject(plainToClass(this.model, data));
    } catch (error) {
      throw new BadRequestException(error);
    }
    return this.servico.criar(data, false);
  }

  @Get()
  async listar(@Query() query) {
    return this.servico.listar(query);
  }

  @Get('/:id')
  async recuperar(@Param('id') id) {
    return this.servico.recuperarPorId(id);
  }

  @Patch('/:id')
  async alterar(@Param('id') id, @Body() data: T) {
    return this.servico.atualizar(id, data, false);
  }

  @Delete('/:id')
  @HttpCode(204)
  async deletar(@Param('id') id) {
    await this.servico.deletar(id);
  }
}
