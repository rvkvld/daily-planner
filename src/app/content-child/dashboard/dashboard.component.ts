import { Component } from '@angular/core';
import { CardComponent } from '../card/card.component';
import { ProfileComponent } from '../profile/profile.component';
import { ParentComponent } from '../../parent/parent.component'

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // Dashboard's template uses both tags, so it imports both components
  imports: [CardComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {}
