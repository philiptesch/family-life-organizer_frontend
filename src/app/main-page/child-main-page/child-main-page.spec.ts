import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildMainPage } from './child-main-page';

describe('ChildMainPage', () => {
  let component: ChildMainPage;
  let fixture: ComponentFixture<ChildMainPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildMainPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildMainPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
