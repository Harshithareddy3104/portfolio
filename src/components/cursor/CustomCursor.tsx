"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

const emptySubscribe = () => () => {};

function useCustomCursorSupported() {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

export function CustomCursor() {
  const enabled = useCustomCursorSupported();
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-enabled");

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    const prevMouse = { x: mouse.x, y: mouse.y };
    const particles: TrailParticle[] = [];
    let visible = false;
    let rafId = 0;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const spawnParticles = (x: number, y: number, speed: number, count = 2) => {
      const hues = [188, 265, 160];
      for (let i = 0; i < count; i++) {
        if (particles.length > 70) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const mag = Math.min(speed * 0.08, 2.2) + Math.random() * 0.9;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * mag,
          vy: Math.sin(angle) * mag,
          life: 1,
          maxLife: 24 + Math.random() * 16,
          size: 1.5 + Math.random() * 2.2,
          hue: hues[Math.floor(Math.random() * hues.length)],
        });
      }
    };

    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      visible = true;

      const dx = mouse.x - prevMouse.x;
      const dy = mouse.y - prevMouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 3) {
        spawnParticles(mouse.x, mouse.y, dist, dist > 18 ? 3 : 1);
      }
      prevMouse.x = mouse.x;
      prevMouse.y = mouse.y;

      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        setCursorLabel(cursorEl.dataset.cursor || null);
        setIsHoveringInteractive(true);
      } else {
        setCursorLabel(null);
        const interactive = target?.closest(
          "a, button, input, textarea, [role='button']"
        );
        setIsHoveringInteractive(Boolean(interactive));
      }
    };

    const handleDown = () => {
      setIsPressed(true);
      spawnParticles(mouse.x, mouse.y, 28, 10);
    };

    const handleUp = () => setIsPressed(false);

    const handleLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (ringRef.current && visible) {
        ringRef.current.style.opacity = "1";
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.life -= 1 / p.maxLife;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 92%, 68%, ${p.life * 0.65})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9996]"
      />
      {/* Spring-lagged outer orbital ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] opacity-0 transition-[width,height,border-color,background-color] duration-200 ease-out"
        style={{
          width: cursorLabel ? 84 : isHoveringInteractive ? 52 : 36,
          height: cursorLabel ? 32 : isHoveringInteractive ? 52 : 36,
        }}
      >
        <div
          className={`flex h-full w-full items-center justify-center rounded-full border backdrop-blur-xs transition-all duration-200 ${
            cursorLabel
              ? "border-cyan-300/80 bg-cyan-500/15 shadow-[0_0_24px_rgba(34,211,238,0.45)]"
              : isHoveringInteractive
              ? "border-violet-400/75 bg-violet-500/10 shadow-[0_0_22px_rgba(139,92,246,0.35)]"
              : "border-cyan-400/45 bg-transparent shadow-[0_0_16px_rgba(34,211,238,0.18)]"
          } ${isPressed ? "scale-75" : "scale-100"}`}
        >
          {cursorLabel ? (
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-cyan-100 uppercase">
              {cursorLabel}
            </span>
          ) : null}
        </div>
      </div>

      {/* Instant center precision core */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] opacity-0"
      >
        <div
          className={`h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.95)] transition-transform duration-150 ${
            isPressed ? "scale-150 bg-violet-300" : cursorLabel ? "scale-0" : "scale-100"
          }`}
        />
      </div>
    </>
  );
}
