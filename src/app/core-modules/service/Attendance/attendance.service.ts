import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { GenericCrudService } from '../generic-crud.service';
import { AttendanceResponse } from '../../model/employee_management/attendance.model';
import { ApiResponse, Page } from '../../model/ApiResponse/ApiResponse';

@Injectable({ providedIn: 'root'})
export class AttendanceService extends GenericCrudService<AttendanceResponse>{
    private readonly attendanceUrl = 'attendances';

    private attendanceSub = new BehaviorSubject<AttendanceResponse[]>([]);
    public attendanceList$ = this.attendanceSub.asObservable();

    createAttendance(attendance: AttendanceResponse, params: HttpParams) {
        return this.create(`${this.attendanceUrl}/mark`, attendance, params);
    }

    getAttendanceList() {
        return this.getAll(`${this.attendanceUrl}/list-v2`)
            .pipe(
                map(response => {
                    if (response.paginated) {
                        const page = response.data as Page<AttendanceResponse>;
                        return page.content;
                    } else
                        return response.data as AttendanceResponse[];
                }),
                tap(response => this.attendanceSub.next(response))
            )
            ;
    }

    refreshAttendance(){
        this.getAttendanceList()
            .subscribe({
            error: (err) => console.log('failed to load attendance', err)
        })
    }

    updateAttendance(attendance: AttendanceResponse, id: number) {
        return this.partialUpdate(`${this.attendanceUrl}`, id, attendance)
    }

    deleteAttendance(id: number) {
        return this.delete(this.attendanceUrl, id);
    }

    deleteMultipleAttendance(ids:number[]) {
        console.log(ids);
        let params = new HttpParams();
        ids.forEach(id => {
            params = params.append('ids', id.toString()); // append each id
        });

        return this.http.delete(`${this.attendanceUrl}/batch-delete`, params );
    }


}
