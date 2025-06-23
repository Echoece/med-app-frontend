import { Component, signal } from '@angular/core';
import { Patient } from '../../model/patient/patient.model';
import { PatientService } from '../../service/patient/patient.service';
import { take } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { Toolbar } from 'primeng/toolbar';
import { TableModule } from 'primeng/table';
import { Product } from '../../../pages/service/product.service';

@Component({
    selector: 'app-patient',
    imports: [FormsModule, Button, Toolbar, TableModule],
    templateUrl: './patient.component.html',
    styleUrl: './patient.component.scss'
})
export class PatientComponent {
    newPatient: Patient = {
        patientNo: 0,
        patientName: '',
        email: '',
        phoneNo: '',
        age: 0,
        gender: 'MALE',
        occupation: '',
        address: '',
        doctorId: 1 // Adjust doctorId or make it dynamic if needed
    };
    selectedProducts: Array<any> = [];
    products = signal<Product[]>([]);
    cols!: Column[];

    constructor(private patientService: PatientService) {}


    onSubmit() {
        this.patientService
            .create(this.patientService.baseUrl, this.newPatient)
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

    openNew() {}

    deleteSelectedProducts() {}

    exportCSV() {}
}

interface Column {
    field: string;
    header: string;
    customExportHeader?: string;
}
