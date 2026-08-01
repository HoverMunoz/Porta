import { Injectable, inject } from '@angular/core';
import { NavigationService } from './navigation.service';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly navigation = inject(NavigationService);

  private readonly sections = new Map<string, HTMLElement>();
  private readonly headerOffset = 80;
  private previousActive = 'home';
  private rafId: number | null = null;
  private isLocked = false;
  private lockTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly observer = new IntersectionObserver(
    () => this.scheduleUpdate(),
    {
      root: null,
      rootMargin: `-${this.headerOffset}px 0px -${this.headerOffset}px 0px`,
      threshold: [0, 0.5, 1]
    }
  );

  register(id: string, element: HTMLElement): void {
    if (this.sections.has(id)) return;
    this.sections.set(id, element);
    this.observer.observe(element);
  }

  unregister(id: string): void {
    const el = this.sections.get(id);
    if (el) {
      this.observer.unobserve(el);
      this.sections.delete(id);
    }
  }

  unregisterAll(): void {
    for (const [id, el] of this.sections) {
      this.observer.unobserve(el);
    }
    this.sections.clear();
  }

  navigateTo(sectionId: string): void {
    if (!this.sections.has(sectionId)) return;

    this.previousActive = sectionId;
    this.navigation.setActiveSection(sectionId);
    this.lock(600);

    const el = this.sections.get(sectionId)!;
    const top = el.offsetTop - this.headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  private lock(duration: number): void {
    this.isLocked = true;
    if (this.lockTimer !== null) {
      clearTimeout(this.lockTimer);
    }
    this.lockTimer = setTimeout(() => {
      this.isLocked = false;
      this.lockTimer = null;
      this.evaluate();
    }, duration);
  }

  private scheduleUpdate(): void {
    if (this.rafId !== null || this.isLocked) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      this.evaluate();
    });
  }

  private evaluate(): void {
    let bestSection = this.previousActive;
    let maxOverlap = 0;

    const viewportHeight = window.innerHeight;

    for (const [id, el] of this.sections) {
      const rect = el.getBoundingClientRect();
      const visibleTop = Math.max(rect.top, this.headerOffset);
      const visibleBottom = Math.min(rect.bottom, viewportHeight);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const sectionHeight = rect.height;
      const overlap = sectionHeight > 0 ? visibleHeight / sectionHeight : 0;

      if (overlap > maxOverlap) {
        maxOverlap = overlap;
        bestSection = id;
      }
    }

    if (bestSection !== this.previousActive && maxOverlap > 0.2) {
      this.previousActive = bestSection;
      this.navigation.setActiveSection(bestSection);
    }
  }
}
