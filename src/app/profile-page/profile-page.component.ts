import { Component, inject } from '@angular/core';
import { UserProfileComponent, USERS } from '../user-profile/user-profile.component';
import { ProfileRefreshService } from '../profile-refresh.service';


@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [UserProfileComponent],
  templateUrl: './profile-page.component.html'
})
export class ProfilePageComponent {
  userId = 1;

  private refreshService = inject(ProfileRefreshService);

  // Changes the child's @Input -> triggers its ngOnChanges
  nextUser(): void {
    this.userId = this.userId % USERS.length + 1;
  }

  // No input change -> the child reloads through its ngOnInit subscription
  refresh(): void {
    this.refreshService.refresh();
  }

    greet(): void {
    console.log('Hello from the profile!');
  }
}
