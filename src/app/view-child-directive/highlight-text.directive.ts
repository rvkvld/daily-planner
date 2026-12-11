import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appHighlightText]',
})
export class HighlightTextDirective {
  // The element this directive is placed on (here, the <p>)
  private el = inject(ElementRef<HTMLElement>);

  highlight() {
    console.log('Highlight directive called');
    this.el.nativeElement.style.backgroundColor = 'yellow';
  }
}
