import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';
import { ProjectCardComponent } from '../../shared/components/project-card.component';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animation.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [AsyncPipe, SectionTitleComponent, ProjectCardComponent, ScrollAnimateDirective],
  template: `
    <section class="projects-section" aria-label="Projects">
      <div class="container">
        <app-section-title number="03" title="Projects" subtitle="Featured work & side projects"></app-section-title>
        @if (projects$ | async; as projects) {
          <div class="projects-grid">
            @for (project of projects; track project.id) {
              <div appScrollAnimate="scaleIn">
                <app-project-card [project]="project" [featured]="project.featured"></app-project-card>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .projects-section { padding: 4rem 0; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 1.5rem; }
  `]
})
export class ProjectsComponent {
  private portfolio = inject(PortfolioService);
  protected projects$ = this.portfolio.getProjects();
  constructor() { document.title = 'Projects | Porta Portfolio'; }
}