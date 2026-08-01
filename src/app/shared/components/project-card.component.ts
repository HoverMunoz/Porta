import { Component, input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Project } from '../../models/portfolio.interface';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <div class="project-card card-hover" [class.featured]="featured()">
      <div class="card-glow"></div>
      <div class="card-header">
        <span class="project-status" [class.completed]="project().status === 'completed'" [class.in-progress]="project().status === 'in-progress'" [class.planned]="project().status === 'planned'">{{ 'projects.status.' + project().status | translate }}</span>
        <span class="project-date">{{ project().date }}</span>
      </div>
      <h3 class="project-title">{{ project().title }}</h3>
      <p class="project-description">{{ project().description }}</p>
       <div class="project-techs">
         @for (tech of project().technologies; track tech) {
           <span class="tech-badge">{{ tech }}</span>
         }
       </div>
       @if (project().features?.length) {
         <ul class="project-features">
           @for (feature of project().features; track feature) {
             <li>{{ feature }}</li>
           }
         </ul>
       }
       <div class="project-links">
         @if (project().githubUrl) {
            <a [href]="project().githubUrl" target="_blank" rel="noopener" class="btn btn-outline-primary btn-sm">
              <i class="fa fa-github" aria-hidden="true"></i> {{ 'projects.viewCode' | translate }}
            </a>
          }
          @if (project().demoUrl) {
            <a [href]="project().demoUrl" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
              <i class="fa fa-external-link" aria-hidden="true"></i> {{ 'projects.viewProject' | translate }}
            </a>
         }
       </div>
    </div>
  `,
  styles: [`
    .project-card {
      background: var(--bg-card);
      border: 1px solid color-mix(in srgb, var(--accent-primary) 20%, transparent);
      border-radius: 8px;
      padding: 1.5rem;
      position: relative;
      overflow: hidden;
    }
    .project-card.featured {
      border-color: color-mix(in srgb, var(--accent-primary) 50%, transparent);
    }
    .card-glow {
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, color-mix(in srgb, var(--accent-primary) 5%, transparent) 0%, transparent 70%);
      pointer-events: none;
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }
    .project-status {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.45rem;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      text-transform: uppercase;
    }
    .project-status.completed {
      background: color-mix(in srgb, var(--accent-success) 15%, transparent);
      color: var(--accent-success);
    }
    .project-status.in-progress {
      background: color-mix(in srgb, var(--accent-secondary) 15%, transparent);
      color: var(--accent-secondary);
    }
    .project-status.planned {
      background: color-mix(in srgb, #ffd700 15%, transparent);
      color: #ffd700;
    }
    .project-date {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      color: var(--text-muted);
    }
    .project-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.7rem;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
      line-height: 1.4;
    }
    .project-description {
      font-size: 0.8rem;
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 1rem;
    }
    .project-techs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-bottom: 1rem;
    }
    .tech-badge {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.65rem;
      padding: 0.2rem 0.5rem;
      background: color-mix(in srgb, var(--accent-secondary) 10%, transparent);
      border: 1px solid color-mix(in srgb, var(--accent-secondary) 20%, transparent);
      border-radius: 4px;
      color: var(--accent-secondary);
    }
     .project-features {
       margin: 0 0 1rem;
       padding: 0 0 0 1rem;
       color: var(--text-secondary);
       font-size: 0.75rem;
       line-height: 1.5;
     }

     .project-features li {
       margin-bottom: 0.25rem;
     }

     .project-links {
       display: flex;
       gap: 0.5rem;
     }
  `]
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly featured = input(false);
}
