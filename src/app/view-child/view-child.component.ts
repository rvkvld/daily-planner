import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfilePageComponent } from '../profile-page/profile-page.component'

@Component({
  selector: 'app-view-child',
  imports: [FormsModule, ProfilePageComponent],
  templateUrl: './view-child.component.html',
  styleUrl: './view-child.component.css',
})
export class ViewChildComponent implements AfterViewInit {

  searchText = '';

  // View query: finds the element marked #searchInput in this component's own template.
  // On a plain HTML element (<input>), @ViewChild returns an ElementRef wrapping the DOM node.
  // On a child component (e.g. <app-child #child>), it returns that component's instance instead:
  //   @ViewChild('child') child!: ChildComponent;   // or @ViewChild(ChildComponent)
  //   then this.child.name gives access to its properties and methods.
  // To get the ElementRef of a component's host element, use { read: ElementRef }:
  //   @ViewChild('child', { read: ElementRef }) childEl!: ElementRef;
  @ViewChild('searchInput')
  // "!" tells TypeScript it will be set by Angular; it is available from ngAfterViewInit onward,
  // not in the constructor or ngOnInit (unless the query uses { static: true }).
  private searchElement!: ElementRef<HTMLInputElement>

   @ViewChild(ProfilePageComponent) profile!: ProfilePageComponent;

  ngAfterViewInit(){
    // Angular has assigned the instance to this.profile.
    this.profile.greet();
  }

  clearAndFocus(): void {
    // Updates the model; [(ngModel)] clears the input's text
    this.searchText = '';
    // nativeElement is the real <input> DOM element, so we can call DOM methods like focus()
    this.searchElement.nativeElement.focus();
  }
}
