import { Injectable } from '@angular/core';
import { GenericCrudService } from '../generic-crud.service';
import { AttendanceResponse, Employee } from '../../model/employee_management/attendance.model';
import { BehaviorSubject, tap } from 'rxjs';
import { map } from 'rxjs/operators';
import { Page } from '../../model/ApiResponse/ApiResponse';


@Injectable({
    providedIn: 'root'
})
export class EmployeeService extends GenericCrudService<Employee>{
    private readonly employeeUrl = 'employees';

    private employeeSub = new BehaviorSubject<Employee[]>([]);
    public employeeList$ = this.employeeSub.asObservable();

    public getAllEmployee(){
        return this.getAll(`${this.employeeUrl}`)
            .pipe(
                map(response => {
                    if (response.paginated) {
                        const page = response.data as Page<Employee>;
                        return page.content;
                    } else
                        return response.data as Employee[];
                }),
                tap(response => this.employeeSub.next(response))
            );
    }

    refreshEmployeeList(){
        this.getAllEmployee().subscribe({
            error: (err) => console.log('failed to load employees', err)
        })
    }

    createEmployee(employee: Employee){
        return this.create('admin/create-with-employee', employee);
    }
}

