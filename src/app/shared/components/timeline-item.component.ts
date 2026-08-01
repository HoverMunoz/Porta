import { Component, input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-timeline-item',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content card-hover">
        <div class="timeline-header">
          <h3 class="timeline-title">{{ title() }}</h3>
          <span class="timeline-subtitle">{{ subtitle() }}</span>
        </div>
        <p class="timeline-date">
          <i class="fa fa-calendar" aria-hidden="true"></i>
          {{ dateStart() }} &mdash; {{ dateEnd() || ('timeline.present' | translate) }}
          @if (location()) {
            <span class="timeline-location">
              <i class="fa fa-map-marker" aria-hidden="true"></i> {{ location() }}
            </span>
          }
        </p>
        <div class="timeline-body">
          <ng-content></ng-content>
        </div>
        @if (tags().length) {
          <div class="timeline-tags">
            @for (tag of tags(); track tag) {
              <span class="tag">{{ tag }}</span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .timeline-item {
      position: relative;
      padding-left: 2rem;
      padding-bottom: var(--spacing-5);
      border-left: 2px solid var(--border-color);
    }
    :host:last-child .timeline-item {
      border-left-color: transparent;
      padding-bottom: 0;
    }
    .timeline-dot {
      position: absolute;
      left: -5px;
      top: 0;
      width: 10px;
      height: 10px;
      background: var(--accent-primary);
      border-radius: 50%;
      box-shadow: 0 0 10px color-mix(in srgb, var(--accent-primary) 60%, transparent);
    }
    .timeline-content {
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: 8px;
      padding: 1.25rem;
    }
    .timeline-header {
      margin-bottom: 0.5rem;
    }
    .timeline-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.6rem;
      color: var(--text-primary);
      margin: 0 0 0.25rem;
      line-height: 1.4;
    }
    .timeline-subtitle {
      font-size: 0.85rem;
      color: var(--accent-secondary);
    }
    .timeline-date {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      color: var(--text-muted);
      margin-bottom: 0.75rem;
    }
    .timeline-date i {
      margin-right: 0.3rem;
    }
    .timeline-location {
      margin-left: 0.75rem;
    }
    .timeline-body {
      font-size: 0.8rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }
    .timeline-body ::ng-deep ul {
      margin: 0;
      padding-left: 1.25rem;
    }
    .timeline-body ::ng-deep li {
      margin-bottom: 0.3rem;
    }
    .timeline-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin-top: 0.75rem;
    }
    .tag {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.6rem;
      padding: 0.15rem 0.4rem;
      background: color-mix(in srgb, var(--accent-secondary) 10%, transparent);
      border: 1px solid color-mix(in srgb, var(--accent-secondary) 15%, transparent);
      border-radius: 4px;
      color: var(--accent-secondary);
    }
  `]
})
export class TimelineItemComponent {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly dateStart = input.required<string>();
  readonly dateEnd = input<string | undefined>(undefined);
  readonly location = input<string>('');
  readonly tags = input<string[]>([]);
}
