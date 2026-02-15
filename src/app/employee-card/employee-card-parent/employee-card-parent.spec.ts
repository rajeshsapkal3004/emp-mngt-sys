import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeCardParent } from './employee-card-parent';

describe('EmployeeCardParent', () => {
  let component: EmployeeCardParent;
  let fixture: ComponentFixture<EmployeeCardParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCardParent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeCardParent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
