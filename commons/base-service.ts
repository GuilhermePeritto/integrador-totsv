import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
    Repository,
    EntitySchema,
    DeepPartial,
    FindOptionsWhere,
} from 'typeorm';
import { BaseEntity } from './base-entity';
import { randomUUID } from 'crypto';

@Injectable()
export abstract class BaseService<T> {
    private readonly databaseId = Number(
        process.env.PATRIMONIO_DEFAULT_DATABASE_ID,
    );

    constructor(
        @InjectRepository(EntitySchema<T>)
        private readonly repository: Repository<T>,
    ) { }

    async criar(
        payload: DeepPartial<T>,
        lastSavedByIntegration = true,
        setDefaultColumns = true,
    ) {
        await this.setDatabase();

        const data: Partial<BaseEntity> = payload as any;

        data.created = new Date();
        data.created_by = String(process.env.PATRIMONIO_DEFAULT_CREATED_BY);
        data.database_id = Number(process.env.PATRIMONIO_DEFAULT_DATABASE_ID);

        if (setDefaultColumns) {
            data.uuid = randomUUID();
            data.deleted = false;
            data.last_saved_by_integration = lastSavedByIntegration;
        }

        return this.repository.save({ ...payload, ...data });
    }

    async criarMuitos(payload: DeepPartial<T[]>) {
        await this.setDatabase();

        // define os valores padrões
        payload.forEach((data: Partial<BaseEntity>) => {
            data.uuid = randomUUID();
            data.last_saved_by_integration = true;
            data.deleted = false;
            data.created = new Date();
            data.created_by = String(process.env.PATRIMONIO_DEFAULT_CREATED_BY);
            data.database_id = Number(process.env.PATRIMONIO_DEFAULT_DATABASE_ID);
        });

        return this.repository.save(payload);
    }

    async recuperarPorId(id: number) {
        const record = await this.repository.findOneBy({
            id: id,
            database_id: this.databaseId,
        } as any);

        if (!record) {
            throw new NotFoundException('Registro não encontrado');
        }

        return record;
    }

    async atualizar(id: number, payload: DeepPartial<T>, lastSavedByIntegration = true) {
        await this.setDatabase();
        const entity = await this.recuperarPorId(id);

        const data: Partial<BaseEntity> = payload as any;
        data.last_saved_by_integration = lastSavedByIntegration;
        data.updated = new Date();
        data.updated_by = String(process.env.PATRIMONIO_DEFAULT_CREATED_BY);

        return this.repository.save({ ...entity, ...data, ...payload });
    }

    async atualizarMuitos(payload: DeepPartial<T[]>) {
        await this.setDatabase();

        // define os valores padrões
        payload.forEach((data: Partial<BaseEntity>) => {
            data.last_saved_by_integration = true;
            data.updated = new Date();
            data.updated_by = String(process.env.PATRIMONIO_DEFAULT_CREATED_BY);
        });

        return this.repository.save(payload);
    }

    async recuperar(params: Partial<T>) {
        return this.repository.findOneBy({
            ...params,
            database_id: this.databaseId,
        } as any);
    }

    public async listar(
        where?: FindOptionsWhere<T>[] | FindOptionsWhere<T>,
        options?: any,
    ): Promise<T[]> {
        return this.repository.find({
            where: {
                ...where,
                database_id: this.databaseId,
            },
            relations: options?.relations,
        } as any);
    }

    async deletar(id: number) {
        await this.setDatabase();

        const entity = await this.recuperarPorId(id);
        const data: Partial<BaseEntity> = {
            deleted: true,
            updated: new Date(),
            updated_by: String(process.env.PATRIMONIO_DEFAULT_CREATED_BY),
        };

        await this.repository.save({ ...entity, ...data });

        return true;
    }

    private async setDatabase() {
        await this.repository.query(`SET var.database = ${this.databaseId}`);
    }
}
