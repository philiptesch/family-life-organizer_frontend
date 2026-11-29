import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentSideBar } from './parent-side-bar';

describe('ParentSideBar', () => {
  let component: ParentSideBar;
  let fixture: ComponentFixture<ParentSideBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentSideBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParentSideBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
