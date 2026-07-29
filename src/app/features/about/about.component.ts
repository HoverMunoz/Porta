import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animation.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [AsyncPipe, SectionTitleComponent, ScrollAnimateDirective],
  template: `
    <section class="about-section" aria-label="About me">
      <div class="container">
        <app-section-title number="01" title="About Me" subtitle="Get to know who I am"></app-section-title>
        @if (profile$ | async; as profile) {
          <div class="about-content">
            <div class="about-text" appScrollAnimate="fadeInUp">
              <p class="about-bio">{{ profile.bio }}</p>
              <div class="about-details">
                <div class="detail-item"><span class="detail-label">Location</span><span class="detail-value">{{ profile.location }}</span></div>
                <div class="detail-item"><span class="detail-label">Email</span><span class="detail-value">{{ profile.email }}</span></div>
                <div class="detail-item"><span class="detail-label">Status</span><span class="detail-value status">{{ profile.availability }}</span></div>
              </div>
              <div class="about-social">
                <a [href]="profile.github" target="_blank" rel="noopener" class="social-btn" aria-label="GitHub profile"><i class="fa fa-github" aria-hidden="true"></i></a>
                <a [href]="profile.linkedin" target="_blank" rel="noopener" class="social-btn" aria-label="LinkedIn profile"><i class="fa fa-linkedin" aria-hidden="true"></i></a>
                <a [href]="'mailto:' + profile.email" class="social-btn" aria-label="Send email"><i class="fa fa-envelope" aria-hidden="true"></i></a>
              </div>
            </div>
            <div class="about-stats" appScrollAnimate="fadeInUp" [delay]="0.2">
              <div class="stat-card"><span class="stat-number">8+</span><span class="stat-label">Years Exp</span></div>
              <div class="stat-card"><span class="stat-number">20+</span><span class="stat-label">Projects</span></div>
              <div class="stat-card"><span class="stat-number">12</span><span class="stat-label">Skills</span></div>
              <div class="stat-card"><span class="stat-number">4</span><span class="stat-label">Certifications</span></div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .about-section { padding: 4rem 0; }
    .about-content { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
    .about-bio { font-size: 0.95rem; color: #a0a0c0; line-height: 1.8; margin-bottom: 2rem; }
    .about-details { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
    .detail-item { display: flex; gap: 1rem; }
    .detail-label { font-family: 'Press Start 2P', cursive; font-size: 0.5rem; color: #ff2d95; min-width: 80px; }
    .detail-value { font-family: 'Share Tech Mono', monospace; font-size: 0.8rem; color: #e0e0ff; }
    .detail-value.status { color: #00ff41; }
    .about-social { display: flex; gap: 0.75rem; }
    .social-btn { width: 40px; height: 40px; border: 1px solid rgba(255,45,149,0.3); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #a0a0c0; transition: all 0.3s ease; }
    .social-btn:hover { color: #00d4ff; border-color: #00d4ff; box-shadow: 0 0 10px rgba(0,212,255,0.3); }
    .about-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .stat-card { background: #16163a; border: 1px solid rgba(255,45,149,0.2); border-radius: 12px; padding: 1.5rem; text-align: center; transition: box-shadow 0.3s ease; }
    .stat-card:hover { box-shadow: 0 0 15px rgba(255,45,149,0.2); }
    .stat-number { display: block; font-family: 'Press Start 2P', cursive; font-size: 1.5rem; color: #ff2d95; margin-bottom: 0.5rem; text-shadow: 0 0 10px rgba(255,45,149,0.4); }
    .stat-label { font-family: 'Share Tech Mono', monospace; font-size: 0.7rem; color: #606080; }
    @media (max-width: 768px) { .about-content { grid-template-columns: 1fr; } }
  `]
})
export class AboutComponent {
  private portfolio = inject(PortfolioService);
  protected profile$ = this.portfolio.getProfile();
  constructor() { document.title = 'About | Porta Portfolio'; }
}