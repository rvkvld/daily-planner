import { AfterContentInit, Component, ContentChild } from '@angular/core';
import { ProfileComponent } from '../profile/profile.component';

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './card.component.html'
})
export class CardComponent implements AfterContentInit {
  // Content query: finds a ProfileComponent that the PARENT (Dashboard) put between
  // <app-card> and </app-card>, i.e. projected through <ng-content>.
  // @ViewChild would not find it, because <app-profile> is not in the card's own template.
  // Querying by component type returns the component instance (use { read: ElementRef } for the element).
  @ContentChild(ProfileComponent)
  // undefined if nothing matching is projected; set before ngAfterContentInit runs
  profile: ProfileComponent | undefined;

  // Runs once, after the projected content has been initialized
  ngAfterContentInit(): void {
    console.log('Projected profile:', this.profile?.name, this.profile?.email);
  }
}
