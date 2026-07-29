import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <a href="#main-content" class="skip-link" (click)="skipToContent($event)">Skip to main content</a>
    <app-header></app-header>
    <main id="main-content" class="main-content" role="main">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    .skip-link {
      position: absolute;
      top: -100%;
      left: 0;
      z-index: 10000;
      padding: 0.5rem 1rem;
      background: #ff2d95;
      color: #fff;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.85rem;
      text-decoration: none;
      transition: top 0.2s ease;
    }
    .skip-link:focus {
      top: 0;
      outline: 2px solid #00d4ff;
    }
    .main-content {
      min-height: calc(100vh - 120px);
      padding-top: 60px;
    }
  `]
})
export class App {
  protected skipToContent(event: Event): void {
    event.preventDefault();
    const main = document.getElementById('main-content');
    main?.focus();
    main?.scrollIntoView({ behavior: 'smooth' });
  }
}