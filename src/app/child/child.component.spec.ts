import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildComponent } from './child.component';

describe('ChildComponent', () => {
  let fixture: ComponentFixture<ChildComponent>;
  let logSpy: jasmine.Spy;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChildComponent);
    logSpy = spyOn(console, 'log');
  });

  it('renders the name input', () => {
    fixture.componentRef.setInput('name', 'Alex');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Hello, Alex!');
  });

  it('logs the new name when the name input changes', () => {
    fixture.componentRef.setInput('name', 'Alex');
    fixture.detectChanges();
    fixture.componentRef.setInput('name', 'Maria');
    fixture.detectChanges();

    expect(logSpy.calls.allArgs()).toEqual([
      ['New name:', 'Alex'],
      ['New name:', 'Maria']
    ]);
  });

  it('does not log again when the name is set to the same value', () => {
    fixture.componentRef.setInput('name', 'Alex');
    fixture.detectChanges();
    fixture.componentRef.setInput('name', 'Alex');
    fixture.detectChanges();

    expect(logSpy).toHaveBeenCalledTimes(1);
  });
});
