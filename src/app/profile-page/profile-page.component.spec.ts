import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfilePageComponent } from './profile-page.component';

describe('ProfilePageComponent', () => {
  let fixture: ComponentFixture<ProfilePageComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfilePageComponent]
    }).compileComponents();

    spyOn(console, 'log'); // keep the child's logging out of the test output
    fixture = TestBed.createComponent(ProfilePageComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('shows the first user', () => {
    expect(el.textContent).toContain('Alex');
  });

  it('shows the next user when "Next user" is clicked', () => {
    el.querySelector<HTMLButtonElement>('button.next-user')!.click();
    fixture.detectChanges();

    expect(el.textContent).toContain('Maria');
  });
});
