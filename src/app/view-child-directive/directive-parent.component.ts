import { Component, ViewChild } from '@angular/core';
import { HighlightTextDirective } from './highlight-text.directive';

@Component({
  selector: 'app-directive-parent',
  imports: [HighlightTextDirective],
  template: `
    <p appHighlightText>Text with the directive</p>
    <button (click)="highlightText()">Highlight</button>
  `,
})
export class DirectiveParentComponent {
  // View query by directive type: finds the HighlightTextDirective applied to the <p> above
  // and returns the directive's instance, so its methods can be called from this component.
  @ViewChild(HighlightTextDirective) highlightDirective!: HighlightTextDirective;

  // The button has no directive; it asks the <p>'s directive (found by @ViewChild) to highlight
  highlightText() {
    this.highlightDirective.highlight();
  }
}
