import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rot: number;
  vr: number;
  life: number;
}

interface FloatingBadge {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
}

type ConfettiListener = (count: number) => void;
type BadgeListener = (text: string, x?: number, y?: number, color?: string) => void;

const confettiListeners = new Set<ConfettiListener>();
const badgeListeners = new Set<BadgeListener>();

export function triggerConfetti(count = 55): void {
  confettiListeners.forEach((fn) => fn(count));
}

export function triggerFloatBadge(text: string, x?: number, y?: number, color = '#059669'): void {
  badgeListeners.forEach((fn) => fn(text, x, y, color));
}

export function ConfettiOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const [badges, setBadges] = useState<FloatingBadge[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#007AFF', '#10B981', '#F59E0B', '#38BDF8', '#8B5CF6', '#FB7185'];

    const loop = () => {
      ctx.clearRect(0, 0, viewW, viewH);
      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.985;
        p.rot += p.vr;
        p.life -= 0.016;
        if (p.life > 0 && p.y < viewH + 30) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
          next.push(p);
        }
      }
      particlesRef.current = next;
      if (next.length > 0) {
        rafRef.current = requestAnimationFrame(loop);
      } else {
        rafRef.current = null;
      }
    };

    const onFire: ConfettiListener = (count) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cx = window.innerWidth / 2;
      const cy = Math.min(window.innerHeight * 0.36, 260);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3.8 + Math.random() * 6.5;
        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * 90,
          y: cy + (Math.random() - 0.5) * 30,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4.2,
          w: 6 + Math.random() * 4,
          h: 3.5 + Math.random() * 3.5,
          color: colors[i % colors.length],
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.22,
          life: 1,
        });
      }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    let seq = 1;
    const onBadge: BadgeListener = (text, x, y, color = '#059669') => {
      const id = seq++;
      const px = typeof x === 'number' ? x : window.innerWidth / 2;
      const py = typeof y === 'number' ? y : 120;
      setBadges((prev) => [...prev.slice(-3), { id, text, x: px, y: py, color }]);
      window.setTimeout(() => {
        setBadges((prev) => prev.filter((b) => b.id !== id));
      }, 920);
    };

    confettiListeners.add(onFire);
    badgeListeners.add(onBadge);

    return () => {
      window.removeEventListener('resize', resize);
      confettiListeners.delete(onFire);
      badgeListeners.delete(onBadge);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-50"
      />
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <AnimatePresence>
          {badges.map((b) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 10, scale: 0.84 }}
              animate={{ opacity: 1, y: -22, scale: 1 }}
              exit={{ opacity: 0, y: -42, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              style={{
                left: Math.max(72, Math.min(window.innerWidth - 72, b.x)),
                top: Math.max(70, b.y),
                color: b.color,
              }}
              className="fixed -translate-x-1/2 font-display font-bold text-sm sm:text-base tracking-tight drop-shadow-sm whitespace-nowrap"
            >
              {b.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
