import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowEntradasComponent } from './show-entradas.component';

describe('ShowEntradasComponent', () => {
  let component: ShowEntradasComponent;
  let fixture: ComponentFixture<ShowEntradasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShowEntradasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowEntradasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
