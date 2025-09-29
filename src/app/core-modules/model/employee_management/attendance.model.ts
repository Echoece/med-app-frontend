export interface Attendance {
    id?: number | null;
    type?: AttendanceType | null;
    employee_id?: number| null;
    comment?: string | null;
}


export enum AttendanceType{
    IN = "IN",
    OUT = "OUT"
}


export interface User {
    id?: number;
    email?: string;
    username?: string;
    password?: string;
}

export interface Employee {
    id?: number;
    phoneNumber?: string;
    address?: string;
    nid?: string;
    gender?: string;
    designation?: string;
    age?: number;
    salary?: number;
    isActive?: boolean;
    user?: User;
}

export interface AttendanceResponse {
    id?: number;
    requestIp?: string;
    employee?: Employee;
    date?: Date |null;
    type?: AttendanceType;
    comment?: string;
    employeeId?: number|null;
}

