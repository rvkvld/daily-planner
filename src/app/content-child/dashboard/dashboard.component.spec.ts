import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DashboardComponent } from './dashboard.component';
import { CardComponent } from '../card/card.component';

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent]
    }).compileComponents();

    spyOn(console, 'log'); // keep the card's logging out of the test output
    fixture = TestBed.createComponent(DashboardComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('projects the card-title element into the card header', () => {
    const header = el.querySelector('app-card header')!;

    expect(header.textContent).toContain('Sam’s profile');
  });

  it('replaces the fallback title when a card-title is provided', () => {
    expect(el.textContent).not.toContain('Account details');
  });

  it('projects the remaining content into the default slot, outside the header', () => {
    const header = el.querySelector('app-card header')!;

    expect(el.querySelector('app-card section')!.textContent).toContain('Email: sam@example.com');
    expect(header.textContent).not.toContain('Email');
  });

  it('leaves @ContentChild(ProfileComponent) empty when no profile is projected', () => {
    const card = fixture.debugElement.query(By.directive(CardComponent))
      .componentInstance as CardComponent;

    expect(card.profile).toBeUndefined();
  });
});
