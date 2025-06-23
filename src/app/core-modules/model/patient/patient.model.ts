export interface Patient {
    patientNo?: number; // Optional when creating
    patientName: string;
    email: string;
    phoneNo: string;
    age: number;
    gender: 'MALE' | 'FEMALE' | string;
    occupation: string;
    address: string;
    doctorId: number;
}
