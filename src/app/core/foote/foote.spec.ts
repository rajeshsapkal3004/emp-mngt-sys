import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Foote } from './foote';

describe('Foote', () => {
  let component: Foote;
  let fixture: ComponentFixture<Foote>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Foote]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Foote);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
