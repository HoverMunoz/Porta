import { Component, input } from '@angular/core';

@Component({
  selector: 'app-timeline-item',
  standalone: true,
  template: `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-header">
          <h3 class="timeline-title">{{ title() }}</h3>
          <span class="timeline-subtitle">{{ subtitle() }}</span>
        </div>
        <p class="timeline-date">
          <i class="fa fa-calendar"></i>
          {{ dateStart() }} &mdash; {{ dateEnd() || 'Present' }}
          @if (location()) {
            <span class="timeline-location">
              <i class="fa fa-map-marker"></i> {{ location() }}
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
      padding-bottom: 2rem;
      border-left: 2px solid rgba(255, 45, 149, 0.3);
    }
    .timeline-item:last-child {
      border-left-color: transparent;
      padding-bottom: 0;
    }
    .timeline-dot {
      position: absolute;
      left: -5px;
      top: 0;
      width: 10px;
      height: 10px;
      background: #ff2d95;
      border-radius: 50%;
      box-shadow: 0 0 10px rgba(255, 45, 149, 0.6);
    }
    .timeline-content {
      background: #16163a;
      border: 1px solid rgba(255, 45, 149, 0.15);
      border-radius: 8px;
      padding: 1.25rem;
      transition: box-shadow 0.3s ease;
    }
    .timeline-content:hover {
      box-shadow: 0 0 15px rgba(255, 45, 149, 0.15);
    }
    .timeline-header {
      margin-bottom: 0.5rem;
    }
    .timeline-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.6rem;
      color: #e0e0ff;
      margin: 0 0 0.25rem;
      line-height: 1.4;
    }
    .timeline-subtitle {
      font-size: 0.85rem;
      color: #00d4ff;
    }
    .timeline-date {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      color: #606080;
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
      color: #a0a0c0;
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
      background: rgba(0, 212, 255, 0.1);
      border: 1px solid rgba(0, 212, 255, 0.15);
      border-radius: 4px;
      color: #00d4ff;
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