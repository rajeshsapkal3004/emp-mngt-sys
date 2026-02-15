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
  { id: 3, name: 'Sneha', email: 'sneha@gmail.com', department: 'Finance', salary: 60000 },

  { id: 4, name: 'Priya', email: 'priya@gmail.com', department: 'IT', salary: 55000 },
  { id: 5, name: 'Rahul', email: 'rahul@gmail.com', department: 'Marketing', salary: 45000 },
  { id: 6, name: 'Neha', email: 'neha@gmail.com', department: 'HR', salary: 42000 },
  { id: 7, name: 'Vikram', email: 'vikram@gmail.com', department: 'Finance', salary: 65000 },
  { id: 8, name: 'Pooja', email: 'pooja@gmail.com', department: 'IT', salary: 58000 },
  { id: 9, name: 'Karan', email: 'karan@gmail.com', department: 'Sales', salary: 47000 },
  { id: 10, name: 'Anjali', email: 'anjali@gmail.com', department: 'Marketing', salary: 48000 },
  { id: 11, name: 'Rohit', email: 'rohit@gmail.com', department: 'IT', salary: 62000 },
  { id: 12, name: 'Meena', email: 'meena@gmail.com', department: 'Finance', salary: 70000 },
  { id: 13, name: 'Suresh', email: 'suresh@gmail.com', department: 'HR', salary: 43000 },
  { id: 14, name: 'Kavita', email: 'kavita@gmail.com', department: 'IT', salary: 54000 },
  { id: 15, name: 'Arjun', email: 'arjun@gmail.com', department: 'Sales', salary: 51000 },
  { id: 16, name: 'Divya', email: 'divya@gmail.com', department: 'Marketing', salary: 46000 },
  { id: 17, name: 'Manish', email: 'manish@gmail.com', department: 'Finance', salary: 68000 },
  { id: 18, name: 'Swati', email: 'swati@gmail.com', department: 'HR', salary: 41000 },
  { id: 19, name: 'Nikhil', email: 'nikhil@gmail.com', department: 'IT', salary: 59000 },
  { id: 20, name: 'Ritika', email: 'ritika@gmail.com', department: 'Sales', salary: 53000 },
  { id: 21, name: 'Abhishek', email: 'abhishek@gmail.com', department: 'Finance', salary: 72000 },
  { id: 22, name: 'Shreya', email: 'shreya@gmail.com', department: 'Marketing', salary: 49000 },
  { id: 23, name: 'Deepak', email: 'deepak@gmail.com', department: 'IT', salary: 61000 }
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
