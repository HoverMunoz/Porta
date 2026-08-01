export interface KineticGridConfig {
  maxNodes: number;
  spacingMin: number;
  spacingMax: number;
  nodeRadius: number;
  accentRatio: number;
  baseLineAlpha: number;
  highlightLineAlpha: number;
  nodeAlpha: number;
  haloAlpha: number;
  glowAlpha: number;
  mouseRadius: number;
  mouseForce: number;
  spring: number;
  damping: number;
  driftAmp: number;
  driftFreq: number;
  lineRgb: string;
  nodeRgb: string;
  accentRgb: string;
}

const DEFAULT_CONFIG: KineticGridConfig = {
  maxNodes: 650,
  spacingMin: 26,
  spacingMax: 120,
  nodeRadius: 1.4,
  accentRatio: 0.12,
  baseLineAlpha: 0.1,
  highlightLineAlpha: 0.26,
  nodeAlpha: 0.32,
  haloAlpha: 0.1,
  glowAlpha: 0.09,
  mouseRadius: 170,
  mouseForce: 0.055,
  spring: 0.02,
  damping: 0.88,
  driftAmp: 5,
  driftFreq: 0.0005,
  lineRgb: '0, 212, 255',
  nodeRgb: '0, 212, 255',
  accentRgb: '255, 45, 149'
};

interface GridNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  accent: boolean;
}

interface GridEdge {
  a: GridNode;
  b: GridNode;
}

const MAX_PIXEL_BUDGET = 5_500_000;

