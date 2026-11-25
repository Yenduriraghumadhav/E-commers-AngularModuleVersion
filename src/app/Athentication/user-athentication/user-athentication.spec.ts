import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserAthentication } from './user-athentication';

describe('UserAthentication', () => {
  let component: UserAthentication;
  let fixture: ComponentFixture<UserAthentication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserAthentication],
    }).compileComponents();

    fixture = TestBed.createComponent(UserAthentication);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
