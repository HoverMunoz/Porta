import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private readonly _activeSection = signal('home');
  private readonly _scrolled = signal(false);

  readonly activeSection = this._activeSection.asReadonly();
  readonly scrolled = this._scrolled.asReadonly();

  setActiveSection(sectionId: string): void {
    this._activeSection.set(sectionId);
  }

  setScrolled(scrolled: boolean): void {
    this._scrolled.set(scrolled);
  }
}