import { GenericCrudService } from '../generic-crud.service';
import { Patient } from '../../model/patient/patient.model';
import { Injectable } from '@angular/core';
import { ApiService } from '../api.service';
import { BehaviorSubject, Observable, pipe, tap, map } from 'rxjs';
import { ApiResponse, Page } from '../../model/ApiResponse/ApiResponse';

@Injectable({
providedIn: 'root',})
export class PatientService extends GenericCrudService<Patient>{
    public readonly patientUrl = 'patients';

    private patientListSub = new BehaviorSubject<Patient[]>([]);
    public patientList$ = this.patientListSub.asObservable();

    constructor(api: ApiService) {
        super(api);
    }

    getAllPatients()  {
        return this.getAll(this.patientUrl)
            .pipe(
                map(response => {
                    if (response.paginated) {
                        const page = response.data as unknown as Page<Patient>;
                        return page.content;
                    } else {
                        return response.data as Patient[];
                    }
                }),
                tap( (response) => {
                    this.patientListSub.next(response)
                })
            );
    }

    // subscribe to fetch the data, since http observables are lazy, unless we .subscribe, api calls wont happen.
    refreshPatients() {
        this.getAllPatients().subscribe({
            error: (err) => console.error('Failed to load patients', err)
        });
    }

    createPatient(patient: Patient) {
        return this.create(this.patientUrl, patient);
    }

    updatePatient(patient: Patient, id: number) {
        return this.partialUpdate(this.patientUrl, id , patient);
    }


}
