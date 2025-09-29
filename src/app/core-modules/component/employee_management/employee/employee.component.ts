import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Button, ButtonDirective } from 'primeng/button';
import { Table, TableModule } from 'primeng/table';
import { Subject, takeUntil } from 'rxjs';
import { Toolbar } from 'primeng/toolbar';
import { AttendanceResponse, Employee, User } from '../../../model/employee_management/attendance.model';
import { Calendar } from 'primeng/calendar';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Dialog } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { InputText } from 'primeng/inputtext';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { InputNumber } from 'primeng/inputnumber';
import { EmployeeService } from '../../../service/employee/employee.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Rating } from 'primeng/rating';
import { Ripple } from 'primeng/ripple';
import { Tag } from 'primeng/tag';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { Column } from '../../../model/Utility/dataTable.model';

@Component({
    selector: 'app-employee',
    imports: [TableModule, Button, Toolbar, ConfirmDialog, Dialog, DropdownModule, InputText, ReactiveFormsModule, Select, FormsModule, InputNumber, ButtonDirective, CurrencyPipe, Rating, Ripple, Tag, DatePipe, IconField, InputIcon],
    templateUrl: './employee.component.html',
    styleUrl: './employee.component.scss'
})
export class EmployeeComponent implements OnInit, OnDestroy {
    private destroy$ = new Subject<void>();

    employeeList: Employee[] = [];
    employee!: Employee;
    employeeDialogue: boolean = false;
    selectedEmployees: Employee[] = [];
    submitted: boolean = false;
    genderList!: any[];
    userData: User = {};

    @ViewChild('dt') dt!: Table;
    cols!: Column[];

    constructor(
        private employeeService: EmployeeService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService
    ) {}

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    ngOnInit(): void {
        // gender options
        this.genderList = [
            { label: 'Male', value: 'MALE' },
            { label: 'Female', value: 'FEMALE' }
        ];

        // employee list
        this.employeeService.employeeList$.pipe(takeUntil(this.destroy$)).subscribe({
            next: (data) => (this.employeeList = data),
            error: (err) => console.error()
        });
        this.employeeService.refreshEmployeeList();
    }

    exportCSV() {
        this.dt.exportCSV();
    }

    openNew() {
        this.employeeDialogue = true;
        this.submitted = false;
        this.employee = {};
    }

    hideDialog() {
        this.employeeDialogue = false;
        this.submitted = false;
    }

    onSubmit() {
        this.submitted = true;
        if (this.employee.id == null) {
            this.employee.user = this.userData;

            this.employeeService.createEmployee(this.employee).subscribe({
                next: (response) => {
                    this.employeeService.refreshEmployeeList();
                    this.employee = {} as Employee;
                    this.employeeDialogue = false;
                    this.submitted = false;
                    if (response.status === 200) {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Success',
                            detail: 'Employee created successfully',
                            life: 3000
                        });
                    } else {
                        console.log('error', response.message);
                    }
                },
                error: (err) => {
                    this.messageService.add({
                        severity: 'failed',
                        summary: 'Failed',
                        detail: 'Failed to create Employee',
                        life: 3000
                    });
                }
            });
        } else {
        }
    }

    deleteSelectedProducts() {}

    editEmployee(employee: Employee) {

    }

    deleteEmployee(employee: Employee) {

    }


    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }
}


