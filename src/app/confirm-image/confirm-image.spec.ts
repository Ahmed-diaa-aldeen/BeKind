import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmImage } from './confirm-image';

describe('ConfirmImage', () => {
  let component: ConfirmImage;
  let fixture: ComponentFixture<ConfirmImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmImage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmImage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
