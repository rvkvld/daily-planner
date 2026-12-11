import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DirectiveParentComponent } from './directive-parent.component';
import { HighlightTextDirective } from './highlight-text.directive';

describe('DirectiveParentComponent', () => {
  let fixture: ComponentFixture<DirectiveParentComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectiveParentComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DirectiveParentComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('gets the directive instance through @ViewChild', () => {
    expect(fixture.componentInstance.highlightDirective).toBeInstanceOf(HighlightTextDirective);
  });

  it('calls the directive method when the button is clicked', () => {
    const logSpy = spyOn(console, 'log');

    el.querySelector('button')!.click();

    expect(logSpy).toHaveBeenCalledWith('Highlight directive called');
  });

  it('highlights the text, not the button, when the button is clicked', () => {
    spyOn(console, 'log');
    const text = el.querySelector('p')!;
    const button = el.querySelector('button')!;

    expect(text.style.backgroundColor).toBe('');

    button.click();

    expect(text.style.backgroundColor).toBe('yellow');
    expect(button.style.backgroundColor).toBe('');
  });
});
