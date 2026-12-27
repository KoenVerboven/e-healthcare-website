import { Routes } from '@angular/router';

import { LoginComponent } from './user/login/login.component';
import { MedicalrecordSwitchboardComponent } from './patient/medicalrecord/medicalrecord-switchboard/medicalrecord-switchboard.component';
import { DashboardListComponent } from './hospital/dashboard/dashboard-list/dashboard-list.component';
import { HospitalListComponent } from './hospital/hospital-list/hospital-list.component';
import { DepartmentListComponent } from './hospital/department/department-list/department-list.component';
import { PatientroomListComponent } from './hospital/patientroom/patientroom-list/patientroom-list.component';
import { PatientListComponent } from './patient/patient-list/patient-list.component';
import { DoctorListComponent } from './doctor/doctor-list/doctor-list.component';
import { AppointmentListComponent } from'./appointment/appointment-list/appointment-list.component';

import { HospitalDetailComponent } from './hospital/hospital-detail/hospital-detail.component';
import { PatientDetailComponent } from './patient/patient-detail/patient-detail.component';
import { DoctorDetailComponent } from './doctor/doctor-detail/doctor-detail.component';
import { NursesListComponent } from './nurses/nurses-list/nurses-list.component';
import { AppointmentDetailComponent } from './appointment/appointment-detail/appointment-detail.component';

export const routes: Routes = [
  {path : '', component: LoginComponent},
  { path : 'login', component: LoginComponent },
  { path : 'medicalrecordswitchboard', component: MedicalrecordSwitchboardComponent},
  { path : 'dashboard', component: DashboardListComponent},
  { path: 'hospitals', component: HospitalListComponent },
  { path: 'patients', component: PatientListComponent },
  { path: 'doctors', component: DoctorListComponent },
  { path: 'nurses', component: NursesListComponent },
  { path: 'departments', component: DepartmentListComponent },
  { path: 'patientrooms', component: PatientroomListComponent },
  { path: 'appointments', component: AppointmentListComponent },

  {path: 'hospitaldetail/:action/:hospitalid', component: HospitalDetailComponent},
  {path: 'patientdetail/:action/:patientid', component: PatientDetailComponent},
  {path: 'doctordetail/:action/:doctorid', component: DoctorDetailComponent},
  {path: 'appointmentdetail/:action/:appointmentid', component: AppointmentDetailComponent}
];


