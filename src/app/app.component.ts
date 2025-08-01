import { Component } from '@angular/core';
import { PackageSorterComponent } from './components/package-sorter/package-sorter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PackageSorterComponent],
  template: `
    <div class="container">
      <div class="header">
        <h1>🤖 Thoughtful Automation</h1>
        <p>Robotic Package Sorting System</p>
        <div class="tech-stack">Angular + Jest Testing</div>
      </div>
      <app-package-sorter></app-package-sorter>
    </div>
  `,
  styles: [`
    .tech-stack {
      background: rgba(255,255,255,0.2);
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 0.8em;
      margin-top: 10px;
      display: inline-block;
    }
  `]
})
export class AppComponent {
  title = 'package-sorter';
} 