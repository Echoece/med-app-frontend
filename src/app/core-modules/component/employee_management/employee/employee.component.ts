import { Component, OnDestroy, OnInit } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { MultiSelect } from 'primeng/multiselect';
import { ProgressBar } from 'primeng/progressbar';
import { Select } from 'primeng/select';
import { Slider } from 'primeng/slider';
import { TableModule } from 'primeng/table';
import { Tag } from 'primeng/tag';
import { Subject } from 'rxjs';

@Component({
    selector: 'app-employee',
    imports: [ButtonDirective, CurrencyPipe, DatePipe, IconField, InputIcon, InputText, MultiSelect, ProgressBar, Select, Slider, TableModule, Tag],
    templateUrl: './employee.component.html',
    styleUrl: './employee.component.scss'
})
export class EmployeeComponent implements OnInit, OnDestroy {
    private destroy$ = new Subject<void>();

    employeeList: EmployeeData[] =[];

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    ngOnInit(): void {
        this.employeeList = [
            {
                "address": "dhaka",
                "phoneNumber": "09874",
                "gender": "male",
                "nid": "7658",
                "userEmail": "tamanna@gmail.com",
                "id": 4,
                "designation": "employee",
                "salary": 450.0,
                "userId": 13,
                "age": 22
            }
        ];
    }
}



interface EmployeeData{
    id?: number | null;
    userEmail?: string | null;
    address?: string | null;
    phoneNumber?: string | null;
    gender?: string | null;
    nid?: string | null;
    designation?: string | null;
    salary?: number | null;
    userId?: number | null;
    age?: number | null;

}
