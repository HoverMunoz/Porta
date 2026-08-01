import { Injectable, signal, effect, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

const STORAGE_KEY = 'porta_language';
const DEFAULT_LANG = 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly _currentLang = signal<string>(DEFAULT_LANG);
  private readonly _dir = signal<'ltr' | 'rtl'>('ltr');

  readonly currentLang = this._currentLang.asReadonly();
  readonly dir = this._dir.asReadonly();

  constructor() {
    this.translate.addLangs(['en', 'es']);
    this.translate.setDefaultLang(DEFAULT_LANG);
    const saved = this.loadSaved();
    this.applyLang(saved);
  }

  use(lang: string): void {
    if (lang === this._currentLang()) return;
    this.applyLang(lang);
    this.saveLang(lang);
  }

  toggle(): void {
    const next = this._currentLang() === 'en' ? 'es' : 'en';
    this.use(next);
  }

  private applyLang(lang: string): void {
    this.translate.use(lang);
    this._currentLang.set(lang);
    document.documentElement.lang = lang;
  }

  private loadSaved(): string {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && ['en', 'es'].includes(saved)) return saved;
    } catch {}
    return DEFAULT_LANG;
  }

  private saveLang(lang: string): void {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }
}
