import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeoresComponent } from './peores.component';

describe('PeoresComponent', () => {
  let component: PeoresComponent;
  let fixture: ComponentFixture<PeoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PeoresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
