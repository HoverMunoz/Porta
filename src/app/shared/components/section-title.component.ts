import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  standalone: true,
  template: `
    <div class="section-header">
      <span class="section-number">{{ number() }}</span>
      <h2 class="section-title">{{ title() }}</h2>
      <p class="section-subtitle" [class.has-content]="!!subtitle()">{{ subtitle() }}</p>
      <div class="section-divider">
        <span class="divider-line"></span>
        <span class="divider-icon">&#9733;</span>
        <span class="divider-line"></span>
      </div>
    </div>
  `,
  styles: [`
    .section-header {
      text-align: center;
      margin-bottom: 3rem;
    }
    .section-number {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.6rem;
      color: color-mix(in srgb, var(--accent-primary) 40%, transparent);
      display: block;
      margin-bottom: 0.5rem;
    }
    .section-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 1.2rem;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
      text-transform: uppercase;
    }
    .section-subtitle {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-bottom: 1.5rem;
      min-height: 1rem;
    }
    .section-subtitle.has-content {
      color: var(--text-secondary);
    }
    .section-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
    }
    .divider-line {
      display: block;
      width: 60px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent-primary), transparent);
    }
    .divider-icon {
      color: var(--accent-primary);
      font-size: 0.8rem;
      text-shadow: 0 0 8px color-mix(in srgb, var(--accent-primary) 60%, transparent);
    }
  `]
})
export class SectionTitleComponent {
  readonly number = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}