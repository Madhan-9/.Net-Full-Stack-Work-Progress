import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeDasboard } from './employee-dasboard';

describe('EmployeeDasboard', () => {
  let component: EmployeeDasboard;
  let fixture: ComponentFixture<EmployeeDasboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeDasboard],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeDasboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
