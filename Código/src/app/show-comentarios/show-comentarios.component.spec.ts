import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowComentariosComponent } from './show-comentarios.component';

describe('ShowComentariosComponent', () => {
  let component: ShowComentariosComponent;
  let fixture: ComponentFixture<ShowComentariosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShowComentariosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowComentariosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
