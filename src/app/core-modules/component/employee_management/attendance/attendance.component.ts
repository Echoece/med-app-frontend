import { Component, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Select } from 'primeng/select';
import { Button } from 'primeng/button';
import { Subject, takeUntil } from 'rxjs';
import { Table, TableModule } from 'primeng/table';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { CurrencyPipe, DatePipe, NgIf } from '@angular/common';
import { Employee } from '../../../model/employee_management/employee.model';
import { AttendanceResponse, AttendanceType } from '../../../model/employee_management/attendance.model';
import { AttendanceService } from '../../../service/Attendance/attendance.service';
import { InputText } from 'primeng/inputtext';


@Component({
    selector: 'app-attendance',
    standalone: true,
    imports: [Dialog, FormsModule, Select, Button, TableModule, IconField, InputIcon, DatePipe, InputText],
    templateUrl: './attendance.component.html',
    styleUrl: './attendance.component.scss'
})
export class AttendanceComponent implements OnInit, OnDestroy {
    private destroy$ = new Subject<void>();

    attendanceDialogue: boolean = false; // for opening closing create modal
    submitted: boolean = false; // for checking validation message during
    employee!: Employee; // employee object for creating the attendance
    employeeList: Employee[] = []; // for showing employee list
    attendance!: AttendanceResponse;
    attendanceList: AttendanceResponse[] = [];
    selectedAttendance: AttendanceResponse[] | null = [];
    attendanceTypes!: any[];

    cols!: Column[];

    constructor(
        private messageService: MessageService,
        private attendanceService: AttendanceService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit(): void {
        this.loadEmployeeList();
        this.loadAttendanceTypes();

        this.attendanceService.attendanceList$.pipe(takeUntil(this.destroy$)).subscribe({
            next: (data) => (this.attendanceList = data),
            error: (err) => console.log(err)
        });

        this.attendanceService.refreshAttendance();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    onSubmit() {
        this.submitted = true;

        /*if (this.attendance.id == null)
            this.patientService.createPatient(this.patient)
                .subscribe({
                    next: response => {
                        if (response.status === 201) {

                            this.patientService.refreshPatients();
                            this.patientDialog = false;
                            this.patient = {};
                            this.messageService.add({
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Patient created successfully',
                                life: 3000
                            })
                        } else {
                            console.log("error", response.message);
                        }
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'failed',
                            summary: 'Failed',
                            detail: 'Failed to create Patient',
                            life: 3000
                        })
                    }
                });
        else
            this.patientService
                .updatePatient(this.patient, this.patient.id)
                .subscribe({
                    next: response => {

                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'failed',
                            summary: 'Failed',
                            detail: 'Failed to updated Patient',
                            life: 3000
                        })
                    }
                })*/
    }

    openNew() {
        this.attendanceDialogue = true;
        this.submitted = false;
        this.employee = {};
    }

    hideDialog() {
        this.attendanceDialogue = false;
        this.submitted = false;
    }

    loadAttendanceTypes() {
        this.attendanceTypes = [
            { label: 'In', value: AttendanceType.IN },
            { label: 'Out', value: AttendanceType.OUT }
        ];
    }

    loadEmployeeList() {
        this.employeeList = [
            {
                address: 'dhaka',
                phoneNumber: '09874',
                gender: 'male',
                nid: '7658',
                userEmail: 'tamanna@gmail.com',
                id: 4,
                designation: 'employee',
                salary: 450.0,
                userId: 13,
                age: 22
            },
            {
                address: 'dhaka',
                phoneNumber: '09874',
                gender: 'male',
                nid: '7658',
                userEmail: 'tamanna1@gmail.com',
                id: 5,
                designation: 'employee',
                salary: 450.0,
                userId: 14,
                age: 22
            }
        ];
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    editAttendance(attendance: any) {}

    deleteAttendance(attendance: any) {}

}

interface Column {
    field: string;
    header: string;
    customExportHeader?: string;
}

interface ExportColumn {
    title: string;
    dataKey: string;
}
