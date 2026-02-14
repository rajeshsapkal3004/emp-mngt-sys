import { Injectable } from '@angular/core';
import { Employeedata } from './employeedata';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Employee {

  private employees: Employeedata[] = [
    { id: 1, name: 'Rajesh', email: 'rajesh@gmail.com', department: 'IT', salary: 50000 },
    { id: 2, name: 'Amit', email: 'amit@gmail.com', department: 'HR', salary: 40000 },
    { id: 3, name: 'Sneha', email: 'sneha@gmail.com', department: 'Finance', salary: 60000 }
  ];


  getEmployees(): Observable<Employeedata[]> {
    return of(this.employees); // Simulating HTTP response
  }

  addEmployee(emp: Employeedata): Observable<Employeedata> {
    this.employees.push(emp);
    return of(emp);
  }

  getEmployeeById(id: number) {
  const emp = this.employees.find(e => e.id === id);
  return of(emp);
}

updateEmployee(updatedEmployee: Employeedata) {
  const index = this.employees.findIndex(e => e.id === updatedEmployee.id);
  if (index !== -1) {
    this.employees[index] = updatedEmployee;
  }
  return of(updatedEmployee);
}

  
}
