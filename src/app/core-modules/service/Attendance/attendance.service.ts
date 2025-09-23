import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { GenericCrudService } from '../generic-crud.service';
import { AttendanceResponse } from '../../model/employee_management/attendance.model';
import { Page } from '../../model/ApiResponse/ApiResponse';

@Injectable({ providedIn: 'root'})
export class AttendanceService extends GenericCrudService<AttendanceResponse>{
    private readonly attendanceUrl = 'attendances';

    private attendanceSub = new BehaviorSubject<AttendanceResponse[]>([]);
    public attendanceList$ = this.attendanceSub.asObservable();

    createAttendance(attendance: AttendanceResponse, params: HttpParams) {
        return this.create(`${this.attendanceUrl}/mark`, attendance, params);
    }

    getAttendanceList() {
        return this.getAll(`${this.attendanceUrl}/list`)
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
        this.getAttendanceList().subscribe({
            error: (err) => console.log('failed to load attendance', err)
        })
    }


}
