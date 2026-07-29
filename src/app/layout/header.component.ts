import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg" role="banner" aria-label="Main navigation">
      <div class="container">
        <a class="navbar-brand" routerLink="/home" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
          <span class="brand-text">{{ logoText() }}</span>
        </a>
        <button class="navbar-toggler" type="button" (click)="toggleMenu()" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" [class.show]="menuOpen()">
          <ul class="navbar-nav ms-auto">
            @for (item of navItems(); track item.path) {
              <li class="nav-item">
                <a class="nav-link" [routerLink]="item.path" routerLinkActive="active" [routerLinkActiveOptions]="{exact: item.exact}" #rla="routerLinkActive" [attr.aria-current]="rla.isActive ? 'page' : null">
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: rgba(10, 10, 26, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(255, 45, 149, 0.3);
      padding: 0.5rem 0;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }
    .brand-text {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.8rem;
      color: #ff2d95;
      text-shadow: 0 0 10px rgba(255, 45, 149, 0.5);
    }
    .nav-link {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.6rem;
      color: #a0a0c0;
      padding: 0.5rem 1rem;
      transition: color 0.3s ease;
    }
    .nav-link:hover {
      color: #00d4ff;
    }
    .nav-link.active {
      color: #ff2d95;
      text-shadow: 0 0 10px rgba(255, 45, 149, 0.5);
    }
    .navbar-toggler {
      border-color: rgba(255, 45, 149, 0.3);
    }
    .navbar-toggler-icon {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255,45,149,0.8)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
    }
    @media (max-width: 991px) {
      .navbar-collapse {
        background: rgba(10, 10, 26, 0.98);
        padding: 1rem;
        border-radius: 8px;
        border: 1px solid rgba(255, 45, 149, 0.3);
      }
    }
  `]
})
export class HeaderComponent {
  protected readonly logoText = signal('PORTA');
  protected readonly menuOpen = signal(false);
  protected readonly navItems = signal([
    { path: '/home', label: 'HOME', exact: true },
    { path: '/about', label: 'ABOUT', exact: true },
    { path: '/skills', label: 'SKILLS', exact: true },
    { path: '/projects', label: 'PROJECTS', exact: false },
    { path: '/experience', label: 'EXPERIENCE', exact: true },
    { path: '/services', label: 'SERVICES', exact: true },
    { path: '/contact', label: 'CONTACT', exact: true }
  ]);

  protected toggleMenu(): void {
    this.menuOpen.update(v => !v);
  }
}