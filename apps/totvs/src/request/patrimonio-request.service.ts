import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { AxiosError, AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PatrimonioRequestService {
    protected readonly api = {
        baseUrl: process.env.PATRIMONIO_URL,
        token: process.env.PATRIMONIO_DEFAULT_TOKEN
    };

    constructor(protected readonly http: HttpService) { }

    async httpPost<HttpResponse>(path: string, body: any, timeout?: number): Promise<HttpResponse> {
        try {
            const response = await firstValueFrom<AxiosResponse<HttpResponse>>(
                this.http.post(this.api.baseUrl + '/' + path, {
                    ...body
                }, {
                    timeout: timeout ?? 60 * 1000,
                    headers: {
                        'X-Auth-Token': this.api.token
                    }
                })
            );

            //@ts-ignore
            return response.data.content;
        } catch (error) {
            this.handleAxiosError(path, error);
        }
    }

    async httpGet<HttpResponse>(path: string, body?: any, timeout?: number): Promise<HttpResponse> {
        try {
            const config: any = {
                timeout: timeout ?? 60 * 1000,
                headers: {
                    'X-Auth-Token': this.api.token
                }
            };

            // Se body for fornecido, adicionar ao config
            if (body) {
                config.data = body;
            }

            const response = await firstValueFrom<AxiosResponse<HttpResponse>>(
                this.http.get(this.api.baseUrl + '/' + path, config)
            );

            return response.data;
        } catch (error) {
            this.handleAxiosError(path, error);
        }
    }

    async buscarRegistrosExistentes<HttpResponse>(path: string, integracaoIds: string[], timeout?: number): Promise<HttpResponse> {
        return this.httpGet<HttpResponse>(path, { integracaoIds }, timeout);
    }

    private handleAxiosError(path: string, error: AxiosError) {
        Logger.error(JSON.stringify({
            on: 'Patrimonio',
            url: error.request._currentUrl,
            message: error.message,
            response: {
                status: error.response?.status,
                data: error.response?.data
            }
        }), path);
        
        //@ts-ignore
        let message = error.response?.data?.message ?? 'Erro desconhecido';
        throw new Error(message);
    }
}
