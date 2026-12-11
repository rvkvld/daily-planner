import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CardComponent } from './card.component';
import { ProfileComponent } from '../profile/profile.component';

// Test hosts: each one projects different content into <app-card>
@Component({
  standalone: true,
  imports: [CardComponent],
  template: `<app-card><p>Body only</p></app-card>`
})
class NoTitleHostComponent {}

@Component({
  standalone: true,
  imports: [CardComponent, ProfileComponent],
  template: `<app-card><app-profile></app-profile></app-card>`
})
class ProfileHostComponent {}

describe('CardComponent', () => {
  beforeEach(() => {
    spyOn(console, 'log'); // keep the card's logging out of the test output
  });

  it('shows the fallback title when no card-title is projected', () => {
    const fixture = TestBed.createComponent(NoTitleHostComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelector('header')!.textContent).toContain('Account details');
    expect(el.textContent).toContain('Body only');
  });

  it('finds a projected ProfileComponent with @ContentChild', () => {
    const fixture = TestBed.createComponent(ProfileHostComponent);
    fixture.detectChanges();
    const card = fixture.debugElement.query(By.directive(CardComponent))
      .componentInstance as CardComponent;

    expect(card.profile?.name).toBe('Sam');
    expect(console.log).toHaveBeenCalledWith('Projected profile:', 'Sam', 'sam@example.com');
  });
});
