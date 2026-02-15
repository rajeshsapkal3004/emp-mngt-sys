import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeePreview } from './employee-preview';

describe('EmployeePreview', () => {
  let component: EmployeePreview;
  let fixture: ComponentFixture<EmployeePreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeePreview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeePreview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
