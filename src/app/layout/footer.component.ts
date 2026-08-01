import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <span class="footer-logo">PORTA</span>
            <p class="footer-tagline">{{ 'footer.tagline' | translate }}</p>
          </div>
          <div class="footer-links">
            @if (social$ | async; as social) {
              @if (social.github) {
                <a [href]="social.github" target="_blank" rel="noopener" class="footer-link" aria-label="GitHub" title="GitHub">
                  <i class="fa fa-github" aria-hidden="true"></i>
                </a>
              }
              @if (social.linkedin) {
                <a [href]="social.linkedin" target="_blank" rel="noopener" class="footer-link" aria-label="LinkedIn" title="LinkedIn">
                  <i class="fa fa-linkedin" aria-hidden="true"></i>
                </a>
              }
              @if (social.email) {
                <a [href]="'mailto:' + social.email" class="footer-link" aria-label="Email" title="Email">
                  <i class="fa fa-envelope" aria-hidden="true"></i>
                </a>
              }
            }
          </div>
        </div>
        <div class="footer-bottom">
          <p class="copyright">&copy; {{ currentYear() }} {{ 'footer.copyright' | translate }}</p>
          <p class="built-with">{{ 'footer.builtWith' | translate }}</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--header-bg);
      border-top: 1px solid var(--border-color);
      padding: 2rem 0 1rem;
      margin-top: 4rem;
    }
    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .footer-logo {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.7rem;
      color: var(--accent-primary);
      text-shadow: 0 0 10px var(--shadow-primary);
    }
    .footer-tagline {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.75rem;
      color: var(--text-muted);
      margin: 0.5rem 0 0;
    }
    .footer-links {
      display: flex;
      gap: 1rem;
    }
    .footer-link {
      color: var(--text-secondary);
      font-size: 1.2rem;
      transition: color 0.3s ease;
    }
    .footer-link:hover {
      color: var(--accent-secondary);
    }
    .footer-bottom {
      text-align: center;
      padding-top: 1rem;
      border-top: 1px solid var(--border-light);
    }
    .copyright, .built-with {
      font-size: 0.7rem;
      color: var(--text-muted);
      margin: 0.25rem 0;
    }
    .built-with {
      font-family: 'Share Tech Mono', monospace;
    }
    @media (max-width: 576px) {
      .footer-content {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
})
export class FooterComponent {
  private portfolio = inject(PortfolioService);
  protected readonly social$ = this.portfolio.getSocialLinks();
  protected readonly currentYear = signal(new Date().getFullYear());
}