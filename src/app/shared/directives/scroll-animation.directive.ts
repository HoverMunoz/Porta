import { Directive, ElementRef, Input, AfterViewInit, OnDestroy } from '@angular/core';
import gsap from 'gsap';

@Directive({
  selector: '[appScrollAnimate]',
  standalone: true
})
export class ScrollAnimateDirective implements AfterViewInit, OnDestroy {
  @Input('appScrollAnimate') animation: 'fadeIn' | 'fadeInUp' | 'scaleIn' = 'fadeInUp';
  @Input() delay: number = 0;
  @Input() threshold: number = 0.15;
  @Input() once: boolean = true;

  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const element = this.el.nativeElement;

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    switch (this.animation) {
      case 'fadeIn':
        gsap.set(element, { opacity: 0 });
        break;
      case 'fadeInUp':
        gsap.set(element, { opacity: 0, y: 40 });
        break;
      case 'scaleIn':
        gsap.set(element, { opacity: 0, scale: 0.9 });
        break;
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => this.playAnimation(element));
          if (this.once) {
            this.observer?.unobserve(element);
          }
        } else if (!this.once) {
          // Reset for re-animation
          switch (this.animation) {
            case 'fadeIn':
              gsap.set(element, { opacity: 0 });
              break;
            case 'fadeInUp':
              gsap.set(element, { opacity: 0, y: 40 });
              break;
            case 'scaleIn':
              gsap.set(element, { opacity: 0, scale: 0.9 });
              break;
          }
        }
      });
    }, {
      threshold: this.threshold,
      rootMargin: '0px 0px -50px 0px'
    });

    this.observer.observe(element);
  }

  private playAnimation(element: HTMLElement): void {
    const delay = this.delay / 1000; // Convert ms to seconds

    switch (this.animation) {
      case 'fadeIn':
        gsap.to(element, { opacity: 1, duration: 0.6, delay, ease: 'power2.out' });
        break;
      case 'fadeInUp':
        gsap.to(element, { opacity: 1, y: 0, duration: 0.7, delay, ease: 'power3.out', clearProps: 'transform' });
        break;
      case 'scaleIn':
        gsap.to(element, { opacity: 1, scale: 1, duration: 0.5, delay, ease: 'back.out(1.5)', clearProps: 'transform' });
        break;
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}