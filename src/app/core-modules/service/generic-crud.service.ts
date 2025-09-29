import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { HttpHeaders, HttpParams } from '@angular/common/http';
import { ApiResponse, Page } from '../model/ApiResponse/ApiResponse';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class GenericCrudService<T> {

    constructor(protected http: ApiService) {
    }

    create(url: string, body: T, params?:HttpParams, headers?: HttpHeaders, skipBaseUrl: boolean = false): Observable<ApiResponse<T>> {
        return this.http.post<ApiResponse<T>>(url, body, params, headers, skipBaseUrl);
    }

    getAll(url: string, params?: HttpParams, headers?:HttpHeaders, skipBaseUrl: boolean = false): Observable<ApiResponse<T[] | Page<T>>> {
        return this.http.get<ApiResponse<T[] | Page<T>>>(url, params, headers, skipBaseUrl)
    }

    getById(url: string, id: number | string,  params?: HttpParams, headers?:HttpHeaders, skipBaseUrl: boolean = false): Observable<ApiResponse<T>> {
        return this.http.get<ApiResponse<T>>(`${url}/${id}`, params, headers, skipBaseUrl);
    }

    update(url: string, id: number | string, body: T, params?:HttpParams, headers?: HttpHeaders ,skipBaseUrl: boolean = false): Observable<ApiResponse<T>> {
        return this.http.put<ApiResponse<T>>(`${url}/${id}`, body, params, headers, skipBaseUrl);
    }

    partialUpdate(url: string, id: number | string, body: Partial<T>, params?:HttpParams, headers?:HttpHeaders, skipBaseUrl: boolean = false): Observable<ApiResponse<T>> {
        return this.http.patch<ApiResponse<T>>(`${url}/${id}`, body, params, headers, skipBaseUrl);
    }

    delete(url: string, id: number | string, params?:HttpParams, headers?:HttpHeaders, skipBaseUrl: boolean = false): Observable<ApiResponse<T>> {
        return this.http.delete<ApiResponse<T>>(`${url}/${id}`, params, headers, skipBaseUrl);
    }


    // helper to extract content or data array based on pagination, will use later
    protected extractData(response: ApiResponse<T[] | Page<T>>): T[] {
        if (response.paginated && response.data && 'content' in response.data) {
            // data is Page<T>, return content array
            return (response.data as Page<T>).content;
        } else if (Array.isArray(response.data)) {
            // data is already T[]
            return response.data;
        }
        // fallback empty array
        return [];
    }

}
