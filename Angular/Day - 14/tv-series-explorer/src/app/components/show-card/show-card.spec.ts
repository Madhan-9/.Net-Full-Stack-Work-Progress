import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowCardComponent } from './show-card';

describe('ShowCard', () => {
  let component: ShowCardComponent;
  let fixture: ComponentFixture<ShowCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowCardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
