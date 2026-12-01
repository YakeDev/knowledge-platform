"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Point = { x: number; y: number; z: number };
type Projection = Point & { scale: number; depth: number };
type Edge = { a: number; b: number; phase: number };

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const TAU = Math.PI * 2;
const RETURN_DURATION = 1.8; // seconds, sine.inOut equivalent
const easeInOutSine = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

function makeNetwork(count: number) {
  const points: Point[] = Array.from({ length: count }, (_, i) => {
    const y = 1 - 2 * (i + 0.5) / count;
    const radius = Math.sqrt(1 - y * y);
    const angle = i * GOLDEN_ANGLE;
    return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
  });
  const edges: Edge[] = [];
  for (let a = 0; a < points.length; a++) {
    for (let b = a + 1; b < points.length; b++) {
      const p = points[a], q = points[b];
      const distance = (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2;
      if (distance < 17 / count) edges.push({ a, b, phase: ((a * 31 + b * 17) % 101) / 101 });
    }
  }
  return { points, edges };
}

/** Decorative network, not a simulation of biological neurons. */
export function NeuralCore({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const syncRef = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const element = host.current, surface = canvas.current;
    if (!element || !surface) return;
    const context = surface.getContext("2d");
    if (!context) return;
    const ctx = context;
    // Capture movement over the whole hero, not just the canvas.
    const interactionArea = element.closest<HTMLElement>(".hero") ?? element;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, dpr = 1;
    let accent = "", muted = "";
    let network = makeNetwork(96);
    let visible = !("IntersectionObserver" in window);
    let frame: number | null = null;
    let last = 0, elapsed = 0;
    let targetX = 0, targetY = 0, tiltX = 0, tiltY = 0;
    let touchId: number | null = null, recenterAt = 0;
    let returnMotion: { x: number; y: number; start: number } | null = null;

    function draw() {
      if (!width || !height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2 + tiltY * width * 0.065;
      const cy = height / 2 + tiltX * height * 0.065;
      const radius = Math.min(width, height) * 0.325 * (1 + 0.025 * Math.sin(elapsed * 0.85));
      const angle = elapsed * 0.15 + 0.55 + tiltY;
      const pitch = 0.27 + tiltX;
      const ca = Math.cos(angle), sa = Math.sin(angle);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const projected: Projection[] = network.points.map(p => {
        const x = p.x * ca + p.z * sa;
        const z = -p.x * sa + p.z * ca;
        const y = p.y * cp - z * sp;
        const depthZ = p.y * sp + z * cp;
        const scale = 3.8 / (3.8 - depthZ);
        return { x: cx + x * radius * scale, y: cy + y * radius * scale,
          z: depthZ, scale, depth: (depthZ + 1) / 2 };
      });

      // Subtle instrument grid and orbital guides.
      ctx.fillStyle = muted;
      ctx.globalAlpha = 0.15;
      for (let x = 9; x < width; x += 18) {
        for (let y = 9; y < height; y += 18) ctx.fillRect(x, y, 1, 1);
      }
      ctx.strokeStyle = muted;
      ctx.lineWidth = 0.7;
      ctx.globalAlpha = 0.24;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.moveTo(cx, height * 0.06); ctx.lineTo(cx, height * 0.94);
      ctx.moveTo(width * 0.06, cy); ctx.lineTo(width * 0.94, cy);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const rotation of [-0.48, 0.48]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius * 1.46, radius * 0.61, rotation, 0, TAU);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // The far side is intentionally quieter than the near side.
      const sorted = network.edges.map(edge => ({
        edge, depth: (projected[edge.a].depth + projected[edge.b].depth) / 2
      })).sort((a, b) => a.depth - b.depth);
      ctx.strokeStyle = accent;
      for (const { edge, depth } of sorted) {
        const p = projected[edge.a], q = projected[edge.b];
        const wave = 0.5 + 0.5 * Math.sin(elapsed * 1.3 + edge.phase * TAU);
        ctx.globalAlpha = (0.055 + depth * 0.29) * (0.65 + 0.35 * wave);
        ctx.lineWidth = 0.5 + depth * 0.45;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        if ((edge.a * 7 + edge.b) % 13 === 0) {
          const t = (elapsed * 0.23 + edge.phase) % 1;
          ctx.globalAlpha = Math.sin(t * Math.PI) * (0.22 + depth * 0.65);
          ctx.fillStyle = accent;
          ctx.beginPath(); ctx.arc(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, 1.5 + depth, 0, TAU); ctx.fill();
        }
      }

      ctx.fillStyle = accent;
      for (const p of [...projected].sort((a, b) => a.z - b.z)) {
        ctx.globalAlpha = 0.17 + p.depth * 0.78;
        ctx.beginPath(); ctx.arc(p.x, p.y, (1.05 + p.depth * 1.05) * p.scale, 0, TAU); ctx.fill();
        if (p.depth > 0.82) {
          ctx.globalAlpha = 0.12;
          ctx.beginPath(); ctx.arc(p.x, p.y, 4.2 * p.scale, 0, TAU); ctx.fill();
        }
      }

      // Sparse satellites travel in opposite directions along two orbital planes.
      for (let i = 0; i < 8; i++) {
        const rotation = i % 2 ? 0.48 : -0.48;
        const t = i * TAU / 8 + elapsed * (i % 2 ? -0.24 : 0.19);
        const x = Math.cos(t) * radius * 1.46, y = Math.sin(t) * radius * 0.61;
        ctx.globalAlpha = 0.35 + 0.55 * (1 + Math.sin(t)) / 2;
        ctx.beginPath();
        ctx.arc(cx + x * Math.cos(rotation) - y * Math.sin(rotation),
          cy + x * Math.sin(rotation) + y * Math.cos(rotation), i % 3 === 0 ? 2.3 : 1.3, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function theme() {
      const style = getComputedStyle(element!);
      accent = style.getPropertyValue("--accent").trim() || "#b9e769";
      muted = style.getPropertyValue("--muted").trim() || "#a1a7b3";
      draw();
    }
    function resize() {
      const rect = element!.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width; height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      surface!.width = Math.max(1, Math.round(width * dpr));
      surface!.height = Math.max(1, Math.round(height * dpr));
      const count = width < 330 || window.matchMedia("(pointer: coarse)").matches ? 76 : 128;
      if (network.points.length !== count) network = makeNetwork(count);
      draw();
      setReady(true);
    }
    function active() {
      return visible && !document.hidden && !media.matches && !pausedRef.current;
    }
    function tick(now: number) {
      frame = null;
      if (!active()) return;
      if (!last) last = now;
      const delta = now - last;
      if (delta >= 1000 / 30 - 1) {
        elapsed += Math.min(delta, 100) / 1000;
        last = now;
        if (recenterAt && now >= recenterAt) {
          beginReturn();
        }
        if (returnMotion) {
          const progress = Math.min(1, (elapsed - returnMotion.start) / RETURN_DURATION);
          const remaining = 1 - easeInOutSine(progress);
          tiltX = returnMotion.x * remaining;
          tiltY = returnMotion.y * remaining;
          if (progress >= 1) returnMotion = null;
        } else {
          const smoothing = 1 - Math.exp(-Math.min(delta, 100) / 165);
          tiltX += (targetX - tiltX) * smoothing;
          tiltY += (targetY - tiltY) * smoothing;
        }
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function beginReturn() {
      recenterAt = 0;
      targetX = 0; targetY = 0;
      returnMotion = { x: tiltX, y: tiltY, start: elapsed };
    }
    function sync() {
      if (active()) {
        if (frame === null) { last = 0; frame = requestAnimationFrame(tick); }
      } else if (frame !== null) {
        cancelAnimationFrame(frame); frame = null; last = 0;
      }
    }
    syncRef.current = sync;
    function onMotion() {
      setReduced(media.matches);
      if (media.matches) { touchId = null; recenterAt = 0; returnMotion = null; targetX = 0; targetY = 0; tiltX = 0; tiltY = 0; elapsed = 0; draw(); }
      sync();
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      if (!active()) return;
      recenterAt = 0;
      aim(event, interactionArea);
    }
    function aim(event: PointerEvent, area: HTMLElement) {
      returnMotion = null;
      const rect = area.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      targetY = clamp(2 * (event.clientX - rect.left) / rect.width - 1) * 0.85;
      targetX = clamp(2 * (event.clientY - rect.top) / rect.height - 1) * 0.55;
    }
    function leave(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      beginReturn();
    }
    // Touch is confined to the illustration so scrolling and links remain usable.
    function touchStart(event: PointerEvent) {
      if (event.pointerType !== "touch" || !event.isPrimary || !active()) return;
      touchId = event.pointerId; recenterAt = 0;
      aim(event, surface!);
    }
    function touchMove(event: PointerEvent) {
      if (event.pointerType !== "touch" || event.pointerId !== touchId || !active()) return;
      aim(event, surface!);
    }
    function touchEnd(event: PointerEvent) {
      if (event.pointerType !== "touch" || event.pointerId !== touchId) return;
      touchId = null;
      // A short tap must remain visible long enough for the easing to take effect.
      recenterAt = performance.now() + 350;
    }
    function touchCancel(event: PointerEvent) {
      if (event.pointerType !== "touch" || event.pointerId !== touchId) return;
      touchId = null; beginReturn();
    }
    theme();
    resize();
    const sizes = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    sizes?.observe(element);
    if (!sizes) window.addEventListener("resize", resize);
    const intersection = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting); sync();
    }) : null;
    intersection?.observe(element);
    const colors = new MutationObserver(theme);
    colors.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", onMotion);
    interactionArea.addEventListener("pointermove", move, { passive: true });
    interactionArea.addEventListener("pointerleave", leave);
    surface.addEventListener("pointerdown", touchStart, { passive: true });
    surface.addEventListener("pointermove", touchMove, { passive: true });
    surface.addEventListener("pointerup", touchEnd, { passive: true });
    surface.addEventListener("pointercancel", touchCancel, { passive: true });
    onMotion();
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      sizes?.disconnect(); intersection?.disconnect(); colors.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", onMotion);
      interactionArea.removeEventListener("pointermove", move);
      interactionArea.removeEventListener("pointerleave", leave);
      surface.removeEventListener("pointerdown", touchStart);
      surface.removeEventListener("pointermove", touchMove);
      surface.removeEventListener("pointerup", touchEnd);
      surface.removeEventListener("pointercancel", touchCancel);
      syncRef.current = () => {};
    };
  }, []);

  function toggle() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    syncRef.current();
  }

  return (
    <div className="hero-diagram">
      <div className="diagram-label" aria-hidden="true">FIG. 01 — NEURAL CORE</div>
      <div ref={host} aria-hidden="true" style={{ position: "relative", width: "100%" }}>
        <div style={{ visibility: ready ? "hidden" : "visible" }}>{children}</div>
        <canvas ref={canvas} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: ready ? 1 : 0, pointerEvents: ready ? "auto" : "none", touchAction: reduced ? "auto" : "pan-y pinch-zoom" }} />
      </div>
      <div className="diagram-foot" aria-hidden="true"><span>INPUT / CURIOSITY</span><span>OUTPUT / KNOWLEDGE</span></div>
      <button type="button" onClick={toggle}
        style={{ visibility: ready && !reduced ? "visible" : "hidden", marginTop: 8, background: "transparent", color: "var(--muted)", border: "1px solid var(--control)", borderRadius: 4, padding: "5px 10px", minHeight: 44, font: "11px var(--mono)" }}>
        {paused ? "Reprendre l’animation" : "Mettre l’animation en pause"}
      </button>
    </div>
  );
}
