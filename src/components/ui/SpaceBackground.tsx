"use client";

import { useEffect, useRef } from "react";


interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  hue: number;
}

interface ShootingStar {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  alpha: number;
  decay: number;
  width: number;
}

interface AnimState {
  stars: Star[];
  shootingStars: ShootingStar[];
  mouseX: number;
  mouseY: number;
  targetMouseX: number;
  targetMouseY: number;
  nextShootAt: number;
  isDark: boolean;
  raf: number;
  w: number;
  h: number;
  dpr: number;
}


const DARK_BG = "#05060e";
const PARALLAX_STRENGTH = 22;
const MOUSE_THROTTLE_MS = 16;

function isMobile(): boolean {
  return typeof window !== "undefined" && window.innerWidth < 768;
}

function getStarCount() {
  return isMobile() ? 200 : 400;
}


function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function createStars(w: number, h: number): Star[] {
  return Array.from({ length: getStarCount() }, () => {
    const isWarm = Math.random() > 0.65;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random(),
      size: rand(0.3, 2.6),
      baseAlpha: rand(0.2, 0.9),
      twinkleSpeed: rand(0.25, 2),
      twinklePhase: rand(0, Math.PI * 2),
      hue: isWarm ? rand(15, 55) : rand(195, 240),
    };
  });
}

function spawnShootingStar(w: number, h: number): ShootingStar {
  const fromLeft = Math.random() > 0.5;
  return {
    x: fromLeft ? rand(-50, w * 0.4) : rand(w * 0.6, w + 50),
    y: rand(-50, h * 0.35),
    len: rand(100, 220),
    speed: rand(14, 24),
    angle: fromLeft ? rand(0.25, 0.65) : rand(2.5, 2.85),
    alpha: 1,
    decay: rand(0.006, 0.015),
    width: rand(1.2, 2.8),
  };
}

function detectIsDark(): boolean {
  if (typeof window === "undefined") return true;
  const bg = getComputedStyle(document.documentElement)
    .getPropertyValue("--background")
    .trim();
  return bg === DARK_BG;
}


