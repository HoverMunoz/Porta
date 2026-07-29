import { Component, AfterViewInit, ElementRef, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnimationService } from '../../services/animation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero-section" aria-label="Introduction">
      <div class="hero-bg">
        <div class="grid-overlay"></div>
        <div class="scanlines"></div>
      </div>
      <div class="container hero-content">
        <div class="hero-text">
          <p class="hero-greeting" #greeting>Hello World! I'm</p>
          <h1 class="hero-name" #name>Porta</h1>
          <p class="hero-title" #title>Senior Software Engineer</p>
          <p class="hero-tagline" #tagline>Building digital experiences with retro vibes & clean code</p>
          <div class="hero-cta" #cta>
            <a routerLink="/projects" class="btn btn-primary me-3"><i class="fa fa-rocket"></i> View Projects</a>
            <a routerLink="/contact" class="btn btn-outline-primary"><i class="fa fa-envelope"></i> Contact Me</a>
          </div>
        </div>
        <div class="hero-terminal">
          <div class="terminal-window" #terminal>
            <div class="terminal-header">
              <span class="terminal-dot red"></span>
              <span class="terminal-dot yellow"></span>
              <span class="terminal-dot green"></span>
              <span class="terminal-title">portfolio.sh</span>
            </div>
            <div class="terminal-body" #terminalBody></div>
          </div>
        </div>
      </div>
      <div class="scroll-indicator">
        <span>SCROLL DOWN</span>
        <div class="scroll-arrow">&#9660;</div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section { position: relative; min-height: calc(100vh - 60px); display: flex; align-items: center; overflow: hidden; padding: 4rem 0; }
    .hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at center, rgba(255,45,149,0.08) 0%, transparent 70%); }
    .grid-overlay { position: absolute; inset: 0; background-image: linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px); background-size: 40px 40px; }
    .scanlines { position: absolute; inset: 0; background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px); pointer-events: none; }
    .hero-content { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 3rem; }
    .hero-text { flex: 1; }
    .hero-greeting { font-family: 'Share Tech Mono', monospace; font-size: 0.9rem; color: #00d4ff; margin-bottom: 0.5rem; }
    .hero-name { font-family: 'Press Start 2P', cursive; font-size: 3rem; color: #e0e0ff; margin-bottom: 0.75rem; text-shadow: 0 0 20px rgba(255,45,149,0.5), 0 0 40px rgba(255,45,149,0.3); line-height: 1.2; }
    .hero-title { font-family: 'Press Start 2P', cursive; font-size: 0.8rem; color: #ff2d95; margin-bottom: 1rem; }
    .hero-tagline { font-size: 1rem; color: #a0a0c0; line-height: 1.6; margin-bottom: 2rem; max-width: 500px; }
    .hero-cta { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .hero-terminal { flex: 0 0 400px; }
    .terminal-window { background: #0a0a1a; border: 1px solid rgba(255,45,149,0.3); border-radius: 8px; overflow: hidden; box-shadow: 0 0 30px rgba(255,45,149,0.15); }
    .terminal-header { padding: 0.5rem 0.75rem; background: rgba(255,255,255,0.05); display: flex; align-items: center; gap: 0.4rem; border-bottom: 1px solid rgba(255,45,149,0.2); }
    .terminal-dot { width: 10px; height: 10px; border-radius: 50%; }
    .terminal-dot.red { background: #ff0044; }
    .terminal-dot.yellow { background: #ffd700; }
    .terminal-dot.green { background: #00ff41; }
    .terminal-title { font-family: 'Share Tech Mono', monospace; font-size: 0.7rem; color: #606080; margin-left: 0.5rem; }
    .terminal-body { padding: 1rem; font-family: 'Share Tech Mono', monospace; font-size: 0.8rem; min-height: 220px; }
    .terminal-body p { margin: 0 0 0.25rem; line-height: 1.5; color: #a0a0c0; }
    .terminal-body .prompt { color: #00ff41; }
    .terminal-body .cmd { color: #e0e0ff; }
    .terminal-body .output { color: #a0a0c0; padding-left: 1rem; }
    .terminal-body .cursor { color: #00d4ff; animation: blink 1s step-end infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    .scroll-indicator { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); text-align: center; z-index: 1; }
    .scroll-indicator span { font-family: 'Press Start 2P', cursive; font-size: 0.45rem; color: #606080; display: block; margin-bottom: 0.5rem; }
    .scroll-arrow { color: #ff2d95; font-size: 0.8rem; animation: bounce 2s infinite; }
    @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
    @media (max-width: 768px) {
      .hero-content { flex-direction: column; text-align: center; }
      .hero-name { font-size: 2rem; }
      .hero-terminal { flex: 0 0 auto; width: 100%; max-width: 400px; }
      .hero-cta { justify-content: center; }
      .hero-tagline { max-width: 100%; }
    }
  `]
})
export class HomeComponent implements AfterViewInit {
  private animation = inject(AnimationService);

  @ViewChild('greeting') greeting!: ElementRef;
  @ViewChild('name') name!: ElementRef;
  @ViewChild('title') title!: ElementRef;
  @ViewChild('tagline') tagline!: ElementRef;
  @ViewChild('cta') cta!: ElementRef;
  @ViewChild('terminalBody') terminalBody!: ElementRef;

  constructor() {
    document.title = 'Porta | Senior Software Engineer';
  }

  ngAfterViewInit(): void {
    this.animation.fadeIn(this.greeting, 0.2);
    this.animation.fadeIn(this.name, 0.4);
    this.animation.fadeIn(this.title, 0.6);
    this.animation.fadeIn(this.tagline, 0.8);
    this.animation.fadeIn(this.cta, 1.0);

    setTimeout(() => this.typeTerminal(), 1200);
  }

  private typeTerminal(): void {
    const lines = [
      { text: '<span class="prompt">$</span> <span class="cmd">whoami</span>', delay: 600 },
      { text: '<span class="output">Porta — Senior Software Engineer</span>', delay: 800 },
      { text: '<span class="prompt">$</span> <span class="cmd">cat skills.txt</span>', delay: 600 },
      { text: '<span class="output">Angular · TypeScript · Node.js · Cloud</span>', delay: 800 },
      { text: '<span class="prompt">$</span> <span class="cmd">./status.sh</span>', delay: 600 },
      { text: '<span class="output" style="color:#00ff41">Available for new projects</span>', delay: 800 },
      { text: '<span class="prompt">$</span> <span class="cursor">|</span>', delay: 300 }
    ];

    let lineIndex = 0;
    const el = this.terminalBody.nativeElement;

    const addLine = () => {
      if (lineIndex >= lines.length) return;
      const line = document.createElement('p');
      line.innerHTML = lines[lineIndex].text;
      el.appendChild(line);
      lineIndex++;
      setTimeout(addLine, lines[lineIndex - 1].delay);
    };

    addLine();
  }
}