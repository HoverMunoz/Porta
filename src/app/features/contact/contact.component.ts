import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SectionTitleComponent } from '../../shared/components/section-title.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, SectionTitleComponent],
  template: `
    <section class="contact-section" aria-label="Contact">
      <div class="container">
        <app-section-title number="08" title="Contact" subtitle="Let's work together"></app-section-title>
        <div class="contact-content">
          <div class="contact-info">
            <h3 class="info-title">Get in touch</h3>
            <p class="info-text">Have a project in mind or just want to say hi? Fill out the form and I'll get back to you ASAP.</p>
            <div class="info-items">
              <div class="info-item">
                <i class="fa fa-envelope" aria-hidden="true"></i>
                <span>hello&#64;porta.dev</span>
              </div>
              <div class="info-item">
                <i class="fa fa-map-marker" aria-hidden="true"></i>
                <span>Remote / Worldwide</span>
              </div>
              <div class="info-item">
                <i class="fa fa-clock-o" aria-hidden="true"></i>
                <span>Available for new projects</span>
              </div>
            </div>
          </div>
          <form class="contact-form" (ngSubmit)="onSubmit()" #contactForm="ngForm">
            <div class="form-group">
              <label class="form-label" for="name">Name</label>
              <input type="text" id="name" class="form-control" name="name" [(ngModel)]="formData.name" required placeholder="Your name">
            </div>
            <div class="form-group">
              <label class="form-label" for="email">Email</label>
              <input type="email" id="email" class="form-control" name="email" [(ngModel)]="formData.email" required placeholder="your@email.com">
            </div>
            <div class="form-group">
              <label class="form-label" for="subject">Subject</label>
              <input type="text" id="subject" class="form-control" name="subject" [(ngModel)]="formData.subject" required placeholder="Project collaboration">
            </div>
            <div class="form-group">
              <label class="form-label" for="message">Message</label>
              <textarea id="message" class="form-control" name="message" [(ngModel)]="formData.message" rows="5" required placeholder="Tell me about your project..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-send" [disabled]="contactForm.invalid">
              <i class="fa fa-send" aria-hidden="true"></i> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      padding: 4rem 0;
    }
    .contact-content {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 3rem;
      max-width: 900px;
      margin: 0 auto;
    }
    .info-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.65rem;
      color: #e0e0ff;
      margin-bottom: 1rem;
    }
    .info-text {
      font-size: 0.85rem;
      color: #a0a0c0;
      line-height: 1.6;
      margin-bottom: 2rem;
    }
    .info-items {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .info-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.8rem;
      color: #e0e0ff;
    }
    .info-item i {
      width: 20px;
      color: #ff2d95;
    }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .form-label {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.5rem;
      color: #a0a0c0;
      margin-bottom: 0.35rem;
    }
    .btn-send {
      align-self: flex-start;
    }
    @media (max-width: 768px) {
      .contact-content {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent {
  protected formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  constructor() {
    document.title = 'Contact | Porta Portfolio';
  }

  protected onSubmit(): void {
    if (this.formData.name && this.formData.email && this.formData.subject && this.formData.message) {
      const mailto = `mailto:hello@porta.dev?subject=${encodeURIComponent(this.formData.subject)}&body=${encodeURIComponent(`From: ${this.formData.name} (${this.formData.email})\n\n${this.formData.message}`)}`;
      window.location.href = mailto;
    }
  }
}