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

    getAllPatientsV2()  {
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
                    console.log(response);
                    this.patientListSub.next(response)
                })
            );
    }

    /*getAllPatients(): Patient[] {
        return this.dummyData;
    }

    addPatient(patient: Patient) {
        this.dummyData.push(patient);
    }

    deletePatient(id: number | null | undefined) {
        if (id != null || id == undefined)
            this.dummyData = this.dummyData.filter(d => d.id !== id);
    }

    getPatientById(id: number) {
        return this.dummyData.find(d => d.id == id);
    }


    private dummyData : Patient[] = [
        {
            "id": 1,
            "patientNo": "11",
            "patientName": "Main Uddin",
            "email": "main@gmail.com",
            "phoneNo": "43576547",
            "age": 55,
            "gender": "MALE",
            "occupation": "Job",
            "address": "Chittagong, 18/2 green road, ispahani moar,  18/2 green road, ispahani moar, ",
            "doctor": null,
            "patientCreatedDate": null,
            "dob": null,
            "referredBy": null
        },
        {
            "id": 2,
            "patientNo": "12",
            "patientName": "Razia Sultana",
            "email": "razia.sultana@example.com",
            "phoneNo": "01711223344",
            "age": 42,
            "gender": "FEMALE",
            "occupation": "Teacher",
            "address": "Dhaka",
            "doctor": null,
            "patientCreatedDate": null,
            "dob": null,
            "referredBy": "Friend"
        },
        {
            "id": 3,
            "patientNo": "13",
            "patientName": "Kamal Hossain",
            "email": "kamal.hossain@example.com",
            "phoneNo": "01899887766",
            "age": 36,
            "gender": "MALE",
            "occupation": "Engineer",
            "address": "Sylhet",
            "doctor": null,
            "patientCreatedDate": null,
            "dob": null,
            "referredBy": "Facebook"
        },
        {
            "id": 4,
            "patientNo": "14",
            "patientName": "Nusrat Jahan",
            "email": "nusrat.jahan@example.com",
            "phoneNo": "01677889900",
            "age": 29,
            "gender": "FEMALE",
            "occupation": "Student",
            "address": "Rajshahi",
            "doctor": null,
            "patientCreatedDate": null,
            "dob": null,
            "referredBy": "Online Ad"
        }
    ];*/

}
