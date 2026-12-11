import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ParentComponent } from './parent.component';
import { ChildComponent } from '../child/child.component';

describe('ParentComponent', () => {
  let fixture: ComponentFixture<ParentComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentComponent]
    }).compileComponents();

    spyOn(console, 'log'); // keep the child's logging out of the test output
    fixture = TestBed.createComponent(ParentComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('passes userName to the child component', () => {
    const child = fixture.debugElement.query(By.directive(ChildComponent))
      .componentInstance as ChildComponent;

    expect(child.name).toBe('Alex');
    expect(el.textContent).toContain('Hello, Alex!');
  });

  it('changes the name to Maria when the button is clicked', () => {
    el.querySelector('button')!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.userName).toBe('Maria');
    expect(el.textContent).toContain('Hello, Maria!');
  });
});
