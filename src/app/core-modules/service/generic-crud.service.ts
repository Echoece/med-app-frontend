import { ApiService } from './api.service';
import { Observable } from 'rxjs';


export class GenericCrudService<T> {

    constructor(private http: ApiService) {
    }

    create(url: string, body: T, skipBaseUrl: boolean = false): Observable<T> {
        return this.http.post<T>(url, body, undefined, skipBaseUrl);
    }

    getAll(url: string, skipBaseUrl: boolean = false): Observable<T[]> {
        return this.http.get<T[]>(url, undefined, undefined, skipBaseUrl);
    }

    getById(url: string, id: number | string, skipBaseUrl: boolean = false): Observable<T> {
        return this.http.get<T>(`${url}/${id}`, undefined, undefined, skipBaseUrl);
    }

    update(url: string, id: number | string, body: T, skipBaseUrl: boolean = false): Observable<T> {
        return this.http.put<T>(`${url}/${id}`, body, undefined, skipBaseUrl);
    }

    partialUpdate(url: string, id: number | string, body: Partial<T>, skipBaseUrl: boolean = false): Observable<T> {
        return this.http.patch<T>(`${url}/${id}`, body, undefined, skipBaseUrl);
    }

    delete(url: string, id: number | string, skipBaseUrl: boolean = false): Observable<T> {
        return this.http.delete<T>(`${url}/${id}`, undefined, skipBaseUrl);
    }

}
