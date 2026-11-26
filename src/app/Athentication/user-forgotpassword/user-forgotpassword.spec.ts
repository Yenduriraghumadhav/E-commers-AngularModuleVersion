import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserForgotpassword } from './user-forgotpassword';

describe('UserForgotpassword', () => {
  let component: UserForgotpassword;
  let fixture: ComponentFixture<UserForgotpassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserForgotpassword],
    }).compileComponents();

    fixture = TestBed.createComponent(UserForgotpassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
