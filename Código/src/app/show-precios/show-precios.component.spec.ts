import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPreciosComponent } from './show-precios.component';

describe('ShowPreciosComponent', () => {
  let component: ShowPreciosComponent;
  let fixture: ComponentFixture<ShowPreciosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShowPreciosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPreciosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
