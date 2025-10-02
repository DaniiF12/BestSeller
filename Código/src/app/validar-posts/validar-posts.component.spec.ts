import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidarPostsComponent } from './validar-posts.component';

describe('ValidarPostsComponent', () => {
  let component: ValidarPostsComponent;
  let fixture: ComponentFixture<ValidarPostsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidarPostsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidarPostsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
