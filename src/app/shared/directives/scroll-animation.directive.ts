import { Directive, ElementRef, Input, AfterViewInit, OnDestroy } from '@angular/core';
import gsap from 'gsap';

@Directive({
  selector: '[appScrollAnimate]',
  standalone: true
})
export class ScrollAnimateDirective implements AfterViewInit, OnDestroy {
  @Input('appScrollAnimate') animation: 'fadeIn' | 'fadeInUp' | 'scaleIn' = 'fadeInUp';
  @Input() delay: number = 0;
  @Input() threshold: number = 0.2;

  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const element = this.el.nativeElement;
    gsap.set(element, { opacity: 0, y: this.animation === 'fadeInUp' ? 40 : 0, scale: this.animation === 'scaleIn' ? 0.9 : 1 });

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.playAnimation(element);
          this.observer?.unobserve(element);
        }
      });
    }, { threshold: this.threshold });

    this.observer.observe(element);
  }

  private playAnimation(element: HTMLElement): void {
    switch (this.animation) {
      case 'fadeIn':
        gsap.to(element, { opacity: 1, duration: 0.6, delay: this.delay, ease: 'power2.out' });
        break;
      case 'fadeInUp':
        gsap.to(element, { opacity: 1, y: 0, duration: 0.6, delay: this.delay, ease: 'back.out(1.4)' });
        break;
      case 'scaleIn':
        gsap.to(element, { opacity: 1, scale: 1, duration: 0.4, delay: this.delay, ease: 'back.out(1.7)' });
        break;
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}