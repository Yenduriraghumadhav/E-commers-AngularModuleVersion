import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserSignUp } from './user-sign-up';

describe('UserSignUp', () => {
  let component: UserSignUp;
  let fixture: ComponentFixture<UserSignUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserSignUp],
    }).compileComponents();

    fixture = TestBed.createComponent(UserSignUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
