import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewAppointments } from './overview-appointments';

describe('OverviewAppointments', () => {
  let component: OverviewAppointments;
  let fixture: ComponentFixture<OverviewAppointments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverviewAppointments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OverviewAppointments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
