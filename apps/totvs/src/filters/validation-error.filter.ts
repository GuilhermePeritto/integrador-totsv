import { Catch, BadRequestException, ExceptionFilter } from '@nestjs/common';
import { ValidationError } from 'class-validator';

@Catch(Array<ValidationError>)
export class ValidationErrorFilter implements ExceptionFilter {
  catch(exception: Array<ValidationError>) {
    throw new BadRequestException(exception);
  }
}
