"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  windBias: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  vx: number;
  vy: number;
}

const SNOW_STORAGE_KEY = "portfolio-snow";
const SNOW_EVENT = "portfolio-snow-change";

/**
 * Returns true during meteorological winter (December, January, February).
 */
export function isWinterSeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  return month === 11 || month === 0 || month === 1;
}

function getQueryOverride(): boolean | null {
  const params = new URLSearchParams(window.location.search);
  const override = params.get("snow");
  if (override === "false" || override === "0") return false;
  if (override === "true" || override === "1") return true;
  return null;
}

export function subscribeSnowState(callback: () => void): () => void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedMotion.addEventListener("change", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener(SNOW_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    reducedMotion.removeEventListener("change", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(SNOW_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getSnowAvailableSnapshot(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const override = getQueryOverride();
  if (override !== null) return override;
  return isWinterSeason(new Date());
}

export function getSnowEnabledSnapshot(): boolean {
  if (!getSnowAvailableSnapshot()) return false;
  try {
    return localStorage.getItem(SNOW_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function getSnowServerSnapshot(): boolean {
  return false;
}

export function toggleSnowEnabled(): void {
  const next = !getSnowEnabledSnapshot();
  try {
    localStorage.setItem(SNOW_STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  window.dispatchEvent(new Event(SNOW_EVENT));
}

function getActiveTheme(): "dark" | "light" {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function createFlake(width: number, height: number, randomY: boolean): Snowflake {
  // 3 depth layers: 0 = distant drizzle, 1 = mid, 2 = near
  const layerRoll = Math.random();
  const layer = layerRoll < 0.5 ? 0 : layerRoll < 0.85 ? 1 : 2;

  const radius =
    layer === 0
      ? 0.8 + Math.random() * 0.55
      : layer === 1
        ? 1.35 + Math.random() * 0.75
        : 2.1 + Math.random() * 0.85;

  const speedY =
    layer === 0
      ? 0.35 + Math.random() * 0.3
      : layer === 1
        ? 0.65 + Math.random() * 0.4
        : 1.0 + Math.random() * 0.45;

  const alpha =
    layer === 0
      ? 0.22 + Math.random() * 0.14
      : layer === 1
        ? 0.36 + Math.random() * 0.18
        : 0.54 + Math.random() * 0.22;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10 - Math.random() * 40,
    radius,
    speedY,
    windBias: 0.12 + layer * 0.06,
    swayAmp: 0.25 + Math.random() * 0.45,
    swayFreq: 0.0007 + Math.random() * 0.0009,
    phase: Math.random() * Math.PI * 2,
    alpha,
    vx: 0,
    vy: 0,
  };
}

function targetFlakeCount(width: number): number {
  if (width < 640) return 45;
  if (width < 1024) return 75;
  return 105;
}

export default function WinterSnow() {
  const shouldRender = useSyncExternalStore(
    subscribeSnowState,
    getSnowEnabledSnapshot,
    getSnowServerSnapshot
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!shouldRender) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let theme: "dark" | "light" = getActiveTheme();

    const configureCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvas();

    const flakes: Snowflake[] = Array.from({ length: targetFlakeCount(width) }, () =>
      createFlake(width, height, true)
    );

    const pointer = { x: -9999, y: -9999, active: false };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      const prevWidth = width;
      const prevHeight = height;
      configureCanvas();

      if (prevWidth > 0 && prevHeight > 0) {
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;
        for (const flake of flakes) {
          flake.x *= scaleX;
          flake.y *= scaleY;
        }
      }

      const desired = targetFlakeCount(width);
      while (flakes.length < desired) {
        flakes.push(createFlake(width, height, true));
      }
      if (flakes.length > desired) {
        flakes.length = desired;
      }
    };

    const themeObserver = new MutationObserver(() => {
      theme = getActiveTheme();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const colorMedia = window.matchMedia("(prefers-color-scheme: light)");
    const onColorChange = () => {
      theme = getActiveTheme();
    };
    colorMedia.addEventListener("change", onColorChange);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const render = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(render);
        return;
      }

      // Normalize delta to 60fps, capped to avoid jumps after tab switches
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      // Gentle 1.2s fade-in on mount
      const mountFade = Math.min((now - startTime) / 1200, 1);

      ctx.clearRect(0, 0, width, height);

      const isLight = theme === "light";
      const interactRadius = 90;
      const interactRadiusSq = interactRadius * interactRadius;

      for (const flake of flakes) {
        const sway = Math.sin(now * flake.swayFreq + flake.phase) * flake.swayAmp;

        if (pointer.active) {
          const dx = flake.x - pointer.x;
          const dy = flake.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < interactRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / interactRadius) * 0.35 * dt;
            flake.vx += (dx / dist) * force;
            flake.vy += (dy / dist) * force * 0.5;
          }
        }

        flake.vx *= 0.94;
        flake.vy *= 0.94;

        flake.x += (flake.windBias + sway) * dt + flake.vx;
        flake.y += flake.speedY * dt + flake.vy;

        if (flake.x > width + 10) flake.x = -10;
        else if (flake.x < -10) flake.x = width + 10;

        if (flake.y > height + 10) {
          flake.y = -10 - Math.random() * 20;
          flake.x = Math.random() * width;
          flake.vx = 0;
          flake.vy = 0;
        }

        const effectiveAlpha = flake.alpha * mountFade;

        if (isLight) {
          // Higher-contrast cool slate-blue with soft frosted halo for warm alabaster/white backgrounds
          const lightAlpha = Math.min(0.88, effectiveAlpha * 1.35 + 0.14);
          if (flake.radius >= 1.35) {
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius * 1.65, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(148, 163, 184, ${(lightAlpha * 0.32).toFixed(3)})`;
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius + 0.25, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(51, 65, 85, ${lightAlpha.toFixed(3)})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(241, 245, 249, ${effectiveAlpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      colorMedia.removeEventListener("change", onColorChange);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
