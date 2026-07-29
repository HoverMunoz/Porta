import { Component, inject, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { AnimationService } from '../../services/animation.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';
import { TimelineItemComponent } from '../../shared/components/timeline-item.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [AsyncPipe, SectionTitleComponent, TimelineItemComponent],
  template: `
    <section class="experience-section" aria-label="Experience">
      <div class="container">
        <app-section-title number="04" title="Experience" subtitle="Professional journey"></app-section-title>
        @if (experience$ | async; as experience) {
          <div class="timeline" #timeline>
            @for (exp of experience; track exp.id) {
              <app-timeline-item
                [title]="exp.position" [subtitle]="exp.company"
                [dateStart]="exp.startDate" [dateEnd]="exp.endDate"
                [location]="exp.location" [tags]="exp.technologies"
              >
                <ul>@for (desc of exp.description; track desc) { <li>{{ desc }}</li> }</ul>
              </app-timeline-item>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .experience-section { padding: 4rem 0; }
    .timeline { max-width: 700px; margin: 0 auto; }
  `]
})
export class ExperienceComponent implements AfterViewInit {
  private portfolio = inject(PortfolioService);
  private animation = inject(AnimationService);
  protected experience$ = this.portfolio.getExperience();
  @ViewChild('timeline') timeline!: ElementRef;

  constructor() { document.title = 'Experience | Porta Portfolio'; }

  ngAfterViewInit(): void {
    const items = this.timeline.nativeElement.querySelectorAll('app-timeline-item');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animation.fadeIn(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    items.forEach((item: HTMLElement) => observer.observe(item));
  }
}