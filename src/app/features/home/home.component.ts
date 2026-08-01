import { Component, inject, signal, AfterViewInit, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { EmailService } from '../../services/email.service';
import { SectionTitleComponent } from '../../shared/components/section-title.component';
import { SkillBarComponent } from '../../shared/components/skill-bar.component';
import { ProjectCardComponent } from '../../shared/components/project-card.component';
import { TimelineItemComponent } from '../../shared/components/timeline-item.component';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animation.directive';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { Skill } from '../../models/portfolio.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    SectionTitleComponent,
    SkillBarComponent,
    ProjectCardComponent,
    TimelineItemComponent,
    ScrollAnimateDirective
  ],
  template: `
    <!-- Hero Section -->
    <section #hero id="home" class="hero-section" aria-label="Introduction">
      <div class="hero-bg"></div>
       <div class="container hero-content">
         @if (profile$ | async; as profile) {
           <p class="hero-greeting">{{ 'hero.greeting' | translate }}</p>
           <h1 class="hero-name">{{ profile.name }}</h1>
           <p class="hero-title">{{ profile.title }}</p>
         }
         <p class="hero-description">{{ 'hero.description' | translate }}</p>
         <div class="terminal" aria-label="Retro terminal animation">
          <div class="terminal-header">
            <div class="terminal-dots">
              <span class="dot close"></span>
              <span class="dot minimize"></span>
              <span class="dot maximize"></span>
            </div>
            <div class="terminal-title">{{ 'hero.terminal' | translate }}</div>
          </div>
          <div class="terminal-body">
            <div class="terminal-line">
              <span class="prompt">{{ 'hero.prompt' | translate }}</span>
              <span class="command" [textContent]="typedCommand"></span>
              <span class="cursor" *ngIf="showCursor"></span>
            </div>
            <div class="terminal-output" [textContent]="terminalOutput"></div>
          </div>
        </div>
        <div class="hero-buttons">
          @if (profile$ | async; as profile) {
            <a [href]="profile.cvUrl || '#'" class="btn btn-primary" download>
              <i class="fa fa-download" aria-hidden="true"></i> {{ 'hero.buttons.cv' | translate }}
            </a>
            <a href="#projects" class="btn btn-secondary" (click)="scrollTo($event, 'projects')">
              <i class="fa fa-folder-open" aria-hidden="true"></i> {{ 'hero.buttons.projects' | translate }}
            </a>
            <a href="#contact" class="btn btn-outline" (click)="scrollTo($event, 'contact')">
              <i class="fa fa-envelope" aria-hidden="true"></i> {{ 'hero.buttons.contact' | translate }}
            </a>
          }
        </div>
        <div class="hero-stats">
          <div class="stat" *ngFor="let stat of stats">
            <span class="stat-number">{{ stat.value }}</span>
            <span class="stat-label">{{ 'stats.' + stat.key | translate }}</span>
          </div>
        </div>
        <a href="#about" class="scroll-indicator" aria-label="Scroll to about section" (click)="scrollTo($event, 'about')">
          <span class="arrow"></span>
          <span class="scroll-text">{{ 'hero.scroll' | translate }}</span>
        </a>
      </div>
    </section>

    <!-- About Section -->
    <section #about id="about" class="about-section" aria-label="About me" appScrollAnimate="fadeInUp">
      <div class="container">
        <app-section-title number="01" [title]="'about.title' | translate" [subtitle]="'about.subtitle' | translate"></app-section-title>
        <div class="about-content">
          <div class="about-main">
            <div class="objective-card">
              <h3 class="objective-title">{{ 'about.objective' | translate }}</h3>
              <p class="objective-text">{{ professionalObjective$ | async }}</p>
            </div>
            @if (profile$ | async; as profile) {
              <p class="bio">{{ profile.bio }}</p>
              <div class="about-details">
                <div class="detail-item">
                  <span class="detail-label">{{ 'about.location' | translate }}</span>
                  <span class="detail-value">{{ profile.location }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">{{ 'about.email' | translate }}</span>
                  <a class="detail-value" href="mailto:{{ profile.email }}">{{ profile.email }}</a>
                </div>
                <div class="detail-item">
                  <span class="detail-label">{{ 'about.phone' | translate }}</span>
                  <span class="detail-value">{{ profile.phone }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">{{ 'about.availabilityLabel' | translate }}</span>
                  <span class="detail-value" [class.available]="!!profile.availability">
                    {{ 'about.availability' | translate }}
                  </span>
                </div>
              </div>
            }
          </div>
          <div class="about-stats">
            <div class="stat-card" *ngFor="let stat of stats">
              <span class="stat-number">{{ stat.value }}</span>
              <span class="stat-label">{{ 'stats.' + stat.key | translate }}</span>
            </div>
          </div>
        </div>
        <div class="about-social">
          @if (profile$ | async; as profile) {
            @if (profile.github) {
              <a [href]="profile.github" target="_blank" rel="noopener" class="social-link" aria-label="GitHub">
                <i class="fa fa-github" aria-hidden="true"></i>
              </a>
            }
            @if (profile.linkedin) {
              <a [href]="profile.linkedin" target="_blank" rel="noopener" class="social-link" aria-label="LinkedIn">
                <i class="fa fa-linkedin" aria-hidden="true"></i>
              </a>
            }
            @if (profile.email) {
              <a [href]="'mailto:' + profile.email" class="social-link" aria-label="Email">
                <i class="fa fa-envelope" aria-hidden="true"></i>
              </a>
            }
          }
        </div>
      </div>
    </section>

     <!-- Experience Section -->
     <section #experience id="experience" class="experience-section" aria-label="Experience" appScrollAnimate="fadeInUp">
       <div class="container">
         <app-section-title number="02" [title]="'experience.title' | translate" [subtitle]="'experience.subtitle' | translate"></app-section-title>
         @if (experience$ | async; as experience) {
            <div class="timeline">
              @for (exp of experience; track exp.id) {
                <app-timeline-item
                  [title]="exp.position"
                  [subtitle]="exp.company"
                  [dateStart]="exp.startDate"
                  [dateEnd]="exp.endDate"
                  [location]="exp.location"
                  [tags]="exp.technologies"
                  appScrollAnimate="fadeInUp"
                >
                  <ul>
                    @for (desc of exp.description; track desc) {
                      <li>{{ desc }}</li>
                    }
                  </ul>
                </app-timeline-item>
              }
            </div>
         }
       </div>
     </section>

     <!-- Skills Section -->
     <section #skills id="skills" class="skills-section" aria-label="Skills" appScrollAnimate="fadeInUp">
       <div class="container">
         <app-section-title number="03" [title]="'skills.title' | translate" [subtitle]="'skills.subtitle' | translate"></app-section-title>
         @if (skills$ | async; as skills) {
           @let primary = primarySkills(skills);
           @let additional = additionalSkills(skills);
           <div class="skills-grid" id="skills-primary">
             @for (skill of primary; track skill.id) {
               <div appScrollAnimate="fadeInUp" [delay]="skillDelay($index)">
                 <app-skill-bar [name]="skill.name" [level]="skill.level" [icon]="skill.icon" [description]="skill.description"></app-skill-bar>
               </div>
             }
           </div>
           @if (additional.length) {
             @if (showAllSkills()) {
               <div id="skills-additional" class="skills-grid skills-additional" role="region" [attr.aria-label]="('skills.additionalLabel' | translate)">
                 @for (skill of additional; track skill.id) {
                   <div appScrollAnimate="fadeInUp" [delay]="skillDelay($index)">
                     <app-skill-bar [name]="skill.name" [level]="skill.level" [icon]="skill.icon" [description]="skill.description"></app-skill-bar>
                   </div>
                 }
               </div>
             }
             <div class="skills-toggle-wrap">
               <button type="button" class="btn skills-toggle" (click)="toggleSkills()"
                 [attr.aria-expanded]="showAllSkills()"
                 [attr.aria-controls]="'skills-additional'">
                 <i class="fa" [ngClass]="showAllSkills() ? 'fa-minus' : 'fa-plus'" aria-hidden="true"></i>
                 {{ (showAllSkills() ? 'skills.showLess' : 'skills.showMore') | translate }}
               </button>
             </div>
           }
         }
         @if (softSkills$ | async; as softSkills) {
           <div class="soft-skills-section">
             <h3 class="section-subtitle">{{ 'skills.softTitle' | translate }}</h3>
             <div class="soft-skills-grid">
               @for (skill of softSkills; track skill) {
                 <span class="soft-skill-tag">{{ skill }}</span>
               }
             </div>
           </div>
         }
       </div>
     </section>

     <!-- Projects Section -->
     <section #projects id="projects" class="projects-section" aria-label="Projects" appScrollAnimate="fadeInUp">
       <div class="container">
         <app-section-title number="04" [title]="'projects.title' | translate" [subtitle]="'projects.subtitle' | translate"></app-section-title>
         @if (projects$ | async; as projects) {
             <div class="projects-grid">
               @for (project of projects; track project.id) {
                 <div appScrollAnimate="scaleIn" [delay]="projectDelay($index)">
                   <app-project-card [project]="project" [featured]="project.featured"></app-project-card>
                 </div>
               }
             </div>
         }
       </div>
     </section>

    <!-- Education Section -->
    <section #education id="education" class="education-section" aria-label="Education" appScrollAnimate="fadeInUp">
      <div class="container">
        <app-section-title number="05" [title]="'education.title' | translate" [subtitle]="'education.subtitle' | translate"></app-section-title>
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
                appScrollAnimate="fadeInUp"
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

    <!-- Training Section -->
    <section #training id="training" class="training-section" aria-label="Training" appScrollAnimate="fadeInUp">
      <div class="container">
        <app-section-title number="06" [title]="'training.title' | translate" [subtitle]="'training.subtitle' | translate"></app-section-title>
        @if (training$ | async; as training) {
          <div class="certs-grid">
            @for (cert of training; track cert.id) {
              <div class="cert-card card-hover" appScrollAnimate="scaleIn" [delay]="trainingDelay($index)">
                <div class="cert-icon"><i [class]="cert.icon" role="img" [attr.aria-label]="cert.name + ' icon'"></i></div>
                <div class="cert-info">
                  <h3 class="cert-name">{{ cert.name }}</h3>
                  <p class="cert-issuer">{{ cert.issuer }}</p>
                  <p class="cert-date">{{ cert.date }}</p>
                </div>
                <span class="cert-status" [class.current]="cert.status === 'current'" [class.valid]="cert.status === 'valid'">{{ 'training.status.' + cert.status | translate }}</span>
              </div>
            }
          </div>
        }
      </div>
    </section>

    <!-- Languages Section -->
    <section #languages id="languages" class="languages-mini-section" aria-label="Languages" appScrollAnimate="fadeInUp">
      <div class="container">
        <div class="languages-mini-content">
          <h3 class="section-subtitle">{{ 'languages.title' | translate }}</h3>
          @if (languages$ | async; as languages) {
            <div class="languages-mini-grid">
              @for (lang of languages; track lang.language) {
                <div class="lang-mini-card card-hover">
                  <span class="lang-name">{{ lang.language }}</span>
                  <span class="lang-level">{{ lang.level }}</span>
                  @if (lang.description) {
                    <p class="lang-desc">{{ lang.description }}</p>
                  }
                </div>
              }
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section #services id="services" class="services-section" aria-label="Services" appScrollAnimate="fadeInUp">
      <div class="container">
        <app-section-title number="07" [title]="'services.title' | translate" [subtitle]="'services.subtitle' | translate"></app-section-title>
        @if (services$ | async; as services) {
          <div class="services-grid">
            @for (service of services; track service.id) {
              <div class="service-card card-hover" appScrollAnimate="scaleIn" [delay]="serviceDelay($index)">
                <div class="service-icon">
                  <i [class]="service.icon" role="img" [attr.aria-label]="service.title + ' icon'"></i>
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

    <!-- Contact Section -->
    <section #contact id="contact" class="contact-section" aria-label="Contact" appScrollAnimate="fadeInUp">
      <div class="container">
        <app-section-title number="08" [title]="'contact.title' | translate" [subtitle]="'contact.subtitle' | translate"></app-section-title>
        <div class="contact-content">
          <div class="contact-info">
            <h3 class="info-title">{{ 'contact.heading' | translate }}</h3>
            <p class="info-text">{{ 'contact.text' | translate }}</p>
            <div class="info-items">
              <div class="info-item">
                <i class="fa fa-map-marker" aria-hidden="true"></i>
                <span>{{ 'contact.location' | translate }}</span>
              </div>
              <div class="info-item">
                <i class="fa fa-clock-o" aria-hidden="true"></i>
                <span>{{ 'contact.availability' | translate }}</span>
              </div>
            </div>
          </div>
          <form class="contact-form" (ngSubmit)="onSubmit()" #contactForm="ngForm">
            <input type="text" class="honeypot" name="honeypot" [(ngModel)]="formData.honeypot" autocomplete="off" tabindex="-1" aria-hidden="true">
            <div class="form-group">
              <label class="form-label" for="name">{{ 'contact.nameLabel' | translate }}</label>
              <input type="text" id="name" class="form-control" name="name" autocomplete="name" [(ngModel)]="formData.name" required maxlength="120" [placeholder]="'contact.namePlaceholder' | translate">
            </div>
            <div class="form-group">
              <label class="form-label" for="email">{{ 'contact.emailLabel' | translate }}</label>
              <input type="email" id="email" class="form-control" name="email" autocomplete="email" [(ngModel)]="formData.email" required pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" maxlength="254" [placeholder]="'contact.emailPlaceholder' | translate">
            </div>
            <div class="form-group">
              <label class="form-label" for="subject">{{ 'contact.subjectLabel' | translate }}</label>
              <input type="text" id="subject" class="form-control" name="subject" [(ngModel)]="formData.subject" required maxlength="150" [placeholder]="'contact.subjectPlaceholder' | translate">
            </div>
            <div class="form-group">
              <label class="form-label" for="message">{{ 'contact.messageLabel' | translate }}</label>
              <textarea id="message" class="form-control" name="message" [(ngModel)]="formData.message" rows="5" required maxlength="5000" [placeholder]="'contact.messagePlaceholder' | translate"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-send" [disabled]="contactForm.invalid || sending()">
              @if (sending()) {
                <i class="fa fa-circle-o-notch fa-spin" aria-hidden="true"></i>
              } @else {
                <i class="fa fa-send" aria-hidden="true"></i>
              }
              {{ sending() ? ('contact.sending' | translate) : ('contact.send' | translate) }}
            </button>
            @if (submitSuccess()) {
              <p class="form-status form-status--success" role="status">
                <i class="fa fa-check-circle" aria-hidden="true"></i> {{ 'contact.success' | translate }}
              </p>
            }
            @if (submitError()) {
              <p class="form-status form-status--error" role="alert">
                <i class="fa fa-exclamation-triangle" aria-hidden="true"></i> {{ submitError() | translate }}
              </p>
            }
          </form>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Base Section Styles */
    section {
      position: relative;
    }

    /* Hero Section */
    .hero-section {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      padding-top: 80px;
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
      background: radial-gradient(ellipse at center, transparent 0%, rgba(10, 10, 26, 0.45) 100%);
      pointer-events: none;
    }

     .hero-content {
       position: relative;
       z-index: 1;
       text-align: center;
       max-width: 800px;
       padding: 2rem;
     }

     .hero-name {
       margin: 0 0 0.75rem;
       color: var(--text-primary);
       font-family: 'Press Start 2P', cursive;
       font-size: clamp(1.1rem, 3vw, 2rem);
       line-height: 1.5;
       text-shadow: 0 0 15px var(--shadow-primary);
     }

     .hero-greeting {
       margin: 0 0 0.5rem;
       font-family: 'Share Tech Mono', monospace;
       font-size: clamp(0.85rem, 1.5vw, 1rem);
       color: var(--text-muted);
       text-transform: uppercase;
       letter-spacing: 0.25em;
     }

     .hero-title {
       margin: 0 0 0.75rem;
       color: var(--accent-secondary);
       font-family: 'Share Tech Mono', monospace;
       font-size: clamp(1rem, 2vw, 1.35rem);
     }

     .hero-description {
       max-width: 680px;
       margin: 0 auto 1.5rem;
       color: var(--text-secondary);
       font-size: 1rem;
       line-height: 1.7;
     }

     .terminal {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      box-shadow: 0 0 20px var(--shadow-primary), 0 0 40px var(--shadow-secondary), inset 0 1px 0 rgba(255,255,255,0.05);
      backdrop-filter: blur(10px);
      overflow: hidden;
      max-width: 700px;
      margin: 0 auto 2rem;
    }

    .terminal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      background: var(--bg-card);
      border-bottom: 1px solid var(--border-color);
    }

    .terminal-dots {
      display: flex;
      gap: 0.5rem;
    }

    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .dot.close { background: #ff5f56; }
    .dot.minimize { background: #ffbd2e; }
    .dot.maximize { background: #27c93f; }

    .terminal-title {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.75rem;
      color: var(--text-secondary);
    }

    .terminal-body {
      padding: 1.5rem;
      text-align: left;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.85rem;
      line-height: 1.8;
      color: var(--text-primary);
    }

    .terminal-line {
      margin-bottom: 1rem;
    }

    .prompt {
      color: var(--accent-secondary);
      margin-right: 0.5rem;
    }

    .command {
      color: var(--accent-primary);
      font-family: 'Press Start 2P', cursive;
      font-size: 0.7rem;
    }

    .cursor {
      display: inline-block;
      width: 8px;
      height: 1rem;
      background: var(--accent-primary);
      animation: blink 1s infinite;
      margin-left: 2px;
      vertical-align: text-bottom;
    }

    @keyframes blink {
      0%, 50% { opacity: 1; }
      51%, 100% { opacity: 0; }
    }

    .terminal-output {
      color: var(--text-secondary);
      font-size: 0.75rem;
      line-height: 1.6;
    }

    .hero-stats {
      display: flex;
      justify-content: center;
      gap: 3rem;
      flex-wrap: wrap;
      margin-bottom: 2rem;
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-family: 'Press Start 2P', cursive;
      font-size: 2.5rem;
      color: var(--accent-primary);
      text-shadow: 0 0 20px var(--shadow-primary);
      line-height: 1;
    }

    .stat-label {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }

    .scroll-indicator {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-secondary);
      text-decoration: none;
      font-family: 'Press Start 2P', cursive;
      font-size: 0.55rem;
      animation: bounce 2s infinite;
    }

    .arrow {
      width: 24px;
      height: 24px;
      border-right: 2px solid var(--accent-primary);
      border-bottom: 2px solid var(--accent-primary);
      transform: rotate(45deg);
      animation: arrowBounce 1.5s infinite;
    }

    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-10px); }
      60% { transform: translateY(-5px); }
    }

    @keyframes arrowBounce {
      0%, 100% { opacity: 0.5; transform: rotate(45deg) translateY(0); }
      50% { opacity: 1; transform: rotate(45deg) translateY(5px); }
    }

    .scroll-text {
      letter-spacing: 0.2em;
    }

    /* Section Base Styles */
    .about-section,
    .skills-section,
    .projects-section,
    .experience-section,
    .education-section,
    .training-section,
    .languages-mini-section,
    .services-section,
    .contact-section {
      padding: var(--spacing-8) 0;
      position: relative;
    }

    .about-section { background: color-mix(in srgb, var(--bg-primary) 80%, transparent); }
    .skills-section { background: color-mix(in srgb, var(--bg-secondary) 80%, transparent); }
    .projects-section { background: color-mix(in srgb, var(--bg-primary) 80%, transparent); }
    .experience-section { background: color-mix(in srgb, var(--bg-secondary) 80%, transparent); }
    .education-section { background: color-mix(in srgb, var(--bg-primary) 80%, transparent); }
    .training-section { background: color-mix(in srgb, var(--bg-secondary) 80%, transparent); }
    .services-section { background: color-mix(in srgb, var(--bg-primary) 80%, transparent); }
    .contact-section { background: color-mix(in srgb, var(--bg-secondary) 80%, transparent); }

    /* About Section */
    .about-content {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
      gap: 3rem;
      align-items: start;
      max-width: 1000px;
      margin: 0 auto;
    }

    .bio {
      font-size: 1rem;
      line-height: 1.8;
      color: var(--text-secondary);
      margin-bottom: 2rem;
      white-space: pre-line;
      overflow-wrap: anywhere;
    }

    .about-details {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem 1rem;
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .detail-item:hover {
      border-color: var(--border-color);
      box-shadow: 0 0 15px var(--shadow-primary);
    }

    .detail-label {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.5rem;
      color: var(--text-muted);
      min-width: 80px;
    }

    .detail-value {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.85rem;
      color: var(--text-primary);
      overflow-wrap: anywhere;
    }

    .detail-value.available {
      color: var(--accent-success);
    }

    .about-stats {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .stat-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
      text-align: center;
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      box-shadow: 0 0 20px var(--shadow-primary);
      transform: translateY(-2px);
    }

    .stat-card .stat-number {
      font-size: 2rem;
    }

    .stat-card .stat-label {
      font-size: 0.65rem;
    }

    .about-social {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-top: 2rem;
    }

    .social-link {
      width: 48px;
      height: 48px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      color: var(--accent-primary);
      transition: all 0.3s ease;
    }

    .social-link:hover {
      background: color-mix(in srgb, var(--accent-primary) 10%, transparent);
      border-color: var(--accent-primary);
      box-shadow: 0 0 15px var(--shadow-primary);
      transform: translateY(-2px);
    }

    /* Skills Section */
    .skills-grid {
      max-width: 800px;
      margin: 0 auto;
    }

    .skills-toggle-wrap {
      display: flex;
      justify-content: center;
      margin-top: var(--spacing-4);
    }

    .skills-toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: transparent;
      color: var(--text-primary);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 0.65rem 1.25rem;
      font-family: 'Press Start 2P', cursive;
      font-size: 0.55rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .skills-toggle i {
      color: var(--accent-primary);
      font-size: 0.6rem;
      transition: transform 0.3s ease;
    }

    .skills-toggle:hover {
      border-color: var(--accent-primary);
      color: var(--accent-primary);
      box-shadow: 0 0 15px var(--shadow-primary);
      transform: translateY(-2px);
    }

    .skills-toggle:active {
      transform: translateY(0);
    }

    .skills-additional {
      margin-top: var(--spacing-4);
    }

    /* Projects Section */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 1.5rem;
    }

    /* Experience & Education Timeline */
    .timeline {
      max-width: 800px;
      margin: 0 auto;
    }

    /* Certifications Section */
    .certs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1rem;
    }

    .cert-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .cert-icon {
      width: 48px;
      height: 48px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      color: var(--accent-secondary);
      flex-shrink: 0;
    }

    .cert-info { flex: 1; }
    .cert-name { font-family: 'Share Tech Mono', monospace; font-size: 0.8rem; color: var(--text-primary); margin: 0 0 0.25rem; }
    .cert-issuer { font-size: 0.7rem; color: var(--text-secondary); margin: 0; }
    .cert-date { font-size: 0.65rem; color: var(--text-muted); margin: 0.15rem 0 0; }
    .cert-status {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.4rem;
      padding: 0.3rem 0.5rem;
      border-radius: 4px;
      text-transform: uppercase;
      flex-shrink: 0;
    }
    .cert-status.current { background: color-mix(in srgb, var(--accent-success) 15%, transparent); color: var(--accent-success); }
    .cert-status.valid { background: color-mix(in srgb, var(--accent-secondary) 15%, transparent); color: var(--accent-secondary); }

    /* Services Section */
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .service-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 2rem;
      text-align: center;
    }

    .service-icon {
      width: 60px;
      height: 60px;
      margin: 0 auto 1rem;
      border: 2px solid var(--border-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      color: var(--accent-primary);
    }

    .service-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.65rem;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
      line-height: 1.4;
    }

    .service-desc {
      font-size: 0.8rem;
      color: var(--text-secondary);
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
      color: var(--accent-success);
      padding: 0.3rem 0.6rem;
      border: 1px solid var(--border-color);
      border-radius: 4px;
    }

    .service-duration {
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.7rem;
      color: var(--accent-secondary);
      padding: 0.3rem 0.6rem;
      border: 1px solid var(--border-color);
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
      color: var(--text-secondary);
      padding: 0.35rem 0;
      border-bottom: 1px solid var(--border-light);
    }

    .service-features li:last-child { border-bottom: none; }
    .service-features li::before {
      content: '>';
      color: var(--accent-secondary);
      margin-right: 0.5rem;
      font-family: 'Share Tech Mono', monospace;
    }

    /* Contact Section */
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
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    .info-text {
      font-size: 0.85rem;
      color: var(--text-secondary);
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
      color: var(--text-primary);
    }

    .info-item i { width: 20px; color: var(--accent-primary); }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .honeypot {
      position: absolute;
      left: -9999px;
      opacity: 0;
      height: 0;
      overflow: hidden;
    }

    .form-status {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.8rem;
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
    }

    .form-status--success {
      color: var(--accent-success);
      background: color-mix(in srgb, var(--accent-success) 10%, transparent);
      border: 1px solid var(--accent-success);
    }

    .form-status--error {
      color: var(--accent-danger);
      background: color-mix(in srgb, var(--accent-danger) 10%, transparent);
      border: 1px solid var(--accent-danger);
    }

    .form-label {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.5rem;
      color: var(--text-secondary);
      margin-bottom: 0.35rem;
      display: block;
    }

    .form-control {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 0.75rem 1rem;
      color: var(--text-primary);
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.85rem;
      transition: all 0.3s ease;
      width: 100%;
    }

    .form-control:focus {
      outline: none;
      border-color: var(--accent-primary);
      box-shadow: 0 0 15px var(--shadow-primary);
    }

    .form-control::placeholder { color: var(--text-muted); }

    .btn-send { align-self: flex-start; }

    /* Hero Buttons */
    .hero-buttons {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 2rem;
    }

    .hero-buttons .btn {
      padding: 0.75rem 1.5rem;
      font-family: 'Press Start 2P', cursive;
      font-size: 0.55rem;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .hero-buttons .btn-primary {
      background: var(--accent-primary);
      color: var(--bg-primary);
      border: 1px solid var(--accent-primary);
    }

    .hero-buttons .btn-primary:hover {
      box-shadow: 0 0 20px var(--shadow-primary);
      transform: translateY(-2px);
    }

    .hero-buttons .btn-secondary {
      background: transparent;
      color: var(--accent-secondary);
      border: 1px solid var(--accent-secondary);
    }

    .hero-buttons .btn-secondary:hover {
      box-shadow: 0 0 20px var(--shadow-secondary);
      transform: translateY(-2px);
    }

    .hero-buttons .btn-outline {
      background: transparent;
      color: var(--text-primary);
      border: 1px solid var(--border-color);
    }

    .hero-buttons .btn-outline:hover {
      border-color: var(--accent-primary);
      box-shadow: 0 0 15px var(--shadow-primary);
      transform: translateY(-2px);
    }

    /* Objective Card */
    .objective-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      transition: all 0.3s ease;
    }

    .objective-card:hover {
      box-shadow: 0 0 20px var(--shadow-primary);
    }

    .objective-title {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.55rem;
      color: var(--accent-primary);
      margin-bottom: 1rem;
    }

    .objective-text {
      font-size: 0.85rem;
      color: var(--text-secondary);
      line-height: 1.7;
      white-space: pre-line;
    }

    /* Soft Skills */
    .soft-skills-section {
      max-width: 800px;
      margin: 2rem auto 0;
      text-align: center;
    }

    .section-subtitle {
      font-family: 'Press Start 2P', cursive;
      font-size: 0.55rem;
      color: var(--accent-secondary);
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .soft-skills-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
    }

    .soft-skill-tag {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 20px;
      padding: 0.5rem 1rem;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.75rem;
      color: var(--text-primary);
      transition: all 0.3s ease;
    }

    .soft-skill-tag:hover {
      border-color: var(--accent-secondary);
      box-shadow: 0 0 10px var(--shadow-secondary);
      transform: translateY(-2px);
    }

    /* Languages Mini Section */
    .languages-mini-section {
      background: color-mix(in srgb, var(--bg-secondary) 80%, transparent);
      padding: calc(var(--spacing-8) / 2) 0;
    }

    .languages-mini-content {
      max-width: 600px;
      margin: 0 auto;
      text-align: center;
    }

    .languages-mini-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
    }

    .lang-mini-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1rem 1.5rem;
      min-width: 200px;
    }

    .lang-name {
      display: block;
      font-family: 'Press Start 2P', cursive;
      font-size: 0.5rem;
      color: var(--accent-primary);
      margin-bottom: 0.5rem;
    }

    .lang-level {
      display: block;
      font-family: 'Share Tech Mono', monospace;
      font-size: 0.75rem;
      color: var(--accent-secondary);
      margin-bottom: 0.25rem;
    }

    .lang-desc {
      font-size: 0.7rem;
      color: var(--text-muted);
      margin: 0.25rem 0 0;
      line-height: 1.4;
    }

    /* Responsive */
    @media (max-width: 992px) {
      .about-content {
        grid-template-columns: minmax(0, 1fr);
      }
      .about-stats { flex-direction: row; flex-wrap: wrap; justify-content: center; }
    }

    @media (max-width: 768px) {
      .hero-section { min-height: auto; padding: 6rem 1rem 4rem; }
      .hero-stats { gap: 1.5rem; }
      .stat-number { font-size: 1.8rem; }
      .contact-content { grid-template-columns: 1fr; }
      .projects-grid,
      .skills-grid,
      .certs-grid,
      .services-grid { grid-template-columns: 1fr; }
    }

    @media (max-width: 576px) {
      .stat-number { font-size: 1.5rem; }
      .about-stats { flex-direction: column; }
    }
  `]
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private portfolio = inject(PortfolioService);
  private emailService = inject(EmailService);
  private scrollSpy = inject(ScrollSpyService);
  private translate = inject(TranslateService);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  // Section config for navigation
  protected sectionsConfig = [
    { id: 'home', number: '00' },
    { id: 'about', number: '01' },
    { id: 'experience', number: '02' },
    { id: 'skills', number: '03' },
    { id: 'projects', number: '04' },
    { id: 'education', number: '05' },
    { id: 'training', number: '06' },
    { id: 'services', number: '07' },
    { id: 'contact', number: '08' }
  ];

  // Data observables
  protected profile$ = this.portfolio.getProfile();
  protected skills$ = this.portfolio.getSkills();
  protected softSkills$ = this.portfolio.getSoftSkills();
  protected languages$ = this.portfolio.getLanguages();
  protected professionalObjective$ = this.portfolio.getProfessionalObjective();
  protected projects$ = this.portfolio.getProjects();
  protected experience$ = this.portfolio.getExperience();
  protected education$ = this.portfolio.getEducation();
  protected training$ = this.portfolio.getTraining();
  protected services$ = this.portfolio.getServices();

  // Featured skills: only these are visible on load, the rest expand on demand
  private readonly featuredSkillIds = ['1', '4', '3', '10', '11', '13', '17', '5'];
  private readonly _showAllSkills = signal(false);
  protected readonly showAllSkills = this._showAllSkills.asReadonly();

  protected primarySkills(skills: Skill[]): Skill[] {
    return this.featuredSkillIds
      .map(id => skills.find(s => s.id === id))
      .filter((s): s is Skill => Boolean(s));
  }

  protected additionalSkills(skills: Skill[]): Skill[] {
    const featured = new Set(this.featuredSkillIds);
    return skills.filter(s => !featured.has(s.id));
  }

  protected toggleSkills(): void {
    this._showAllSkills.update(v => !v);
  }

  // Terminal animation
  protected typedCommand = '';
  protected terminalOutput = '';
  protected showCursor = true;
  private commandIndex = 0;
  private commands = [
    { cmd: 'whoami', key: 'hero.command.whoami' },
    { cmd: 'cat profile.md', key: 'hero.command.profile' },
    { cmd: './status', key: 'hero.command.status' }
  ];

  // Stats
  protected stats = [
    { value: '5+', key: 'experience', label: 'Years Exp' },
    { value: '22', key: 'technologies', label: 'Technologies' },
    { value: '3', key: 'projects', label: 'Projects' },
    { value: '7', key: 'certifications', label: 'Certifications' }
  ];

  // Form data
  protected formData = {
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: ''
  };

  protected sending = signal(false);
  protected submitSuccess = signal(false);
  protected submitError = signal('');

  // Delays for staggered animations
  skillDelay(index: number): number { return index * 100; }
  projectDelay(index: number): number { return index * 100; }
  trainingDelay(index: number): number { return index * 100; }
  serviceDelay(index: number): number { return index * 100; }

  constructor() {}

  ngAfterViewInit(): void {
    this.registerSections();
    this.zone.runOutsideAngular(() => {
      this.showCursor = true;
      this.typeCommand(this.commands[0].cmd);
    });
  }

  private typeCommand(cmd: string, i: number = 0): void {
    if (i <= cmd.length) {
      this.typedCommand = cmd.slice(0, i);
      this.cdr.detectChanges();
      setTimeout(() => this.typeCommand(cmd, i + 1), 80);
    } else {
      this.showCursor = false;
      this.cdr.detectChanges();
      setTimeout(() => this.showOutput(), 500);
    }
  }

  private showOutput(): void {
    const current = this.commands[this.commandIndex];
    this.zone.runOutsideAngular(() => {
      this.translate.get(current.key).subscribe((text: string) => {
        this.terminalOutput = text;
        this.showCursor = true;
        this.cdr.detectChanges();
        setTimeout(() => this.nextCommand(), 3000);
      });
    });
  }

  private nextCommand(): void {
    this.commandIndex = (this.commandIndex + 1) % this.commands.length;
    this.typeCommand(this.commands[this.commandIndex].cmd);
  }

  private registerSections(): void {
    this.sectionsConfig.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) {
        this.scrollSpy.register(s.id, el);
      }
    });
  }

  protected scrollTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.scrollSpy.navigateTo(sectionId);
  }

  protected async onSubmit(): Promise<void> {
    if (this.sending() || this.formData.honeypot) {
      return;
    }
    const name = this.formData.name.trim();
    const email = this.formData.email.trim();
    const subject = this.formData.subject.trim();
    const message = this.formData.message;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!name || !email || !subject || !message.trim() || !emailPattern.test(email)) {
      return;
    }
    this.sending.set(true);
    this.submitSuccess.set(false);
    this.submitError.set('');
    try {
      await this.emailService.sendContactMessage({ name, email, subject, message });
      this.formData = { name: '', email: '', subject: '', message: '', honeypot: '' };
      this.submitSuccess.set(true);
    } catch {
      this.submitError.set('contact.error');
    } finally {
      this.sending.set(false);
    }
  }

  ngOnDestroy(): void {
    this.scrollSpy.unregisterAll();
  }
}