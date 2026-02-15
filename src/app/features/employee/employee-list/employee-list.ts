import { Component, OnInit } from '@angular/core';
import { Employeedata } from '../employeedata';
import { Employee } from '../employee';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmployeePreview } from '../employee-preview/employee-preview';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, RouterLink, FormsModule, EmployeePreview],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {

  employees: Employeedata[] = [];
  filteredEmployees: Employeedata[] = [];
  searchText: string = '';
  isLoading: boolean = false;

  constructor(private employeeService: Employee) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.isLoading = true;

    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.filteredEmployees = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });

}

filterEmployees(): void {
    const value = this.searchText.toLowerCase();

    this.filteredEmployees = this.employees.filter(emp =>
      emp.name.toLowerCase().includes(value) ||
      emp.email.toLowerCase().includes(value) ||
      emp.department.toLowerCase().includes(value)
    );
  }

  deleteEmployee(id: number): void {
    this.filteredEmployees = this.filteredEmployees.filter(emp => emp.id !== id);
  }

  selectedEmployee: Employeedata | null = null;

  selectEmployee(employee: Employeedata): void {
    this.selectedEmployee = employee;
  }

}
