import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Patient } from '../../model/patient/patient.model';
import { PatientService } from '../../service/patient/patient.service';
import { Subject, take, takeUntil } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { Toolbar } from 'primeng/toolbar';
import { Table, TableModule } from 'primeng/table';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Dialog } from 'primeng/dialog';
import { NgIf } from '@angular/common';
import { Textarea } from 'primeng/textarea';
import { Select } from 'primeng/select';

@Component({
    selector: 'app-patient',
    imports: [FormsModule, Button, Toolbar, TableModule, IconField, InputIcon, InputText, Dialog, NgIf, Textarea, Select],
    templateUrl: './patient.component.html',
    styleUrl: './patient.component.scss',
    providers: [MessageService, ConfirmationService]
})
export class PatientComponent implements OnInit, OnDestroy {
    private destroy$ = new Subject<void>();

    patientDialog: boolean = false; // for opening closing add/edit modal
    submitted: boolean = false; // required for validation messages check

    patientList: Patient[] = [];
    patient!: Patient;
    selectedPatients!: Patient[] | null;

    cols!: Column[];
    genderValues!: any[];

    constructor(
        private patientService: PatientService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService
    ) {}

    ngOnInit(): void {
        // load gender
        this.loadGender();

        // patient list subscription
        this.patientService.patientList$
            .pipe(takeUntil(this.destroy$))
            .subscribe({
                next: (data) => (this.patientList = data),
                error: (err) => {
                    console.error('Failed to load patients', err);
                }
            });

        // fetch the data
        this.patientService.refreshPatients();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    onSubmit() {
        this.submitted = true;

        if (this.patient.id == null)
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
                })



    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    deleteSelectedProducts() {}

    exportCSV() {}

    deleteProduct(product: Patient) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + product.patientName + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                // this.patientService.deletePatient(product.id);
                this.patient = {};
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Product Deleted',
                    life: 3000
                });
            }
        });
    }

    openNew() {
        this.patientDialog = true;
        this.submitted = false;
        this.patient = {};
    }

    hideDialog() {
        this.patientDialog = false;
        this.submitted = false;
    }


    editProduct(patient: Patient) {
        this.patient = { ...patient };
        this.patientDialog = true;
    }


    loadGender(){
        this.genderValues = [
            {label: 'Female', value: 'FEMALE'},
            {label: 'Male', value: 'MALE'},
            {label: 'Other', value: 'OTHER'},
        ]
    }


}


interface Column {
    field: string;
    header: string;
    customExportHeader?: string;
}
