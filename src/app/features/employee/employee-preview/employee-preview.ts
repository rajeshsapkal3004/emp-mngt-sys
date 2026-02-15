import { Component, DoCheck, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Employeedata } from '../employeedata';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-preview',
  imports: [CommonModule],
  templateUrl: './employee-preview.html',
  styleUrl: './employee-preview.css',
})
export class EmployeePreview implements OnChanges {
  

  @Input() employee!: Employeedata | null;

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['employee']) {
      console.log('Employee data changed:', changes['employee'].currentValue);
    }
  }

  // ngDoCheck(): void {
  //   if(this.employee && this.employee.name) {
  // }

}
