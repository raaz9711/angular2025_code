import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppcomComponent } from './appcom.component';

describe('AppcomComponent', () => {
  let component: AppcomComponent;
  let fixture: ComponentFixture<AppcomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppcomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppcomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
