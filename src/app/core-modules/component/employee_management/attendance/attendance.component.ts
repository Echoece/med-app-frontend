import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Select } from 'primeng/select';
import { Button } from 'primeng/button';
import { Subject, takeUntil } from 'rxjs';
import { Table, TableModule } from 'primeng/table';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { DatePipe } from '@angular/common';
import { AttendanceResponse, AttendanceType, Employee } from '../../../model/employee_management/attendance.model';
import { AttendanceService } from '../../../service/Attendance/attendance.service';
import { InputText } from 'primeng/inputtext';
import { EmployeeService } from '../../../service/employee/employee.service';
import { HttpParams } from '@angular/common/http';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toolbar } from 'primeng/toolbar';
import { DropdownModule } from 'primeng/dropdown';
import { Calendar } from 'primeng/calendar';
import { Column } from '../../../model/Utility/dataTable.model';


@Component({
    selector: 'app-attendance',
    standalone: true,
    imports: [Dialog, FormsModule, Select, Button, TableModule, IconField, InputIcon, DatePipe, InputText, ConfirmDialog, Toolbar, DropdownModule, Calendar],
    templateUrl: './attendance.component.html',
    styleUrl: './attendance.component.scss'
})
export class AttendanceComponent implements OnInit, OnDestroy {
    private destroy$ = new Subject<void>();

    attendanceDialogue: boolean = false; // for opening closing create modal
    submitted: boolean = false; // for checking validation message during
    employeeList: Employee[] = []; // for showing employee list
    attendance!: AttendanceResponse;
    attendanceList: AttendanceResponse[] = [];
    selectedAttendance: AttendanceResponse[] | null = [];
    attendanceTypes!: any[];

    cols!: Column[];
    @ViewChild('dt') dt!: Table;

    constructor(
        private messageService: MessageService,
        private attendanceService: AttendanceService,
        private confirmationService: ConfirmationService,
        private employeeService: EmployeeService
    ) {}

    ngOnInit(): void {
        this.loadEmployeeList();
        this.loadAttendanceTypes();

        this.attendanceService.attendanceList$.pipe(takeUntil(this.destroy$)).subscribe({
            next: (data) => (this.attendanceList = data),
            error: (err) => console.log(err)
        });

        this.attendanceService.refreshAttendance();
        this.employeeService.refreshEmployeeList();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    exportCSV() {
        this.dt.exportCSV();
    }

    onSubmit() {
        this.submitted = true;
        console.log(this.attendance);
        if (this.attendance.id == null) {
            const params = new HttpParams()
                .set('employeeId', String(this.attendance.employee?.id))
                .set('type', String(this.attendance.type))
                .set('date', String(this.attendance.date?.toISOString()))
                .set('comment', this.attendance.comment || '');
            this.attendanceService.createAttendance(this.attendance, params).subscribe({
                next: (response) => {
                    this.attendanceService.refreshAttendance();
                    this.attendance = {} as AttendanceResponse;
                    this.attendanceDialogue = false;
                    this.submitted = false;
                    if (response.status === 201) {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Success',
                            detail: 'Attendance created successfully',
                            life: 3000
                        });
                    } else {
                        console.log('error', response.message);
                    }
                },
                error: () => {
                    this.messageService.add({
                        severity: 'failed',
                        summary: 'Failed',
                        detail: 'Failed to create Attendance',
                        life: 3000
                    });
                }
            });
        } else {
            this.attendanceService.updateAttendance(this.attendance, this.attendance.id).subscribe({
                next: () => {
                    this.attendanceService.refreshAttendance();
                    this.attendance = {} as AttendanceResponse;
                    this.attendanceDialogue = false;
                    this.submitted = false;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Success',
                        detail: 'Attendance updated successfully',
                        life: 3000
                    });
                },
                error: () => {
                    this.messageService.add({
                        severity: 'failed',
                        summary: 'Failed',
                        detail: 'Failed to updated Patient',
                        life: 3000
                    });
                }
            });
        }
    }

    openNew() {
        this.attendanceDialogue = true;
        this.submitted = false;
        this.attendance = {};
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
        this.employeeService.employeeList$.pipe(takeUntil(this.destroy$)).subscribe({
            next: (data) => (this.employeeList = data),
            error: (err) => console.log(err)
        });
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    editAttendance(attendance: any) {
        attendance.date = new Date(attendance.date);
        this.attendance = attendance;
        this.attendanceDialogue = true;
    }

    deleteAttendance(attendance: any) {
        console.log(attendance);
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete attendance?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.attendanceService.deleteAttendance(attendance.id).subscribe({
                    next: () => {
                        this.attendanceService.refreshAttendance();
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Successful',
                            detail: 'Attendance Deleted',
                            life: 3000
                        });
                    },
                    error: () => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Failed',
                            detail: 'Failed to delete attendance',
                            life: 3000
                        });
                        console.error();
                    }
                });
            }
        });
    }

    deleteSelectedProducts() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete the selected attendances?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                // @ts-ignore
                const ids = this.selectedAttendance.map((a) => a.id);
                // @ts-ignore
                this.attendanceService.deleteMultipleAttendance(ids).subscribe({
                    next: () => {
                        this.attendanceService.refreshAttendance();
                        this.selectedAttendance = [];
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Successful',
                            detail: 'attendance Deleted',
                            life: 3000
                        });
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Failed',
                            detail: 'Failed to delete attendance',
                            life: 3000
                        });
                        console.error();
                    }
                });
            }
        });
    }
}


interface ExportColumn {
    title: string;
    dataKey: string;
}
