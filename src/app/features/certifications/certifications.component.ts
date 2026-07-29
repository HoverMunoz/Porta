import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animation.directive';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [AsyncPipe, SectionTitleComponent, ScrollAnimateDirective],
  template: `
    <section class="certifications-section" aria-label="Certifications">
      <div class="container">
        <app-section-title number="06" title="Certifications" subtitle="Professional credentials"></app-section-title>
        @if (certifications$ | async; as certifications) {
          <div class="certs-grid">
            @for (cert of certifications; track cert.id) {
              <div class="cert-card" appScrollAnimate="scaleIn">
                <div class="cert-icon"><i [class]="cert.icon" role="img" aria-label="{{ cert.name }} icon"></i></div>
                <div class="cert-info">
                  <h3 class="cert-name">{{ cert.name }}</h3>
                  <p class="cert-issuer">{{ cert.issuer }}</p>
                  <p class="cert-date">{{ cert.date }}</p>
                </div>
                <span class="cert-status" [class.current]="cert.status === 'current'" [class.valid]="cert.status === 'valid'">{{ cert.status }}</span>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .certifications-section { padding: 4rem 0; }
    .certs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1rem; }
    .cert-card { background: #16163a; border: 1px solid rgba(255,45,149,0.2); border-radius: 8px; padding: 1.25rem; display: flex; align-items: center; gap: 1rem; transition: box-shadow 0.3s ease; }
    .cert-card:hover { box-shadow: 0 0 15px rgba(255,45,149,0.15); }
    .cert-icon { width: 48px; height: 48px; border: 1px solid rgba(0,212,255,0.3); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: #00d4ff; flex-shrink: 0; }
    .cert-info { flex: 1; }
    .cert-name { font-family: 'Share Tech Mono', monospace; font-size: 0.8rem; color: #e0e0ff; margin: 0 0 0.25rem; }
    .cert-issuer { font-size: 0.7rem; color: #a0a0c0; margin: 0; }
    .cert-date { font-size: 0.65rem; color: #606080; margin: 0.15rem 0 0; }
    .cert-status { font-family: 'Press Start 2P', cursive; font-size: 0.4rem; padding: 0.3rem 0.5rem; border-radius: 4px; text-transform: uppercase; flex-shrink: 0; }
    .cert-status.current { background: rgba(0,255,65,0.15); color: #00ff41; }
    .cert-status.valid { background: rgba(0,212,255,0.15); color: #00d4ff; }
  `]
})
export class CertificationsComponent {
  private portfolio = inject(PortfolioService);
  protected certifications$ = this.portfolio.getCertifications();
  constructor() { document.title = 'Certifications | Porta Portfolio'; }
}