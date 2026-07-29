import { Component, input } from '@angular/core';

@Component({
  selector: 'app-skill-bar',
  standalone: true,
  template: `
    <div class="skill-item">
      <div class="skill-header">
        <div class="skill-info">
          @if (icon()) {
            <i [class]="icon()"></i>
          }
          <span class="skill-name">{{ name() }}</span>
        </div>
        <span class="skill-level">{{ level() }}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" [style.width.%]="level()"></div>
      </div>
      @if (description()) {
        <p class="skill-description">{{ description() }}</p>
      }
    </div>
  `,
  styles: [`
    .skill-item {
      margin-bottom: 1.5rem;
    }
    .skill-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    .skill-info {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .skill-info i {
      color: #00d4ff;
      width: 1.2rem;
      text-align: center;
    }
    .skill-name {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.85rem;
      color: #e0e0ff;
    }
    .skill-level {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.55rem;
      color: #ff2d95;
    }
    .skill-bar {
      height: 8px;
      background: #1a1a3a;
      border-radius: 4px;
      overflow: hidden;
      border: 1px solid rgba(255, 45, 149, 0.2);
    }
    .skill-fill {
      height: 100%;
      background: linear-gradient(90deg, #ff2d95, #00d4ff);
      border-radius: 4px;
      transition: width 1s ease;
      box-shadow: 0 0 8px rgba(255, 45, 149, 0.4);
    }
    .skill-description {
      font-size: 0.75rem;
      color: #606080;
      margin: 0.25rem 0 0;
      line-height: 1.4;
    }
  `]
})
export class SkillBarComponent {
  readonly name = input.required<string>();
  readonly level = input.required<number>();
  readonly icon = input<string>('');
  readonly description = input<string>('');
}