export class KineticGridRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly config: KineticGridConfig;
  private readonly mouseRadiusSq: number;

  private nodes: GridNode[] = [];
  private edges: GridEdge[] = [];
  private spacing = 40;
  private width = 0;
  private height = 0;
  private rafId = 0;
  private running = false;
  private lastFrame = 0;
  private mouse = { x: 0, y: 0, active: false };

  constructor(canvas: HTMLCanvasElement, config: Partial<KineticGridConfig> = {}) {
    this.canvas = canvas;
    this.config = { ...DEFAULT_CONFIG, ...config };
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }
    this.ctx = ctx;
    this.mouseRadiusSq = this.config.mouseRadius * this.config.mouseRadius;
  }

  resize(width: number, height: number): void {
    if (!width || !height) {
      return;
    }
    this.width = width;
    this.height = height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXEL_BUDGET / (width * height)));
    this.canvas.width = Math.max(1, Math.round(width * dpr));
    this.canvas.height = Math.max(1, Math.round(height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.buildGrid();
    if (!this.running) {
      this.drawStatic();
    }
  }

  setMouse(x: number, y: number): void {
    this.mouse.x = x;
    this.mouse.y = y;
    this.mouse.active = true;
  }

  clearMouse(): void {
    this.mouse.active = false;
  }

  start(): void {
    if (this.running) {
      return;
    }
    this.running = true;
    this.lastFrame = 0;
    this.rafId = requestAnimationFrame(this.frame);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  drawStatic(): void {
    this.resetToRest();
    this.mouse.active = false;
    this.paint();
  }

  private resetToRest(): void {
    for (const n of this.nodes) {
      n.x = n.baseX;
      n.y = n.baseY;
      n.vx = 0;
      n.vy = 0;
    }
  }

  private buildGrid(): void {
    const { maxNodes, spacingMin, spacingMax } = this.config;
    const area = this.width * this.height;
    this.spacing = Math.min(spacingMax, Math.max(spacingMin, Math.sqrt(area / maxNodes)));
    const cols = Math.max(1, Math.ceil(this.width / this.spacing));
    const rows = Math.max(1, Math.ceil(this.height / this.spacing));
    const offsetX = (this.width - (cols - 1) * this.spacing) / 2;
    const offsetY = (this.height - (rows - 1) * this.spacing) / 2;

    this.nodes = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const baseX = offsetX + col * this.spacing;
        const baseY = offsetY + row * this.spacing;
        this.nodes.push({
          baseX,
          baseY,
          x: baseX,
          y: baseY,
          vx: 0,
          vy: 0,
          phase: Math.random() * Math.PI * 2,
          accent: Math.random() < this.config.accentRatio
        });
      }
    }

    this.edges = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const node = this.nodeAt(row, col, cols);
        this.pushEdge(node, row, col + 1, cols, rows);
        this.pushEdge(node, row + 1, col, cols, rows);
        this.pushEdge(node, row + 1, col + 1, cols, rows);
        this.pushEdge(node, row + 1, col - 1, cols, rows);
      }
    }
  }

  private nodeAt(row: number, col: number, cols: number): GridNode {
    return this.nodes[row * cols + col];
  }

  private pushEdge(node: GridNode, row: number, col: number, cols: number, rows: number): void {
    if (row < 0 || col < 0 || row >= rows || col >= cols) {
      return;
    }
    this.edges.push({ a: node, b: this.nodeAt(row, col, cols) });
  }

  private frame = (time: number): void => {
    if (!this.running) {
      return;
    }
    const dt = this.lastFrame ? Math.min((time - this.lastFrame) / 1000, 0.05) : 0.016;
    this.lastFrame = time;
    this.update(dt);
    this.paint();
    this.rafId = requestAnimationFrame(this.frame);
  };

  private update(dt: number): void {
    const { spring, damping, mouseForce, driftAmp, driftFreq } = this.config;
    const dt60 = dt * 60;
    const damp = Math.pow(damping, dt60);
    const r2 = this.mouseRadiusSq;
    const now = performance.now();

    for (const n of this.nodes) {
      const ox = Math.sin(now * driftFreq + n.phase) * driftAmp;
      const oy = Math.cos(now * driftFreq * 1.3 + n.phase * 1.7) * driftAmp;
      n.vx += (n.baseX + ox - n.x) * spring * dt60;
      n.vy += (n.baseY + oy - n.y) * spring * dt60;
      if (this.mouse.active) {
        const dx = this.mouse.x - n.x;
        const dy = this.mouse.y - n.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2) {
          const falloff = 1 - Math.sqrt(d2) / this.config.mouseRadius;
          n.vx += dx * falloff * mouseForce * dt60;
          n.vy += dy * falloff * mouseForce * dt60;
        }
      }
      n.vx *= damp;
      n.vy *= damp;
      n.x += n.vx * dt60;
      n.y += n.vy * dt60;
    }
  }

  private paint(): void {
    const ctx = this.ctx;
    const { nodeRadius, baseLineAlpha, highlightLineAlpha, nodeAlpha, haloAlpha, glowAlpha, mouseRadius, lineRgb, nodeRgb, accentRgb } = this.config;
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.lineCap = 'round';
    ctx.globalCompositeOperation = 'lighter';

    const threshold = this.spacing * 2.2;
    const base = new Path2D();
    const highlight = new Path2D();

    for (const edge of this.edges) {
      this.traceEdge(base, highlight, edge, threshold);
    }

    ctx.strokeStyle = `rgba(${lineRgb}, ${baseLineAlpha})`;
    ctx.stroke(base);
    if (this.mouse.active) {
      ctx.strokeStyle = `rgba(${lineRgb}, ${highlightLineAlpha})`;
      ctx.stroke(highlight);
    }

    this.paintNodes(ctx);
    if (this.mouse.active) {
      this.paintGlow(ctx, mouseRadius, glowAlpha, accentRgb);
    }
  }

  private traceEdge(base: Path2D, highlight: Path2D, edge: GridEdge, threshold: number): void {
    const dx = edge.b.x - edge.a.x;
    const dy = edge.b.y - edge.a.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > threshold) {
      return;
    }
    const mx = (edge.a.x + edge.b.x) / 2;
    const my = (edge.a.y + edge.b.y) / 2;
    const mdx = mx - this.mouse.x;
    const mdy = my - this.mouse.y;
    const near = this.mouse.active && mdx * mdx + mdy * mdy < this.mouseRadiusSq;
    const path = near ? highlight : base;
    path.moveTo(edge.a.x, edge.a.y);
    path.lineTo(edge.b.x, edge.b.y);
  }

  private paintNodes(ctx: CanvasRenderingContext2D): void {
    const { nodeRadius, nodeAlpha, haloAlpha, nodeRgb, accentRgb } = this.config;
    const halos = new Path2D();
    const cyan = new Path2D();
    const accent = new Path2D();

    for (const n of this.nodes) {
      halos.moveTo(n.x + nodeRadius * 3, n.y);
      halos.arc(n.x, n.y, nodeRadius * 3, 0, Math.PI * 2);
      const core = n.accent ? accent : cyan;
      core.moveTo(n.x + nodeRadius, n.y);
      core.arc(n.x, n.y, nodeRadius, 0, Math.PI * 2);
    }

    ctx.fillStyle = `rgba(${nodeRgb}, ${haloAlpha})`;
    ctx.fill(halos);
    ctx.fillStyle = `rgba(${nodeRgb}, ${nodeAlpha})`;
    ctx.fill(cyan);
    ctx.fillStyle = `rgba(${accentRgb}, ${nodeAlpha})`;
    ctx.fill(accent);
  }

  private paintGlow(ctx: CanvasRenderingContext2D, radius: number, alpha: number, rgb: string): void {
    const gradient = ctx.createRadialGradient(this.mouse.x, this.mouse.y, 0, this.mouse.x, this.mouse.y, radius);
    gradient.addColorStop(0, `rgba(${rgb}, ${alpha})`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);
  }
}
