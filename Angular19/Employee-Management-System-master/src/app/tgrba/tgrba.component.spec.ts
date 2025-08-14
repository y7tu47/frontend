import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TgrbaComponent } from './tgrba.component';

describe('TgrbaComponent', () => {
  let component: TgrbaComponent;
  let fixture: ComponentFixture<TgrbaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TgrbaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TgrbaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
