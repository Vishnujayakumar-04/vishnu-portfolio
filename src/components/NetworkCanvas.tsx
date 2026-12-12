import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface NetworkCanvasProps {
  className?: string;
  /** Nodes per 10,000 px² of canvas. */
  density?: number;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Drawn as a small square, like a server on a network map. */
  hub: boolean;
}

interface Packet {
  from: number;
  to: number;
  t: number;
  color: string;
}

const LINK = 150; // nodes closer than this (px) are linked
const DRIFT = 0.014; // max node drift, px per ms
const PACKET_SPEED = 0.11; // px per ms
const MAX_PACKETS = 4;
const PACKET_COLORS = ['78, 211, 142', '143, 176, 255']; // signal-bright, light blueprint blue

/*
  A slow-moving network map behind the navy bands: nodes drift, nearby nodes
  link up, and packets hop from node to node as if being routed. It pauses
  when off screen or in a background tab, and draws one still frame when the
  visitor prefers reduced motion.
*/
const NetworkCanvas = ({ className = '', density = 0.6 }: NetworkCanvasProps) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    let frame = 0;
    let last = 0;
    let sinceSpawn = 0;
    let onScreen = false;

    const dist = (a: Node, b: Node) => Math.hypot(a.x - b.x, a.y - b.y);
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
    const neighbours = (i: number) => {
      const out: number[] = [];
      for (let j = 0; j < nodes.length; j++) if (j !== i && dist(nodes[i], nodes[j]) < LINK) out.push(j);
      return out;
    };

    const seed = () => {
      const count = Math.max(14, Math.min(90, Math.round(((w * h) / 10000) * density)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 2 * DRIFT,
        vy: (Math.random() - 0.5) * 2 * DRIFT,
        hub: i % 9 === 0,
      }));
      packets = [];
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = dist(nodes[i], nodes[j]);
          if (d >= LINK) continue;
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.17 * (1 - d / LINK)})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
      for (const n of nodes) {
        if (n.hub) {
          ctx.fillStyle = 'rgba(143, 176, 255, 0.75)';
          ctx.fillRect(n.x - 2.5, n.y - 2.5, 5, 5);
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (const p of packets) {
        const a = nodes[p.from];
        const b = nodes[p.to];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.fillStyle = `rgba(${p.color}, 0.16)`;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${p.color}, 0.95)`;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (dt: number) => {
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      sinceSpawn += dt;
      if (sinceSpawn > 1400 && packets.length < MAX_PACKETS) {
        sinceSpawn = 0;
        const from = Math.floor(Math.random() * nodes.length);
        const options = neighbours(from);
        if (options.length) {
          packets.push({ from, to: pick(options), t: 0, color: Math.random() < 0.6 ? PACKET_COLORS[0] : PACKET_COLORS[1] });
        }
      }

      packets = packets.filter((p) => {
        const len = dist(nodes[p.from], nodes[p.to]);
        if (len > LINK * 1.15) return false; // the link drifted apart
        p.t += (PACKET_SPEED * dt) / Math.max(len, 1);
        if (p.t < 1) return true;
        // Arrived: usually hop on to another neighbour, like a routed packet.
        const next = neighbours(p.to).filter((j) => j !== p.from);
        if (next.length && Math.random() < 0.65) {
          p.from = p.to;
          p.to = pick(next);
          p.t = 0;
          return true;
        }
        return false;
      });
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      step(dt);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || reduce || !onScreen || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prevW = w;
      const prevH = h;
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Re-seed on a real width change; otherwise stretch the map to the new size.
      if (!nodes.length || Math.abs(w - prevW) > 60) {
        seed();
      } else {
        for (const n of nodes) {
          n.x *= w / prevW;
          n.y *= h / prevH;
        }
      }
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    intersectionObserver.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduce, density]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
};

export default NetworkCanvas;
