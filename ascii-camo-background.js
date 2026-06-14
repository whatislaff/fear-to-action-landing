(function () {
  const DEFAULT_OPTIONS = {
    cellSize: 15,
    density: 0.88,
    animationSpeed: 1.15,
    contrast: 1.6,
    opacity: 0.92,
    waveScale: 0.016,
    fps: 60,
    dprCap: 1.25,
    loopDuration: 8,
    colors: {
      low: [146, 153, 166],
      mid: [180, 202, 153],
      high: [155, 216, 77],
    },
    characterSet: {
      low: [".", ":"],
      mid: ["-", "=", "+"],
      high: ["*", "#", "%"],
    },
  };

  class SymbolicCamoBackground {
    constructor(canvas, options = {}) {
      if (!canvas) {
        throw new Error("SymbolicCamoBackground requires a canvas element.");
      }

      this.canvas = canvas;
      this.ctx = canvas.getContext("2d", { alpha: true });
      this.options = this.mergeOptions(options);
      this.motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.isReducedMotion = this.motionQuery.matches;
      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.lastFrameTime = 0;
      this.rafId = null;
      this.cells = [];

      this.handleResize = this.handleResize.bind(this);
      this.handleMotionChange = this.handleMotionChange.bind(this);
      this.animate = this.animate.bind(this);

      this.init();
    }

    mergeOptions(options) {
      return {
        ...DEFAULT_OPTIONS,
        ...options,
        characterSet: {
          ...DEFAULT_OPTIONS.characterSet,
          ...(options.characterSet || {}),
        },
      };
    }

    init() {
      Object.assign(this.canvas.style, {
        position: "fixed",
        inset: "0",
        width: "100%",
        height: "100%",
        zIndex: "0",
        pointerEvents: "none",
      });

      this.handleResize();
      window.addEventListener("resize", this.handleResize, { passive: true });

      if (typeof this.motionQuery.addEventListener === "function") {
        this.motionQuery.addEventListener("change", this.handleMotionChange);
      } else if (typeof this.motionQuery.addListener === "function") {
        this.motionQuery.addListener(this.handleMotionChange);
      }

      if (this.isReducedMotion) {
        this.draw(0);
      } else {
        this.rafId = requestAnimationFrame(this.animate);
      }
    }

    destroy() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
      }

      window.removeEventListener("resize", this.handleResize);

      if (typeof this.motionQuery.removeEventListener === "function") {
        this.motionQuery.removeEventListener("change", this.handleMotionChange);
      } else if (typeof this.motionQuery.removeListener === "function") {
        this.motionQuery.removeListener(this.handleMotionChange);
      }
    }

    handleResize() {
      const nextDpr = Math.min(window.devicePixelRatio || 1, this.options.dprCap);
      const nextWidth = Math.ceil(window.innerWidth);
      const nextHeight = Math.ceil(window.innerHeight);

      this.dpr = nextDpr;
      this.width = nextWidth;
      this.height = nextHeight;
      this.canvas.width = Math.ceil(nextWidth * nextDpr);
      this.canvas.height = Math.ceil(nextHeight * nextDpr);
      this.ctx.setTransform(nextDpr, 0, 0, nextDpr, 0, 0);
      this.buildCells();
      this.draw(performance.now() * 0.001);
    }

    handleMotionChange(event) {
      this.isReducedMotion = event.matches;

      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }

      if (this.isReducedMotion) {
        this.draw(0);
      } else {
        this.rafId = requestAnimationFrame(this.animate);
      }
    }

    animate(now) {
      if (this.options.fps >= 60) {
        this.draw(now * 0.001);
        this.rafId = requestAnimationFrame(this.animate);
        return;
      }

      const frameInterval = 1000 / this.options.fps;
      if (now - this.lastFrameTime >= frameInterval) {
        this.lastFrameTime = now;
        this.draw(now * 0.001);
      }

      this.rafId = requestAnimationFrame(this.animate);
    }

    buildCells() {
      const { cellSize, characterSet, density, waveScale } = this.options;
      const step = Math.max(8, cellSize / Math.max(0.5, density));
      const cells = [];
      const cx = this.width * 0.52;
      const cy = this.height * 0.48;

      for (let y = -step; y < this.height + step; y += step) {
        for (let x = -step; x < this.width + step; x += step) {
          const dx = x - cx;
          const dy = y - cy;
          const radial = Math.sqrt(dx * dx + dy * dy);

          cells.push({
            x,
            y,
            argA: (x * 0.9 + y * 1.22) * waveScale,
            argB:
              (x * -1.18 + y * 0.72) * waveScale +
              Math.cos(radial * waveScale * 0.72) * 1.9,
            radialArg: radial * waveScale * 1.08,
            swirlBase: x * waveScale * 0.52 + y * waveScale * 0.38,
            lowChar: this.pickStaticCharacter(x, y, characterSet.low),
            midChar: this.pickStaticCharacter(x, y, characterSet.mid),
            highChar: this.pickStaticCharacter(x, y, characterSet.high),
          });
        }
      }

      this.cells = cells;
    }

    draw(time) {
      const ctx = this.ctx;
      const {
        animationSpeed,
        cellSize,
        characterSet,
        colors,
        contrast,
        density,
        opacity,
        waveScale,
      } = this.options;
      const step = Math.max(8, cellSize / Math.max(0.5, density));
      const phase = (((time * animationSpeed) % this.options.loopDuration) / this.options.loopDuration) * Math.PI * 2;
      const orbitX = Math.sin(phase) * 42;
      const orbitY = Math.cos(phase) * 42;
      const swirlOffset = -orbitX * waveScale * 0.52 + orbitY * waveScale * 0.38;
      const currentOffset = Math.sin(phase) * 1.4 + phase;

      ctx.clearRect(0, 0, this.width, this.height);
      ctx.fillStyle = "#080C10";
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      let activeFont = "";

      for (const cell of this.cells) {
        const value = this.getWaveValue(cell, phase, contrast, swirlOffset, currentOffset);
        const char = this.pickCharacter(cell, value, characterSet);
        const localOpacity = this.getOpacity(value, opacity);
        const size = value > 0.78 ? step * 1.12 : value > 0.44 ? step * 0.96 : step * 0.78;
        const color = this.pickColor(value, colors);
        const font = `${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

        if (font !== activeFont) {
          ctx.font = font;
          activeFont = font;
        }

        ctx.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${localOpacity})`;
        ctx.fillText(char, cell.x, cell.y);
      }
    }

    getWaveValue(cell, phase, contrast, swirlOffset, currentOffset) {
      const swirl = Math.sin(cell.swirlBase + swirlOffset);
      const ribbonA = Math.sin(cell.argA + swirl * 2.8 + phase * 2);
      const ribbonB = Math.sin(cell.argB - phase * 2);
      const current = Math.sin(cell.radialArg + currentOffset);
      const field = ribbonA * 0.48 + ribbonB * 0.34 + current * 0.18;
      const crest = Math.pow((field + 1) * 0.5, 1.28);
      const shaped = 0.5 + (crest - 0.5) * contrast;

      return Math.max(0, Math.min(1, shaped));
    }

    pickCharacter(cell, value) {
      if (value < 0.38) {
        return cell.lowChar;
      }

      if (value < 0.72) {
        return cell.midChar;
      }

      return cell.highChar;
    }

    pickStaticCharacter(x, y, bucket) {
      const index = Math.abs(this.hash(Math.floor(x), Math.floor(y))) % bucket.length;

      return bucket[index];
    }

    getOpacity(value, maxOpacity) {
      const floor = 0.12;
      const shaped = Math.pow(value, 1.18);

      return Math.min(maxOpacity, floor + shaped * maxOpacity);
    }

    pickColor(value, colors) {
      if (value > 0.78) {
        return colors.high;
      }

      if (value > 0.44) {
        return colors.mid;
      }

      return colors.low;
    }

    hash(x, y) {
      let n = x * 374761393 + y * 668265263;
      n = (n ^ (n >> 13)) * 1274126177;
      return n ^ (n >> 16);
    }
  }

  window.SymbolicCamoBackground = SymbolicCamoBackground;
})();
