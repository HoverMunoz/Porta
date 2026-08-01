import { Component, ElementRef, OnDestroy, AfterViewInit, viewChild } from '@angular/core';
import { KineticGridRenderer } from './kinetic-grid.renderer';

@Component({
  selector: 'app-animated-background',
  standalone: true,
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      z-index: -1;
      overflow: hidden;
      pointer-events: none;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
  `]
})
export class AnimatedBackgroundComponent implements AfterViewInit, OnDestroy {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private renderer: KineticGridRenderer | null = null;
  private reduced = false;
  private mq: MediaQueryList | null = null;
  private ro: ResizeObserver | null = null;
  private resizeFallback: (() => void) | null = null;

  ngAfterViewInit(): void {
    const canvas = this.canvas().nativeElement;
    this.renderer = new KineticGridRenderer(canvas);

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reduced = this.mq.matches;
    this.bindMotionListener(true);

    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', this.onPointerLeave);
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(entries => {
        const rect = entries[0]?.contentRect;
        if (rect) {
          this.renderer?.resize(rect.width, rect.height);
        }
      });
      this.ro.observe(canvas.parentElement ?? canvas);
    } else {
      this.resizeFallback = () => this.renderer?.resize(window.innerWidth, window.innerHeight);
      window.addEventListener('resize', this.resizeFallback);
    }

    const host = canvas.parentElement;
    this.renderer.resize(host?.clientWidth ?? window.innerWidth, host?.clientHeight ?? window.innerHeight);
    if (this.reduced) {
      this.renderer.drawStatic();
    } else {
      this.renderer.start();
    }
  }

  private readonly onPointerMove = (e: PointerEvent): void => {
    this.renderer?.setMouse(e.clientX, e.clientY);
  };

  private readonly onPointerLeave = (): void => {
    this.renderer?.clearMouse();
  };

  private readonly onVisibilityChange = (): void => {
    if (document.hidden) {
      this.renderer?.stop();
    } else if (!this.reduced) {
      this.renderer?.start();
    }
  };

  private readonly onMotionChange = (e: MediaQueryListEvent): void => {
    this.reduced = e.matches;
    const renderer = this.renderer;
    if (!renderer) {
      return;
    }
    renderer.stop();
    if (this.reduced) {
      renderer.drawStatic();
    } else {
      renderer.start();
    }
  };

  private bindMotionListener(active: boolean): void {
    if (!this.mq) {
      return;
    }
    if (typeof this.mq.addEventListener === 'function') {
      if (active) {
        this.mq.addEventListener('change', this.onMotionChange);
      } else {
        this.mq.removeEventListener('change', this.onMotionChange);
      }
    } else if (typeof this.mq.addListener === 'function') {
      if (active) {
        this.mq.addListener(this.onMotionChange);
      } else {
        this.mq.removeListener(this.onMotionChange);
      }
    }
  }

  ngOnDestroy(): void {
    this.renderer?.stop();
    this.ro?.disconnect();
    this.bindMotionListener(false);
    window.removeEventListener('pointermove', this.onPointerMove);
    document.documentElement.removeEventListener('pointerleave', this.onPointerLeave);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    if (this.resizeFallback) {
      window.removeEventListener('resize', this.resizeFallback);
    }
    this.renderer = null;
  }
}
