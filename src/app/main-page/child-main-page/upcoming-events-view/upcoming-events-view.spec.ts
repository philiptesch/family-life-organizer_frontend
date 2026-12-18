import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingEventsView } from './upcoming-events-view';

describe('UpcomingEventsView', () => {
  let component: UpcomingEventsView;
  let fixture: ComponentFixture<UpcomingEventsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingEventsView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpcomingEventsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
