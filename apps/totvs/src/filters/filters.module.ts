import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { ValidationErrorFilter } from './validation-error.filter';

@Module({
  providers: [
    // TODO: Descorir porque a aplicação para quando o erro é lançado
    // {
    //   provide: APP_FILTER,
    //   useClass: ValidationErrorFilter,
    // },
  ],
})
export class FiltersModule {}
