import { Component, signal, inject, HostListener } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NavigationService } from '../core/services/navigation.service';
import { ScrollSpyService } from '../core/services/scroll-spy.service';
import { LanguageService } from '../core/services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <nav class="navbar navbar-expand-lg" role="banner" aria-label="Main navigation" [class.scrolled]="navigation.scrolled()" [class.menu-open]="menuOpen()">
      <div class="container">
        <a class="navbar-brand" href="#home" (click)="scrollTo($event, 'home')">
          <span class="brand-text">PORTA</span>
        </a>
        <button class="navbar-toggler" type="button" (click)="toggleMenu()" [attr.aria-label]="'a11y.navToggle' | translate" [attr.aria-expanded]="menuOpen()">
          <span class="navbar-toggler-icon" aria-hidden="true"></span>
        </button>
        <div class="collapse navbar-collapse" [class.show]="menuOpen()">
          <ul class="navbar-nav ms-auto">
            @for (item of navItems(); track item.id) {
              <li class="nav-item">
                <a class="nav-link"
                   [href]="'#' + item.id"
                   (click)="onNavClick($event, item.id)"
                   [class.active]="navigation.activeSection() === item.id"
                   [attr.aria-current]="navigation.activeSection() === item.id ? 'page' : null">
                  {{ 'nav.' + item.id | translate }}
                </a>
              </li>
            }
          </ul>
          <div class="nav-controls">
            <button class="control-btn lang-btn"
              (click)="lang.toggle()"
              [attr.aria-label]="'language.toggle' | translate"
              [title]="'language.toggle' | translate">
              <span class="lang-text">{{ lang.currentLang() === 'en' ? 'ES' : 'EN' }}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: var(--header-bg);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border-color);
      padding: 0.5rem 0;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    }

    .navbar.scrolled {
      box-shadow: var(--shadow-header);
      background: var(--header-bg-scrolled);
    }

    .brand-text {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.8rem;
      color: var(--accent-primary);
      text-shadow: 0 0 10px var(--shadow-primary);
      text-decoration: none;
    }

    .nav-controls {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      margin-left: 0.75rem;
    }

    .control-btn {
      background: none;
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 0.4rem 0.6rem;
      cursor: pointer;
      color: var(--text-secondary);
      font-size: 0.85rem;
      line-height: 1;
      transition: all 0.25s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 34px;
      min-height: 34px;
    }

    .control-btn:hover {
      border-color: var(--accent-primary);
      color: var(--accent-primary);
      box-shadow: 0 0 10px var(--shadow-primary);
    }

    .control-btn:focus-visible {
      outline: 2px solid var(--accent-secondary);
      outline-offset: 2px;
    }

    .lang-text {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.5rem;
      font-weight: bold;
    }

    /* Desktop: ensure horizontal layout */
    @media (min-width: 992px) {
      .navbar-nav {
        flex-direction: row !important;
        align-items: center;
      }
      .nav-item {
        margin: 0;
      }
      .nav-link {
        padding: 0.5rem 1rem;
      }
      .navbar-collapse {
        display: flex !important;
        flex-basis: auto !important;
        flex-direction: row;
        align-items: center;
      }
      .navbar-toggler {
        display: none;
      }
      .nav-controls {
        border-left: 1px solid var(--border-color);
        padding-left: 0.75rem;
      }
    }

    .nav-link {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.55rem;
      color: var(--text-secondary);
      padding: 0.5rem 1rem;
      text-decoration: none;
      position: relative;
      transition: color 0.3s ease;
      white-space: nowrap;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
      transition: all 0.3s ease;
      transform: translateX(-50%);
    }

    .nav-link:hover {
      color: var(--accent-secondary);
    }

    .nav-link:hover::after {
      width: 80%;
    }

    .nav-link.active {
      color: var(--accent-primary);
      text-shadow: 0 0 10px var(--shadow-primary);
    }

    .nav-link.active::after {
      width: 80%;
      background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
    }

    .navbar-toggler {
      border-color: var(--border-color);
      padding: 0.25rem 0.5rem;
      cursor: pointer;
      background: none;
      border-radius: 6px;
    }

    .navbar-toggler:focus {
      box-shadow: 0 0 10px var(--shadow-primary);
      outline: none;
    }

    .navbar-toggler-icon {
      display: block;
      width: 24px;
      height: 2px;
      background: var(--accent-primary);
      position: relative;
      transition: background 0.3s ease;
    }

    .navbar-toggler-icon::before,
    .navbar-toggler-icon::after {
      content: '';
      position: absolute;
      left: 0;
      width: 100%;
      height: 2px;
      background: var(--accent-primary);
      transition: transform 0.3s ease;
    }

    .navbar-toggler-icon::before { top: -7px; }
    .navbar-toggler-icon::after { top: 7px; }

    .menu-open .navbar-toggler-icon { background: transparent; }
    .menu-open .navbar-toggler-icon::before { transform: translateY(7px) rotate(45deg); }
    .menu-open .navbar-toggler-icon::after { transform: translateY(-7px) rotate(-45deg); }

    /* Mobile styles */
    @media (max-width: 991px) {
      .navbar-collapse {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--header-bg);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        padding: 1rem;
        border-radius: 0 0 8px 8px;
        border: 1px solid var(--border-color);
        border-top: none;
        display: none;
        flex-direction: column;
      }
      .navbar-collapse.show {
        display: flex;
      }
      .navbar-nav {
        flex-direction: column;
        text-align: center;
        width: 100%;
      }
      .nav-link {
        display: block;
        padding: 1rem;
        width: 100%;
      }
      .nav-link::after {
        display: none;
      }
      .nav-controls {
        justify-content: center;
        margin-left: 0;
        margin-top: 0.75rem;
        padding-top: 0.75rem;
        border-top: 1px solid var(--border-color);
        width: 100%;
      }
      .control-btn {
        padding: 0.5rem 1rem;
        min-width: 44px;
        min-height: 44px;
      }
    }
  `]
})
export class HeaderComponent {
  protected navigation = inject(NavigationService);
  private scrollSpy = inject(ScrollSpyService);
  protected lang = inject(LanguageService);

  protected readonly menuOpen = signal(false);
  protected readonly navItems = signal([
    { id: 'home' },
    { id: 'about' },
    { id: 'experience' },
    { id: 'skills' },
    { id: 'projects' },
    { id: 'education' },
    { id: 'training' },
    { id: 'services' },
    { id: 'contact' }
  ]);

  protected toggleMenu(): void {
    this.menuOpen.update(v => !v);
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    const width = (event.target as Window).innerWidth;
    if (width >= 992) {
      this.menuOpen.set(false);
    }
  }

  protected onNavClick(event: Event, sectionId: string): void {
    event.preventDefault();
    this.scrollSpy.navigateTo(sectionId);
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.navigation.setScrolled(window.scrollY > 50);
  }

  protected scrollTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.scrollSpy.navigateTo(sectionId);
  }
}