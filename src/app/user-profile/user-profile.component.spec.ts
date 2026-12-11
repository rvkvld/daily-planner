import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfileComponent } from './user-profile.component';
import { ProfileRefreshService } from '../profile-refresh.service';

describe('UserProfileComponent', () => {
  let fixture: ComponentFixture<UserProfileComponent>;
  let logSpy: jasmine.Spy;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfileComponent);
    logSpy = spyOn(console, 'log');
  });

  it('renders the user for the userId input', () => {
    fixture.componentRef.setInput('userId', 1);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Alex');
  });

  it('reloads the profile when the userId input changes', () => {
    fixture.componentRef.setInput('userId', 1);
    fixture.detectChanges();
    fixture.componentRef.setInput('userId', 2);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Maria');
    expect(logSpy.calls.allArgs()).toEqual([
      ['input changed', 1],
      ['input changed', 2]
    ]);
  });

  it('reloads the profile when a refresh is requested', () => {
    fixture.componentRef.setInput('userId', 1);
    fixture.detectChanges();

    TestBed.inject(ProfileRefreshService).refresh();

    expect(logSpy).toHaveBeenCalledWith('refresh requested', 1);
  });
});
