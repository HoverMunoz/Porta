import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';
import { TimelineItemComponent } from '../../shared/components/timeline-item.component';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [AsyncPipe, SectionTitleComponent, TimelineItemComponent],
  template: `
    <section class="education-section" aria-label="Education">
      <div class="container">
        <app-section-title number="05" title="Education" subtitle="Academic background"></app-section-title>
        @if (education$ | async; as education) {
          <div class="timeline">
            @for (edu of education; track edu.id) {
              <app-timeline-item
                [title]="edu.degree"
                [subtitle]="edu.institution"
                [dateStart]="edu.startDate"
                [dateEnd]="edu.endDate"
                [location]="edu.location"
                [tags]="[edu.fieldOfStudy]"
              >
                @if (edu.gpa) {
                  <p>GPA: {{ edu.gpa }}</p>
                }
                @if (edu.achievements?.length) {
                  <ul>
                    @for (achievement of edu.achievements; track achievement) {
                      <li>{{ achievement }}</li>
                    }
                  </ul>
                }
              </app-timeline-item>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .education-section {
      padding: 4rem 0;
    }
    .timeline {
      max-width: 700px;
      margin: 0 auto;
    }
  `]
})
export class EducationComponent {
  private portfolio = inject(PortfolioService);
  protected education$ = this.portfolio.getEducation();

  constructor() {
    document.title = 'Education | Porta Portfolio';
  }
}