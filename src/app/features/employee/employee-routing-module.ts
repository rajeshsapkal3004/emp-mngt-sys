import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeList } from './employee-list/employee-list';
import { EmployeeCreate } from './employee-create/employee-create';
import { EmployeeEdit } from './employee-edit/employee-edit';
import { EmployeeDetail } from './employee-detail/employee-detail';

const routes: Routes = [
  { path: '', component: EmployeeList },
  { path: 'create', component: EmployeeCreate },
  { path: 'edit/:id', component: EmployeeEdit },
  { path: 'view/:id', component: EmployeeDetail }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule { }
