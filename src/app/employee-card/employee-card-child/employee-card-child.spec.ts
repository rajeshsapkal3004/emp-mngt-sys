import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeCardChild } from './employee-card-child';

describe('EmployeeCardChild', () => {
  let component: EmployeeCardChild;
  let fixture: ComponentFixture<EmployeeCardChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCardChild]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeCardChild);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
