import { Component, DestroyRef, Input, OnChanges, OnInit, SimpleChanges, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProfileRefreshService } from '../profile-refresh.service';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
}

export const USERS: UserProfile[] = [
  { id: 1, name: 'Alex', email: 'alex@example.com' },
  { id: 2, name: 'Maria', email: 'maria@example.com' },
  { id: 3, name: 'Sam', email: 'sam@example.com' }
];

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './user-profile.component.html'
})
export class UserProfileComponent implements OnChanges, OnInit {
  @Input() userId = 0;

  profile: UserProfile | undefined;
  lastLoaded: Date | undefined;

  private refreshService = inject(ProfileRefreshService);
  private destroyRef = inject(DestroyRef);

  // Runs every time the parent changes an @Input (and once before ngOnInit)
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userId']) {
      this.loadProfile('input changed');
    }
  }

  // Runs once, after the first ngOnChanges
  ngOnInit(): void {
    this.refreshService.refresh$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadProfile('refresh requested'));
  }

  private loadProfile(reason: string): void {
    this.profile = USERS.find(user => user.id === this.userId);
    this.lastLoaded = new Date();
    console.log(reason, this.userId);
  }
}
