import { Routes } from '@angular/router';
import { AttendanceComponent } from '../component/employee_management/attendance/attendance.component';
import {
    AttendanceSettingsComponent
} from '../component/employee_management/attendance-settings/attendance-settings.component';
import { EmployeeComponent } from '../component/employee_management/employee/employee.component';


export default [
    {path: 'attendance_home', component: AttendanceComponent },
    {path: 'attendance_settings', component: AttendanceSettingsComponent },
    {path: 'attendance_employee', component: EmployeeComponent },
] as Routes;
