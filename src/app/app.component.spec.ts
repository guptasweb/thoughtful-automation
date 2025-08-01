import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { PackageSorterComponent } from './components/package-sorter/package-sorter.component';
import { ReactiveFormsModule } from '@angular/forms';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, PackageSorterComponent, ReactiveFormsModule]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the correct title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('package-sorter');
  });

  it('should render title and subtitle', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    expect(compiled.querySelector('h1')?.textContent).toContain('🤖 Thoughtful Automation');
    expect(compiled.querySelector('p')?.textContent).toContain('Robotic Package Sorting System');
    expect(compiled.querySelector('.tech-stack')?.textContent).toContain('Angular + Jest Testing');
  });

  it('should contain the package sorter component', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    expect(compiled.querySelector('app-package-sorter')).toBeTruthy();
  });
}); 