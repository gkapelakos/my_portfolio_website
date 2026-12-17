"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const tau = Math.PI * 2;
const { sin, cos } = Math;
const rings = 156,
  sides = 32;

// Sweep a circle along a trefoil, perpendicular to its tangent.
function mesh() {
  const centre = (t: number) => [
    sin(t) + 2 * sin(2 * t),
    cos(t) - 2 * cos(2 * t),
    -1.22 * sin(3 * t),
  ];
  return Array.from({ length: rings }, (_, i) => {
    const t = (tau * i) / rings;
    const [x, y, z] = centre(t);
    const [dx, dy, dz] = centre(t + 0.001).map((v, k) => v - [x, y, z][k]);
    const a = Math.atan2(dy, dx),
      b = Math.atan2(dz, Math.hypot(dx, dy));
    return Array.from({ length: sides }, (_, j) => {
      const u = (tau * j) / sides,
        r = 0.79 * cos(u),
        s = 0.79 * sin(u);
      return [
        x - r * sin(a) - s * cos(a) * sin(b),
        y + r * cos(a) - s * sin(a) * sin(b),
        z + s * cos(b),
      ];
    });
  });
}

export default function Knot({ el }: { el: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const angle = useRef([0.28, -0.32]);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const points = mesh();
    function draw() {
      if (!ctx) return;
      const size = canvas.width;
      ctx.clearRect(0, 0, size, size);
      const [pitch, roll] = angle.current;
      const rows = points.map((row) =>
        row.map(([x, y, z]) => {
          const v = y * cos(pitch) - z * sin(pitch);
          return [
            ((x * cos(roll) - v * sin(roll)) * size) / 8 + size / 2,
            ((x * sin(roll) + v * cos(roll)) * size) / 8 + size / 2,
            y * sin(pitch) + z * cos(pitch),
          ];
        }),
      );
      const faces = [];
      for (let i = 0; i < rings; i++) {
        const row = rows[i],
          next = rows[(i + 1) % rings];
        for (let j = 0; j < sides; j++) {
          const k = (j + 1) % sides;
          const a = row[j],
            b = next[j],
            c = next[k],
            d = row[k];
          if ((b[0] - a[0]) * (d[1] - a[1]) > (b[1] - a[1]) * (d[0] - a[0]))
            continue;
          faces.push({ a, b, c, d, z: (a[2] + c[2]) / 2 });
        }
      }
      ctx.lineWidth = size / 610;
      ctx.lineJoin = "round";
      for (const { a, b, c, d, z } of faces.sort((a, b) => a.z - b.z)) {
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.lineTo(c[0], c[1]);
        ctx.lineTo(d[0], d[1]);
        ctx.closePath();
        ctx.fillStyle = "hsl(236 74% " + (15 + z * 3) + "%)";
        ctx.fill();
        ctx.strokeStyle =
          "hsl(" + (232 - z * 6) + " 100% " + (62 + z * 10) + "%)";
        ctx.stroke();
      }
    }
    let frame = 0,
      last = 0;
    function tick(now: number) {
      if (now - last > 32) {
        angle.current[1] += Math.min(50, now - last) * 0.00018;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !paused) frame = requestAnimationFrame(tick);
    });
    visibility.observe(canvas);
    const resize = new ResizeObserver(() => {
      canvas.width = canvas.height = Math.round(
        canvas.clientWidth * Math.min(devicePixelRatio, 2),
      );
      draw();
    });
    resize.observe(canvas);
    let x = 0,
      y = 0;
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      x = e.clientX;
      y = e.clientY;
    };
    canvas.onpointermove = (e) => {
      if (!canvas.hasPointerCapture(e.pointerId)) return;
      angle.current[1] += (e.clientX - x) * 0.01;
      angle.current[0] += (e.clientY - y) * 0.01;
      x = e.clientX;
      y = e.clientY;
      draw();
    };
    return () => {
      visibility.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      canvas.onpointerdown = canvas.onpointermove = null;
    };
  }, [paused]);
  return (
    <div className="art">
      <canvas ref={ref} aria-hidden="true" />
      <div className="controls">
        <span>{el ? "Σύρε για περιστροφή" : "Drag to rotate"}</span>
        <button
          onClick={() => setPaused(!paused)}
          aria-label={
            paused
              ? el
                ? "Κίνηση"
                : "Play animation"
              : el
                ? "Παύση"
                : "Pause animation"
          }
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </div>
  );
}
