import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <span class="footer-logo">{{ logoText() }}</span>
            <p class="footer-tagline">{{ tagline() }}</p>
          </div>
          <div class="footer-links">
            <a href="https://github.com/porta" target="_blank" rel="noopener" class="footer-link" title="GitHub">
              <i class="fa fa-github"></i>
            </a>
            <a href="https://linkedin.com/in/porta" target="_blank" rel="noopener" class="footer-link" title="LinkedIn">
              <i class="fa fa-linkedin"></i>
            </a>
            <a href="https://twitter.com/porta" target="_blank" rel="noopener" class="footer-link" title="Twitter">
              <i class="fa fa-twitter"></i>
            </a>
            <a href="mailto:hello@porta.dev" class="footer-link" title="Email">
              <i class="fa fa-envelope"></i>
            </a>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="copyright">&copy; {{ currentYear() }} {{ copyrightText() }}</p>
          <p class="built-with">{{ builtWithText() }}</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: rgba(10, 10, 26, 0.95);
      border-top: 1px solid rgba(255, 45, 149, 0.3);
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
      color: #ff2d95;
      text-shadow: 0 0 10px rgba(255, 45, 149, 0.5);
    }
    .footer-tagline {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.75rem;
      color: #606080;
      margin: 0.5rem 0 0;
    }
    .footer-links {
      display: flex;
      gap: 1rem;
    }
    .footer-link {
      color: #a0a0c0;
      font-size: 1.2rem;
      transition: color 0.3s ease;
    }
    .footer-link:hover {
      color: #00d4ff;
    }
    .footer-bottom {
      text-align: center;
      padding-top: 1rem;
      border-top: 1px solid rgba(255, 45, 149, 0.1);
    }
    .copyright, .built-with {
      font-size: 0.7rem;
      color: #606080;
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
  protected readonly logoText = signal('PORTA');
  protected readonly tagline = signal('Senior Software Engineer');
  protected readonly copyrightText = signal('PORTA. All rights reserved.');
  protected readonly builtWithText = signal('Built with Angular 21 & Retro Gaming Vibes');
  protected readonly currentYear = signal(new Date().getFullYear());
}