import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [AsyncPipe, SectionTitleComponent],
  template: `
    <section class="services-section" aria-label="Services">
      <div class="container">
        <app-section-title number="07" title="Services" subtitle="What I can do for you"></app-section-title>
        @if (services$ | async; as services) {
          <div class="services-grid">
            @for (service of services; track service.id) {
              <div class="service-card">
                <div class="service-icon">
                  <i [class]="service.icon" role="img" aria-label="{{ service.title }} icon"></i>
                </div>
                <h3 class="service-title">{{ service.title }}</h3>
                <p class="service-desc">{{ service.description }}</p>
                <div class="service-meta">
                  <span class="service-price">{{ service.price }}</span>
                  <span class="service-duration">{{ service.duration }}</span>
                </div>
                <ul class="service-features">
                  @for (feature of service.features; track feature) {
                    <li>{{ feature }}</li>
                  }
                </ul>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .services-section {
      padding: 4rem 0;
    }
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .service-card {
      background: #16163a;
      border: 1px solid rgba(255,45,149,0.2);
      border-radius: 12px;
      padding: 2rem;
      text-align: center;
      transition: all 0.3s ease;
    }
    .service-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 0 20px rgba(255,45,149,0.2);
    }
    .service-icon {
      width: 60px;
      height: 60px;
      margin: 0 auto 1rem;
      border: 2px solid rgba(255,45,149,0.3);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      color: #ff2d95;
    }
    .service-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.65rem;
      color: #e0e0ff;
      margin-bottom: 0.75rem;
      line-height: 1.4;
    }
    .service-desc {
      font-size: 0.8rem;
      color: #a0a0c0;
      line-height: 1.6;
      margin-bottom: 1rem;
    }
    .service-meta {
      display: flex;
      justify-content: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }
    .service-price {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.5rem;
      color: #00ff41;
      padding: 0.3rem 0.6rem;
      border: 1px solid rgba(0,255,65,0.3);
      border-radius: 4px;
    }
    .service-duration {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      color: #00d4ff;
      padding: 0.3rem 0.6rem;
      border: 1px solid rgba(0,212,255,0.3);
      border-radius: 4px;
    }
    .service-features {
      list-style: none;
      padding: 0;
      margin: 0;
      text-align: left;
    }
    .service-features li {
      font-size: 0.75rem;
      color: #a0a0c0;
      padding: 0.35rem 0;
      border-bottom: 1px solid rgba(255,45,149,0.1);
    }
    .service-features li:last-child {
      border-bottom: none;
    }
    .service-features li::before {
      content: '>';
      color: #00d4ff;
      margin-right: 0.5rem;
      font-family: 'Share Tech Mono', monospace;
    }
  `]
})
export class ServicesComponent {
  private portfolio = inject(PortfolioService);
  protected services$ = this.portfolio.getServices();

  constructor() {
    document.title = 'Services | Porta Portfolio';
  }
}