export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<AnimState>({
    stars: [],
    shootingStars: [],
    mouseX: 0.5,
    mouseY: 0.5,
    targetMouseX: 0.5,
    targetMouseY: 0.5,
    nextShootAt: 0,
    isDark: true,
    raf: 0,
    w: 0,
    h: 0,
    dpr: 1,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const s = stateRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    s.isDark = detectIsDark();

    const headObserver = new MutationObserver(() => {
      s.isDark = detectIsDark();
    });
    headObserver.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const mqlHandler = () => {
      s.isDark = detectIsDark();
    };
    mql.addEventListener("change", mqlHandler);

    function resize() {
      s.dpr = Math.min(window.devicePixelRatio, 2);
      s.w = window.innerWidth;
      s.h = window.innerHeight;
      canvas!.width = s.w * s.dpr;
      canvas!.height = s.h * s.dpr;
      canvas!.style.width = `${s.w}px`;
      canvas!.style.height = `${s.h}px`;
      ctx!.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
      s.stars = createStars(s.w, s.h);
    }
    resize();
    window.addEventListener("resize", resize);

    let lastMouseTime = 0;
    function onMouse(e: MouseEvent) {
      const now = performance.now();
      if (now - lastMouseTime < MOUSE_THROTTLE_MS) return;
      lastMouseTime = now;
      s.targetMouseX = e.clientX / s.w;
      s.targetMouseY = e.clientY / s.h;
    }
    window.addEventListener("mousemove", onMouse, { passive: true });

    s.nextShootAt = performance.now() + rand(600, 1800);

    function draw(time: number) {
      s.raf = requestAnimationFrame(draw);
      ctx!.clearRect(0, 0, s.w, s.h);

      s.mouseX += (s.targetMouseX - s.mouseX) * 0.04;
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.04;
      const mx = (s.mouseX - 0.5) * PARALLAX_STRENGTH;
      const my = (s.mouseY - 0.5) * PARALLAX_STRENGTH;

      drawStarfield(ctx!, time, s, mx, my, reducedMotion);
    }

    s.raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(s.raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      headObserver.disconnect();
      mql.removeEventListener("change", mqlHandler);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="nebula-blob nebula-1" />
        <div className="nebula-blob nebula-2" />
        <div className="nebula-blob nebula-3" />
      </div>
    </>
  );
}


function drawStarfield(
  ctx: CanvasRenderingContext2D,
  time: number,
  s: AnimState,
  mx: number,
  my: number,
  reducedMotion: boolean,
) {
  const { stars, shootingStars, w, h, isDark } = s;
  const t = time * 0.001;

  // Color palette adapts to theme
  const starLightness = isDark ? 96 : 30;
  const starSat = isDark ? 30 : 55;
  const glowLightness = isDark ? 88 : 40;
  const glowSat = isDark ? 70 : 65;
  const glowInnerSat = isDark ? 55 : 60;
  const spikeLightness = isDark ? 92 : 35;
  const alphaScale = isDark ? 1 : 0.55;

  for (const star of stars) {
    const twinkle = reducedMotion
      ? 1
      : 0.45 + 0.55 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
    const alpha = star.baseAlpha * twinkle * alphaScale;
    const px = star.x + mx * star.z;
    const py = star.y + my * star.z;
    const sz = star.size * (0.5 + star.z * 0.5);

    // Glow halo for larger stars
    if (sz > 1.3) {
      const r = sz * 4;
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(
        0,
        `hsla(${star.hue}, ${glowSat}%, ${glowLightness}%, ${alpha * 0.7})`,
      );
      g.addColorStop(
        0.35,
        `hsla(${star.hue}, ${glowInnerSat}%, ${glowLightness - 6}%, ${alpha * 0.2})`,
      );
      g.addColorStop(
        1,
        `hsla(${star.hue}, 40%, ${glowLightness - 10}%, 0)`,
      );
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cross spikes for brightest stars
    if (sz > 2 && alpha > 0.6 * alphaScale) {
      const spikeLen = sz * 6;
      ctx.strokeStyle = `hsla(${star.hue}, 50%, ${spikeLightness}%, ${alpha * 0.35})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(px - spikeLen, py);
      ctx.lineTo(px + spikeLen, py);
      ctx.moveTo(px, py - spikeLen);
      ctx.lineTo(px, py + spikeLen);
      ctx.stroke();
    }

    // Star core
    ctx.fillStyle = `hsla(${star.hue}, ${starSat}%, ${starLightness}%, ${alpha})`;
    ctx.beginPath();
    ctx.arc(px, py, sz, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shooting stars
  if (reducedMotion) return;

  if (time > s.nextShootAt) {
    shootingStars.push(spawnShootingStar(w, h));
    s.nextShootAt = time + rand(2000, 5500);
  }

  // Shooting star color palette
  const trailHue = isDark ? 220 : 240;
  const headHue = isDark ? 210 : 235;
  const trailLightness = isDark ? 92 : 35;
  const headLightness = isDark ? 97 : 30;

  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    ss.x += Math.cos(ss.angle) * ss.speed;
    ss.y += Math.sin(ss.angle) * ss.speed;
    ss.alpha -= ss.decay;

    if (ss.alpha <= 0) {
      shootingStars.splice(i, 1);
      continue;
    }

    const a = ss.alpha * alphaScale;

    const tailX = ss.x - Math.cos(ss.angle) * ss.len;
    const tailY = ss.y - Math.sin(ss.angle) * ss.len;

    const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
    grad.addColorStop(0, `hsla(${trailHue}, 80%, ${trailLightness}%, 0)`);
    grad.addColorStop(
      0.5,
      `hsla(${trailHue}, 85%, ${trailLightness}%, ${a * 0.3})`,
    );
    grad.addColorStop(
      1,
      `hsla(${headHue}, 95%, ${headLightness}%, ${a})`,
    );
    ctx.strokeStyle = grad;
    ctx.lineWidth = ss.width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(ss.x, ss.y);
    ctx.stroke();

    // Head glow
    const hg = ctx.createRadialGradient(ss.x, ss.y, 0, ss.x, ss.y, 8);
    hg.addColorStop(
      0,
      `hsla(${headHue}, 100%, ${headLightness}%, ${a * 0.9})`,
    );
    hg.addColorStop(
      0.5,
      `hsla(${trailHue}, 90%, ${trailLightness - 2}%, ${a * 0.3})`,
    );
    hg.addColorStop(1, `hsla(${trailHue}, 80%, ${trailLightness - 5}%, 0)`);
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(ss.x, ss.y, 8, 0, Math.PI * 2);
    ctx.fill();
  }
}
