import { Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';
import { HomeComponent } from './features/home/home.component';
import { AnimatedBackgroundComponent } from './shared/components/animated-background.component';
import { NavigationService } from './core/services/navigation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, HomeComponent, AnimatedBackgroundComponent, TranslateModule],
  template: `
    <app-animated-background></app-animated-background>
    <a href="#main-content" class="skip-link" (click)="skipToContent($event)">{{ 'a11y.skip' | translate }}</a>
    <app-header></app-header>
    <main id="main-content" class="main-content" role="main">
      <app-home></app-home>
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
      background: var(--accent-primary);
      color: #fff;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.85rem;
      text-decoration: none;
      transition: top 0.2s ease;
    }
    .skip-link:focus {
      top: 0;
      outline: 2px solid var(--accent-secondary);
      outline-offset: 2px;
    }
    .main-content {
      min-height: calc(100vh - 120px);
    }
  `]
})
export class App {
  private navigation = inject(NavigationService);

  protected skipToContent(event: Event): void {
    event.preventDefault();
    const main = document.getElementById('main-content');
    main?.focus();
    main?.scrollIntoView({ behavior: 'smooth' });
  }
}