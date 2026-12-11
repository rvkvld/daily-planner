import { Component } from '@angular/core';
import { DayPlannerComponent } from './day-planner/day-planner.component';
import { UserComponent } from './user/user.component';
import { ParentComponent } from './parent/parent.component';
import { ProfilePageComponent } from './profile-page/profile-page.component';
import { ViewChildComponent } from './view-child/view-child.component';
import { DashboardComponent } from './content-child/dashboard/dashboard.component';
import { DirectiveParentComponent } from './view-child-directive/directive-parent.component';

@Component({
  selector: 'app-root',
  imports: [DayPlannerComponent, UserComponent, ParentComponent, ProfilePageComponent, ViewChildComponent, DashboardComponent, DirectiveParentComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Daily Planner';

}
