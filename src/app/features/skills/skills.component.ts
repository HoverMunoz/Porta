import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';
import { SkillBarComponent } from '../../shared/components/skill-bar.component';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animation.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [AsyncPipe, SectionTitleComponent, SkillBarComponent, ScrollAnimateDirective],
  template: `
    <section class="skills-section" aria-label="Skills">
      <div class="container">
        <app-section-title number="02" title="Skills" subtitle="Technologies & tools I work with"></app-section-title>
        @if (skills$ | async; as skills) {
          <div class="skills-grid">
            @for (skill of skills; track skill.id) {
              <div appScrollAnimate="fadeInUp">
                <app-skill-bar [name]="skill.name" [level]="skill.level" [icon]="skill.icon" [description]="skill.description"></app-skill-bar>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .skills-section { padding: 4rem 0; }
    .skills-grid { max-width: 700px; margin: 0 auto; }
  `]
})
export class SkillsComponent {
  private portfolio = inject(PortfolioService);
  protected skills$ = this.portfolio.getSkills();
  constructor() { document.title = 'Skills | Porta Portfolio'; }
}