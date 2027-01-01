import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsDetails } from './forms-details';

describe('FormsDetails', () => {
  let component: FormsDetails;
  let fixture: ComponentFixture<FormsDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(FormsDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
