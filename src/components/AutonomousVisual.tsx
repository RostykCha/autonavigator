"use client";

import { useEffect, useRef } from "react";

const CYAN = "#00d4ff";
const GREEN = "#00ff88";
const PURPLE = "#7928ca";

interface DetectedObject {
  x: number;
  y: number;
  w: number;
  h: number;
  type: "car" | "pedestrian";
  lane: number;
  speed: number;
}

export default function AutonomousVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas!.getBoundingClientRect();
      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = rect.width;
      h = rect.height;
    }

    // Detected objects moving along road
    const objects: DetectedObject[] = [
      { x: 0, y: 0, w: 28, h: 48, type: "car", lane: -1, speed: 0.3 },
      { x: 0, y: 0, w: 28, h: 48, type: "car", lane: 1, speed: 0.5 },
      { x: 0, y: 0, w: 12, h: 12, type: "pedestrian", lane: 2.2, speed: 0.15 },
    ];

    // Scale factor for responsive canvas elements
    function scale() {
      return Math.min(w / 600, 1);
    }

    function drawRoad(cx: number, cy: number, t: number) {
      const roadW = 180 * scale();
      const roadH = h * 0.95;
      const top = cy - roadH / 2;
      const left = cx - roadW / 2;

      // Road surface
      ctx!.fillStyle = "rgba(255,255,255,0.03)";
      ctx!.fillRect(left, top, roadW, roadH);

      // Road edges
      ctx!.strokeStyle = "rgba(255,255,255,0.12)";
      ctx!.lineWidth = 1.5;
      ctx!.setLineDash([]);
      ctx!.beginPath();
      ctx!.moveTo(left, top);
      ctx!.lineTo(left, top + roadH);
      ctx!.moveTo(left + roadW, top);
      ctx!.lineTo(left + roadW, top + roadH);
      ctx!.stroke();

      // Center dashed line
      ctx!.strokeStyle = "rgba(255,255,255,0.08)";
      ctx!.lineWidth = 1;
      ctx!.setLineDash([20, 20]);
      const dashOffset = (t * 40) % 40;
      ctx!.lineDashOffset = -dashOffset;
      ctx!.beginPath();
      ctx!.moveTo(cx, top);
      ctx!.lineTo(cx, top + roadH);
      ctx!.stroke();
      ctx!.setLineDash([]);
      ctx!.lineDashOffset = 0;
    }

    function drawEgoCar(cx: number, cy: number) {
      const s = scale();
      const carW = 34 * s;
      const carH = 60 * s;
      const r = 6 * s;

      // Car glow
      const glowR = 60 * s;
      const glow = ctx!.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      glow.addColorStop(0, "rgba(0,212,255,0.08)");
      glow.addColorStop(1, "rgba(0,212,255,0)");
      ctx!.fillStyle = glow;
      ctx!.fillRect(cx - glowR, cy - glowR, glowR * 2, glowR * 2);

      // Car body
      ctx!.beginPath();
      ctx!.roundRect(cx - carW / 2, cy - carH / 2, carW, carH, r);
      ctx!.fillStyle = "rgba(0,212,255,0.15)";
      ctx!.fill();
      ctx!.strokeStyle = CYAN;
      ctx!.lineWidth = 1.5;
      ctx!.stroke();

      // Windshield
      ctx!.beginPath();
      ctx!.roundRect(cx - 11 * s, cy - carH / 2 + 8 * s, 22 * s, 14 * s, 3 * s);
      ctx!.fillStyle = "rgba(0,212,255,0.25)";
      ctx!.fill();

      // Rear window
      ctx!.beginPath();
      ctx!.roundRect(cx - 9 * s, cy + carH / 2 - 18 * s, 18 * s, 10 * s, 2 * s);
      ctx!.fillStyle = "rgba(0,212,255,0.15)";
      ctx!.fill();
    }

    function drawLidarScan(cx: number, cy: number, t: number) {
      const scanAngle = (t * 1.8) % (Math.PI * 2);
      const scanRadius = 200 * scale();

      // Full 360 faded detection zone
      ctx!.beginPath();
      ctx!.arc(cx, cy, scanRadius, 0, Math.PI * 2);
      ctx!.strokeStyle = "rgba(0,212,255,0.04)";
      ctx!.lineWidth = 1;
      ctx!.stroke();

      // Range rings
      for (let r = 60; r <= scanRadius; r += 70) {
        ctx!.beginPath();
        ctx!.arc(cx, cy, r, 0, Math.PI * 2);
        ctx!.strokeStyle = "rgba(0,212,255,0.03)";
        ctx!.lineWidth = 0.5;
        ctx!.stroke();
      }

      // Scanning beam (two opposing beams)
      for (let offset = 0; offset < 2; offset++) {
        const angle = scanAngle + offset * Math.PI;
        const beamSpread = 0.15;

        ctx!.beginPath();
        ctx!.moveTo(cx, cy);
        ctx!.arc(cx, cy, scanRadius, angle - beamSpread, angle + beamSpread);
        ctx!.closePath();

        const grad = ctx!.createRadialGradient(cx, cy, 20, cx, cy, scanRadius);
        grad.addColorStop(0, "rgba(0,212,255,0.12)");
        grad.addColorStop(0.6, "rgba(0,212,255,0.04)");
        grad.addColorStop(1, "rgba(0,212,255,0)");
        ctx!.fillStyle = grad;
        ctx!.fill();
      }

      // Lidar point cloud (dots along recent scan arc)
      const pointCount = 40;
      const arcLength = 0.8;
      for (let i = 0; i < pointCount; i++) {
        const a = scanAngle - arcLength + (arcLength * i) / pointCount;
        const dist = 50 + Math.random() * (scanRadius - 60);
        const px = cx + Math.cos(a) * dist;
        const py = cy + Math.sin(a) * dist;
        const alpha = (1 - (arcLength - (scanAngle - a)) / arcLength) * 0.5;

        ctx!.beginPath();
        ctx!.arc(px, py, 1, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(0,212,255,${Math.max(0.05, alpha * 0.3)})`;
        ctx!.fill();
      }
    }

    function drawSensorCones(cx: number, cy: number, t: number) {
      const s = scale();
      const pulse = Math.sin(t * 2) * 0.02 + 0.06;

      // Front camera cone (narrow, long)
      drawCone(cx, cy - 30 * s, -Math.PI / 2, 0.35, 180 * s, CYAN, pulse);

      // Front radar (wider, medium)
      drawCone(cx, cy - 25 * s, -Math.PI / 2, 0.7, 130 * s, GREEN, pulse * 0.7);

      // Rear radar
      drawCone(cx, cy + 30 * s, Math.PI / 2, 0.6, 100 * s, PURPLE, pulse * 0.5);

      // Side sensors
      drawCone(cx - 17 * s, cy, Math.PI, 0.5, 70 * s, GREEN, pulse * 0.5);
      drawCone(cx + 17 * s, cy, 0, 0.5, 70 * s, GREEN, pulse * 0.5);
    }

    function drawCone(
      x: number,
      y: number,
      angle: number,
      spread: number,
      length: number,
      color: string,
      alpha: number
    ) {
      ctx!.beginPath();
      ctx!.moveTo(x, y);
      ctx!.arc(x, y, length, angle - spread, angle + spread);
      ctx!.closePath();

      const grad = ctx!.createRadialGradient(x, y, 0, x, y, length);
      const rgb = hexToRgb(color);
      grad.addColorStop(0, `rgba(${rgb},${alpha})`);
      grad.addColorStop(0.7, `rgba(${rgb},${alpha * 0.3})`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      ctx!.fillStyle = grad;
      ctx!.fill();
    }

    function drawDetectedObjects(cx: number, cy: number, t: number) {
      const s = scale();
      const laneW = 45 * s;

      for (const obj of objects) {
        // Cycle position vertically
        const cycle = ((t * obj.speed * 60) % (h * 1.2)) - h * 0.1;
        obj.x = cx + obj.lane * laneW;
        obj.y = cy - h / 2 + cycle;

        // Only draw if in visible area
        if (obj.y < cy - h / 2 - 30 || obj.y > cy + h / 2 + 30) return;

        const color = obj.type === "car" ? PURPLE : GREEN;
        const rgb = hexToRgb(color);

        // Bounding box
        ctx!.strokeStyle = `rgba(${rgb},0.5)`;
        ctx!.lineWidth = 1;
        ctx!.setLineDash([3, 3]);
        ctx!.strokeRect(
          obj.x - obj.w / 2,
          obj.y - obj.h / 2,
          obj.w,
          obj.h
        );
        ctx!.setLineDash([]);

        // Fill
        ctx!.fillStyle = `rgba(${rgb},0.08)`;
        ctx!.fillRect(
          obj.x - obj.w / 2,
          obj.y - obj.h / 2,
          obj.w,
          obj.h
        );

        // Corner markers
        const m = 5;
        ctx!.strokeStyle = `rgba(${rgb},0.7)`;
        ctx!.lineWidth = 1.5;
        ctx!.setLineDash([]);
        const corners = [
          [obj.x - obj.w / 2, obj.y - obj.h / 2],
          [obj.x + obj.w / 2, obj.y - obj.h / 2],
          [obj.x - obj.w / 2, obj.y + obj.h / 2],
          [obj.x + obj.w / 2, obj.y + obj.h / 2],
        ];
        for (const [px, py] of corners) {
          const sx = px === obj.x - obj.w / 2 ? 1 : -1;
          const sy = py === obj.y - obj.h / 2 ? 1 : -1;
          ctx!.beginPath();
          ctx!.moveTo(px + sx * m, py);
          ctx!.lineTo(px, py);
          ctx!.lineTo(px, py + sy * m);
          ctx!.stroke();
        }

        // Label
        ctx!.font = `${Math.max(7 * s, 6)}px monospace`;
        ctx!.fillStyle = `rgba(${rgb},0.6)`;
        const label = obj.type === "car" ? "VEH" : "PED";
        ctx!.fillText(label, obj.x - obj.w / 2, obj.y - obj.h / 2 - 4);
      }
    }

    function drawRoutePath(cx: number, cy: number, t: number) {
      const routeX = cx;
      const top = cy - h * 0.45;
      const bottom = cy + h * 0.45;

      // Waypoints
      const waypointCount = 5;
      const spacing = (bottom - top) / (waypointCount + 1);
      const pulse = Math.sin(t * 3);

      for (let i = 0; i < waypointCount; i++) {
        const wy = top + spacing * (i + 1);
        const wobble = Math.sin(t * 1.5 + i * 0.8) * 3;
        const wx = routeX + wobble;
        const alpha = 0.15 + pulse * 0.05;

        // Waypoint diamond
        ctx!.save();
        ctx!.translate(wx, wy);
        ctx!.rotate(Math.PI / 4);
        ctx!.fillStyle = `rgba(0,255,136,${alpha})`;
        ctx!.fillRect(-3, -3, 6, 6);
        ctx!.strokeStyle = `rgba(0,255,136,${alpha + 0.15})`;
        ctx!.lineWidth = 0.5;
        ctx!.strokeRect(-3, -3, 6, 6);
        ctx!.restore();
      }

      // Route line (dashed, moving)
      ctx!.strokeStyle = "rgba(0,255,136,0.1)";
      ctx!.lineWidth = 1;
      ctx!.setLineDash([8, 12]);
      ctx!.lineDashOffset = -(t * 30) % 20;
      ctx!.beginPath();
      ctx!.moveTo(routeX, top);
      ctx!.lineTo(routeX, bottom);
      ctx!.stroke();
      ctx!.setLineDash([]);
      ctx!.lineDashOffset = 0;
    }

    function drawHUD(cx: number, cy: number, t: number) {
      const s = scale();
      // Hide HUD on very small screens
      if (s < 0.5) return;

      const top = cy - h * 0.42;
      const right = cx + 120 * s;
      const alpha = 0.35 + Math.sin(t * 2) * 0.05;
      const fontSize = Math.max(8 * s, 6);
      const lineH = 14 * s;

      ctx!.font = `${fontSize}px monospace`;

      // Speed
      ctx!.fillStyle = `rgba(0,212,255,${alpha})`;
      ctx!.fillText("SPD  72 km/h", right, top);
      ctx!.fillText("MODE AUTO", right, top + lineH);

      // Sensor status
      ctx!.fillStyle = `rgba(0,255,136,${alpha})`;
      ctx!.fillText("LIDAR ●", right, top + lineH * 2.3);
      ctx!.fillText("RADAR ●", right, top + lineH * 3.2);
      ctx!.fillText("CAM   ●", right, top + lineH * 4);

      // Left side data
      const left = cx - 120 * s;
      ctx!.fillStyle = `rgba(121,40,202,${alpha})`;
      ctx!.textAlign = "right";
      ctx!.fillText("OBJ  3", left, top);
      ctx!.fillText("LANE CENTER", left, top + lineH);
      ctx!.fillText("NAV  ACTIVE", left, top + lineH * 2.3);
      ctx!.textAlign = "left";
    }

    function animate() {
      timeRef.current += 1 / 60;
      const t = timeRef.current;

      ctx!.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      drawRoad(cx, cy, t);
      drawRoutePath(cx, cy, t);
      drawLidarScan(cx, cy, t);
      drawSensorCones(cx, cy, t);
      drawDetectedObjects(cx, cy, t);
      drawEgoCar(cx, cy);
      drawHUD(cx, cy, t);

      animRef.current = requestAnimationFrame(animate);
    }

    resize();
    animate();

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ pointerEvents: "none" }}
    />
  );
}

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
