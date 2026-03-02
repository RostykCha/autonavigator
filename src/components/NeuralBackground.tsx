"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  color: string;
  baseAlpha: number;
  alpha: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const COLORS = ["#00d4ff", "#7928ca", "#00ff88"];
const CONNECTION_DISTANCE = 150;
const MOUSE_ATTRACT_RADIUS = 250;
const MOUSE_CONNECT_RADIUS = 200;

function getParticleCount() {
  if (typeof window === "undefined") return 90;
  return window.innerWidth < 640 ? 40 : 90;
}
const RIPPLE_SPEED = 6;

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const mouseVelRef = useRef({ x: 0, y: 0, speed: 0 });
  const prevMouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef<Particle[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const animationRef = useRef<number>(0);
  const dimensionsRef = useRef({ w: 0, h: 0 });

  const handlePointerMove = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const prev = prevMouseRef.current;
    mouseVelRef.current = {
      x: x - prev.x,
      y: y - prev.y,
      speed: Math.sqrt((x - prev.x) ** 2 + (y - prev.y) ** 2),
    };
    prevMouseRef.current = { x, y };
    mouseRef.current = { x, y, active: true };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas!.getBoundingClientRect();
      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      dimensionsRef.current = { w: rect.width, h: rect.height };
    }

    function createParticles() {
      const { w, h } = dimensionsRef.current;
      const particles: Particle[] = [];
      const count = getParticleCount();
      for (let i = 0; i < count; i++) {
        const baseRadius = Math.random() * 2 + 1;
        const baseAlpha = Math.random() * 0.5 + 0.2;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          baseRadius,
          radius: baseRadius,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          baseAlpha,
          alpha: baseAlpha,
        });
      }
      particlesRef.current = particles;
    }

    function spawnRipple(x: number, y: number) {
      ripplesRef.current.push({
        x,
        y,
        radius: 0,
        maxRadius: 300,
        alpha: 0.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    function animate() {
      const { w, h } = dimensionsRef.current;
      if (w === 0 || h === 0) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      ctx!.clearRect(0, 0, w, h);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const mouseVel = mouseVelRef.current;
      const ripples = ripplesRef.current;

      // --- Update & draw ripples ---
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += RIPPLE_SPEED;
        r.alpha *= 0.96;

        if (r.alpha < 0.01 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        // Ripple ring
        ctx!.beginPath();
        ctx!.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx!.strokeStyle = hexToRgba(r.color, r.alpha * 0.5);
        ctx!.lineWidth = 2;
        ctx!.stroke();

        // Push particles outward from ripple
        for (const p of particles) {
          const dx = p.x - r.x;
          const dy = p.y - r.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ringDist = Math.abs(dist - r.radius);
          if (ringDist < 30 && dist > 0) {
            const force = (1 - ringDist / 30) * r.alpha * 2;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }
      }

      // --- Update particles ---
      for (const p of particles) {
        let targetAlpha = p.baseAlpha;
        let targetRadius = p.baseRadius;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MOUSE_ATTRACT_RADIUS && dist > 0) {
            const t = dist / MOUSE_ATTRACT_RADIUS;

            // Gentle attraction toward cursor
            const attractForce = (1 - t) * 0.08;
            p.vx -= (dx / dist) * attractForce;
            p.vy -= (dy / dist) * attractForce;

            // Slight push from mouse velocity for a "wake" effect
            const velInfluence = Math.min(mouseVel.speed * 0.01, 0.5) * (1 - t);
            p.vx += mouseVel.x * velInfluence * 0.05;
            p.vy += mouseVel.y * velInfluence * 0.05;

            // Inner repulsion so particles don't collapse into cursor
            if (dist < 40) {
              const repel = (40 - dist) / 40;
              p.vx += (dx / dist) * repel * 0.6;
              p.vy += (dy / dist) * repel * 0.6;
            }

            // Brighten and enlarge near cursor
            targetAlpha = p.baseAlpha + (1 - p.baseAlpha) * (1 - t) * 0.8;
            targetRadius = p.baseRadius + p.baseRadius * (1 - t) * 1.5;
          }
        }

        // Smooth interpolation for alpha/radius
        p.alpha += (targetAlpha - p.alpha) * 0.08;
        p.radius += (targetRadius - p.radius) * 0.08;

        // Damping
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Speed limit
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 3) {
          p.vx = (p.vx / speed) * 3;
          p.vy = (p.vy / speed) * 3;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        // Draw outer glow
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(p.color, p.alpha * 0.08);
        ctx!.fill();

        // Draw particle core
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(p.color, p.alpha);
        ctx!.fill();
      }

      // --- Draw particle-to-particle connections ---
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            const t = 1 - dist / CONNECTION_DISTANCE;
            // Brighter connections when both particles are near mouse
            const boost = Math.min(a.alpha, b.alpha) / Math.max(a.baseAlpha, b.baseAlpha);
            const opacity = t * 0.12 * boost;

            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            const gradient = ctx!.createLinearGradient(a.x, a.y, b.x, b.y);
            gradient.addColorStop(0, hexToRgba(a.color, opacity));
            gradient.addColorStop(1, hexToRgba(b.color, opacity));
            ctx!.strokeStyle = gradient;
            ctx!.lineWidth = t * 1.2;
            ctx!.stroke();
          }
        }
      }

      // --- Draw cursor-to-particle connections ---
      if (mouse.active) {
        for (const p of particles) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MOUSE_CONNECT_RADIUS) {
            const t = 1 - dist / MOUSE_CONNECT_RADIUS;
            const opacity = t * 0.25;

            ctx!.beginPath();
            ctx!.moveTo(mouse.x, mouse.y);
            ctx!.lineTo(p.x, p.y);
            ctx!.strokeStyle = hexToRgba(p.color, opacity);
            ctx!.lineWidth = t * 1.5;
            ctx!.stroke();
          }
        }

        // Cursor glow
        const glowSize = 120 + mouseVel.speed * 0.8;
        const grad = ctx!.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, glowSize
        );
        grad.addColorStop(0, "rgba(0, 212, 255, 0.10)");
        grad.addColorStop(0.4, "rgba(121, 40, 202, 0.04)");
        grad.addColorStop(1, "rgba(0, 255, 136, 0)");
        ctx!.fillStyle = grad;
        ctx!.fillRect(
          mouse.x - glowSize, mouse.y - glowSize,
          glowSize * 2, glowSize * 2
        );

        // Cursor dot
        ctx!.beginPath();
        ctx!.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(0, 212, 255, 0.5)";
        ctx!.fill();
      }

      // Decay mouse velocity
      mouseVelRef.current.speed *= 0.9;
      mouseVelRef.current.x *= 0.9;
      mouseVelRef.current.y *= 0.9;

      animationRef.current = requestAnimationFrame(animate);
    }

    // Check if pointer is within the canvas bounds
    function isOverCanvas(clientX: number, clientY: number) {
      const rect = canvas!.getBoundingClientRect();
      return (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      );
    }

    // Listen on document so events aren't blocked by higher z-index layers
    function onMouseMove(e: MouseEvent) {
      if (isOverCanvas(e.clientX, e.clientY)) {
        handlePointerMove(e.clientX, e.clientY);
      } else {
        mouseRef.current = { x: -1000, y: -1000, active: false };
      }
    }

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        if (isOverCanvas(t.clientX, t.clientY)) {
          handlePointerMove(t.clientX, t.clientY);
        }
      }
    }

    function onTouchStart(e: TouchEvent) {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        if (isOverCanvas(t.clientX, t.clientY)) {
          handlePointerMove(t.clientX, t.clientY);
          const rect = canvas!.getBoundingClientRect();
          spawnRipple(t.clientX - rect.left, t.clientY - rect.top);
        }
      }
    }

    function onClick(e: MouseEvent) {
      if (isOverCanvas(e.clientX, e.clientY)) {
        const rect = canvas!.getBoundingClientRect();
        spawnRipple(e.clientX - rect.left, e.clientY - rect.top);
      }
    }

    function onTouchEnd() {
      mouseRef.current = { x: -1000, y: -1000, active: false };
      prevMouseRef.current = { x: -1000, y: -1000 };
    }

    function onResize() {
      resize();
      createParticles();
    }

    resize();
    createParticles();
    animate();

    window.addEventListener("resize", onResize);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("click", onClick);
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchend", onTouchEnd);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("click", onClick);
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
    };
  }, [handlePointerMove]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    />
  );
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
