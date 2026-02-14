import { Component, OnInit } from '@angular/core';
import { Employeedata } from '../employeedata';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../employee';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-edit.html',
  styleUrl: './employee-edit.css',
})
export class EmployeeEdit implements OnInit {

  employeeForm!: FormGroup;
  employeeId!: number;
  isLoading: boolean = true;
  isSubmitting: boolean = false;
  notFound: boolean = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: Employee
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEmployee();
  }

  initializeForm(): void {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(1000)]]
    });
  }

  get f() {
    return this.employeeForm.controls;
  }

  loadEmployee(): void {
    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (employee) => {
        if (!employee) {
          this.notFound = true;
          this.isLoading = false;
          return;
        }

        this.employeeForm.patchValue(employee);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const updatedEmployee: Employeedata = {
      id: this.employeeId,
      ...this.employeeForm.value
    };

    this.employeeService.updateEmployee(updatedEmployee).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/employees']);
      },
      error: () => {
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }

}
