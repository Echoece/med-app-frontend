import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../../environment/environment';
import { Observable } from 'rxjs';

/**
 *  Api service let us make http calls,
 *
 *  -> It will add the baseUrl and version automatically, we just need to specify the
 *     endpoints. For example: we can specify baseUrl : http://localhost:5000/ and urlVersion: api/v1 in environment file.
 *     we can then call the get method with url: user, it will build the url as http://localhost:5000/api/v1/user.
 *
 *  -> we can configure the base url to different one as well using the skipBaseUrl boolean variable, for example:
 *     we can pass url: https://dev.supercards.ca/cards and skipBaseUrl: true.
 *
 *  -> we can pass http params and headers as well.
 *
 *  -> error are not handled here, Http interceptor is used to handle errors and prepare an error message.
 * */
@Injectable({ providedIn: 'root' })
export class ApiService {
    private baseUrl = environment.baseUrl + environment.urlVersion;
    constructor(private http: HttpClient) {}

    get<T>(url: string, params?: HttpParams, headers?: HttpHeaders, skipBaseUrl?: boolean ): Observable<T> {
        return this.http.get<T>(this.buildUrl(url, skipBaseUrl), { params, headers });
    }

    post<T>(url: string, body: any,  params?: HttpParams, headers?: HttpHeaders,  skipBaseUrl?: boolean): Observable<T> {
        return this.http.post<T>(this.buildUrl(url, skipBaseUrl), body, { params, headers });
    }

    put<T>(url: string, body: any, params?: HttpParams,  headers?: HttpHeaders , skipBaseUrl?: boolean): Observable<T> {
        return this.http.put<T>(this.buildUrl(url, skipBaseUrl), body, { params, headers });
    }

    patch<T>(url: string, body: any,  params?: HttpParams, headers?: HttpHeaders, skipBaseUrl?: boolean): Observable<T> {
        return this.http.patch<T>(this.buildUrl(url, skipBaseUrl), body, { params, headers });
    }

    delete<T>(url: string,  params?: HttpParams, headers?: HttpHeaders, skipBaseUrl?: boolean): Observable<T> {
        return this.http.delete<T>(this.buildUrl(url, skipBaseUrl), { params, headers });
    }

    private buildUrl(url: string, skipBaseUrl?:boolean) :string {
        if (skipBaseUrl)
            return url;

        return `${this.baseUrl}${url}`;
    }

    // Centralized headers, e.g., for authorization tokens or any custom tokens
    private getDefaultHeaders(): HttpHeaders {
        let headers = new HttpHeaders();
        // Add any default headers here
        // headers = headers.set('Authorization', `Bearer ${yourToken}`);
        return headers;
    }

}
