import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TotvsRequestService {
    protected readonly api = {
        baseUrl: process.env.TOTVS_URL,
        login: process.env.TOTVS_LOGIN,
        senha: process.env.TOTVS_SENHA,
        environmentName: process.env.TOTVS_ENVIRONMENT_NAME
    };

    constructor(protected readonly http: HttpService) { }

    async httpPost<HttpResponse>(path: string, payload?: any, timeout?: number, data?: any): Promise<HttpResponse> {
        Logger.log(`http request ${path}`);

        let defaultData = {
            Codigo: '',
            ...payload,
        };
        let body = {
            AutheticationToken: {
                Username: this.api.login,
                Password: this.api.senha,
                EnvironmentName: this.api.environmentName,
            },
            Data: data ?? defaultData
        };
        try {
            const response = await firstValueFrom<AxiosResponse<HttpResponse>>(this.http.post(this.api.baseUrl + '/' + path, body, {
                timeout: timeout ?? 1200000
            }));

            return response.data;
        } catch (error) {
            this.handleAxiosError(path, error);
        }
    }

    async httpGet<HttpResponse>(pathOrUrl: string, inicio?: Date, fim?: Date): Promise<HttpResponse> {
        const hash = process.env.INTEGRACAO_TOTVS_HASH;
        if (!hash) {
            throw new Error('Variável de ambiente INTEGRACAO_TOTVS_HASH não definida');
        }

        const format = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

        const isFullUrl = /^https?:\/\//i.test(pathOrUrl);
        const base = isFullUrl ? pathOrUrl.replace(/\/$/, '') : (this.api.baseUrl + '/' + pathOrUrl).replace(/\/$/, '');
        let url = `${base}?hash=${encodeURIComponent(hash)}`;
        if (inicio && fim) {
            const inicioStr = format(inicio);
            const fimStr = format(fim);
            url += `&inicio=${encodeURIComponent(inicioStr)}&fim=${encodeURIComponent(fimStr)}`;
        }

        Logger.log(`http get ${url}`);
        try {
            const response = await firstValueFrom<AxiosResponse<HttpResponse>>(this.http.get(url));
            return response.data;
        } catch (error) {
            this.handleAxiosError(url, error as AxiosError);
        }
    }

    /**
     * Faz GET com hash e intervalo de datas (inicio/fim) como query params.
     * - pathOrUrl: pode ser caminho relativo (anexado ao baseUrl) ou URL completa (https://...).
     * - Se inicio/fim não informados, usa a data atual (mesmo dia) no formato yyyy-M-d.
     */
    // httpGetWithHash foi incorporado ao httpGet padrão

    private handleAxiosError(path: string, error: AxiosError) {
        Logger.error(JSON.stringify({
            on: 'TotvsRequest',
            url: error.request._currentUrl,
            message: error.message,
            response: {
                status: error.response?.status,
                data: error.response?.data
            }
        }), path);

        throw new Error('TotvsRequest.' + path);
    }
}
