export interface Patient {
    patientNo?: string | null;
    patientName?: string | null;
    email?: string | null;
    phoneNo?: string | null;
    age?: number | null;
    gender?: 'MALE' | 'FEMALE' | string | null;
    occupation?: string | null;
    address?: string | null;
    doctor?: number | null;
    id?: number | null;
    patientCreatedDate? : Date | null;
    dob?: Date | null;
    referredBy? : string | null;
}
