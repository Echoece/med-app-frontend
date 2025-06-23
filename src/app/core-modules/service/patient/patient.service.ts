import { GenericCrudService } from '../generic-crud.service';
import { Patient } from '../../model/patient/patient.model';
import { Injectable } from '@angular/core';
import { ApiService } from '../api.service';

@Injectable({
providedIn: 'root',})
export class PatientService extends GenericCrudService<Patient>{
    public readonly baseUrl = '/patients';

    constructor(api: ApiService) {
        super(api);
    }
}
