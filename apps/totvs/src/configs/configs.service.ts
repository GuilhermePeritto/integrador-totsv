import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigsService {
    public get() {
        return {
            integraResponsaveis: this.integraResponsaveis()
        }
    }

    private integraResponsaveis() {
        return process.env.PATRIMONIO_DEFAULT_DATABASE_ID == '-1';
    }
}