import { Component, input } from '@angular/core';
import { Project } from '../../models/portfolio.interface';

@Component({
  selector: 'app-project-card',
  standalone: true,
  template: `
    <div class="project-card" [class.featured]="featured()">
      <div class="card-glow"></div>
      <div class="card-header">
        <span class="project-status" [class.completed]="project().status === 'completed'" [class.in-progress]="project().status === 'in-progress'" [class.planned]="project().status === 'planned'">{{ project().status }}</span>
        <span class="project-date">{{ project().date }}</span>
      </div>
      <h3 class="project-title">{{ project().title }}</h3>
      <p class="project-description">{{ project().description }}</p>
      <div class="project-techs">
        @for (tech of project().technologies; track tech) {
          <span class="tech-badge">{{ tech }}</span>
        }
      </div>
      <div class="project-links">
        @if (project().githubUrl) {
          <a [href]="project().githubUrl" target="_blank" rel="noopener" class="btn btn-outline-primary btn-sm">
            <i class="fa fa-github"></i> Source
          </a>
        }
        @if (project().demoUrl) {
          <a [href]="project().demoUrl" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
            <i class="fa fa-external-link"></i> Demo
          </a>
        }
      </div>
    </div>
  `,
  styles: [`
    .project-card {
      background: #16163a;
      border: 1px solid rgba(255, 45, 149, 0.2);
      border-radius: 8px;
      padding: 1.5rem;
      position: relative;
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .project-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 0 20px rgba(255, 45, 149, 0.3);
    }
    .project-card.featured {
      border-color: rgba(255, 45, 149, 0.5);
    }
    .card-glow {
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,45,149,0.05) 0%, transparent 70%);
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
      background: rgba(0, 255, 65, 0.15);
      color: #00ff41;
    }
    .project-status.in-progress {
      background: rgba(0, 212, 255, 0.15);
      color: #00d4ff;
    }
    .project-status.planned {
      background: rgba(255, 215, 0, 0.15);
      color: #ffd700;
    }
    .project-date {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      color: #606080;
    }
    .project-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.7rem;
      color: #e0e0ff;
      margin-bottom: 0.75rem;
      line-height: 1.4;
    }
    .project-description {
      font-size: 0.8rem;
      color: #a0a0c0;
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
      background: rgba(0, 212, 255, 0.1);
      border: 1px solid rgba(0, 212, 255, 0.2);
      border-radius: 4px;
      color: #00d4ff;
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