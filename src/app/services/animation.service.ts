import { Injectable, ElementRef } from '@angular/core';
import gsap from 'gsap';

@Injectable({
  providedIn: 'root'
})
export class AnimationService {

  fadeIn(element: ElementRef | HTMLElement, delay: number = 0, duration: number = 0.6): void {
    const el = element instanceof ElementRef ? element.nativeElement : element;
    gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration, delay, ease: 'power2.out' });
  }

  fadeInUp(element: HTMLElement, delay: number = 0): void {
    gsap.fromTo(element, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.6, delay, ease: 'back.out(1.4)' });
  }

  staggerFadeIn(elements: HTMLElement[], stagger: number = 0.1): void {
    gsap.fromTo(elements, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger, ease: 'power2.out' });
  }

  typeText(element: HTMLElement, text: string, speed: number = 50): void {
    element.textContent = '';
    let i = 0;
    const interval = setInterval(() => {
      element.textContent = text.substring(0, i + 1);
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
  }

  neonPulse(element: HTMLElement, color: string = '#ff2d95'): void {
    gsap.to(element, {
      textShadow: `0 0 20px ${color}, 0 0 40px ${color}`,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  scaleIn(element: HTMLElement, delay: number = 0): void {
    gsap.fromTo(element, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, delay, ease: 'back.out(1.7)' });
  }

  floatY(element: HTMLElement, amount: number = 10): void {
    gsap.to(element, { y: amount, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }
}