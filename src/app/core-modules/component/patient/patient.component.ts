import { Component, OnInit, signal } from '@angular/core';
import { Patient } from '../../model/patient/patient.model';
import { PatientService } from '../../service/patient/patient.service';
import { take } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { Toolbar } from 'primeng/toolbar';
import { Table, TableModule } from 'primeng/table';
import { Product, ProductService } from '../../../pages/service/product.service';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ApiService } from '../../service/api.service';
import { HttpHeaders, HttpParams } from '@angular/common/http';

@Component({
    selector: 'app-patient',
    imports: [FormsModule, Button, Toolbar, TableModule, IconField, InputIcon, InputText],
    templateUrl: './patient.component.html',
    styleUrl: './patient.component.scss',
    providers: [MessageService, ProductService, ConfirmationService]
})
export class PatientComponent implements OnInit {
    patientDialog: boolean = false;
    submitted: boolean = false;
    newPatient: Patient = {
        patientNo: '11',
        patientName: 'Main Uddin',
        email: 'main@gmail.com',
        phoneNo: '43576547',
        age: 55,
        gender: 'MALE',
        occupation: 'Job',
        address: 'Chittagong',
        doctor: null,
        patientCreatedDate: null,
        dob: null,
        referredBy: null
    };
    selectedProducts: Array<any> = [];
    products = signal<Product[]>([]);
    patientList : Patient[] = [];
    patient! : Patient
    cols!: Column[];

    constructor(
        private patientService: PatientService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService,
        private api: ApiService,
    ) {}

    ngOnInit(): void {
        this.patientService.patientList$.subscribe({
            next: (data) => this.patientList = data,
            error: (err) => {
                console.error('Failed to load patients', err);
            }
        })
        this.patientService.getAllPatientsV2().subscribe({
            error: (err) => console.error('Failed to load patients', err)
        })
    }

    onSubmit() {
        this.patientService
            .create(this.patientService.patientUrl, this.newPatient)
            .pipe(take(1))
            .subscribe({
                next: (response) => {
                    console.log('Patient created successfully:', response);
                },
                error: (error) => {
                    console.error('Error creating patient:', error);
                }
            });
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    openNew() {}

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

    editProduct(patient: Patient) {
        this.patient = { ...patient };
        this.patientDialog = true;
    }
}


interface Column {
    field: string;
    header: string;
    customExportHeader?: string;
}
