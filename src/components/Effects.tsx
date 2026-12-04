import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { IMAGES } from '../data/clinicData';

export function GoldParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 14 : 28;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.1,
      a: Math.random() * 0.45 + 0.15,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(185, 154, 104, ${p.a})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(drawParticles);
    };

    rafId = requestAnimationFrame(drawParticles);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="gold-particles"
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none opacity-70"
    />
  );
}

export function CinematicIntro({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(() => {
    try {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return false;
      return sessionStorage.getItem('skinology_intro_played') !== '1';
    } catch {
      return false;
    }
  });

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const tileRef = useRef<HTMLDivElement | null>(null);
  const brandRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!visible || !overlayRef.current || !tileRef.current || !brandRef.current) {
      return;
    }
    try {
      sessionStorage.setItem('skinology_intro_played', '1');
    } catch {
      // Ignore storage error
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });
      tl.from(tileRef.current, {
        scale: 0.78,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
      })
        .from(
          brandRef.current,
          { y: 18, opacity: 0, duration: 0.55, ease: 'power2.out' },
          '-=0.4',
        )
        .to(tileRef.current, {
          scale: 1.15,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.inOut',
          delay: 0.35,
        })
        .to(
          overlayRef.current,
          { opacity: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.35',
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      id="cinematic-intro"
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-warm-ivory flex flex-col items-center justify-center p-6 pointer-events-none"
    >
      <div className="relative flex flex-col items-center justify-center max-w-md w-full text-center gap-6">
        <div className="gold-glow-orb absolute -inset-16 rounded-full blur-2xl pointer-events-none" />
        <div
          ref={tileRef}
          className="relative w-44 h-56 md:w-56 md:h-72 rounded-xl overflow-hidden shadow-2xl border border-elegant-gold/40"
        >
          <img
            src={IMAGES.serumEditorial}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div ref={brandRef} className="relative flex flex-col items-center gap-2.5">
          <img
            src={IMAGES.logo}
            alt=""
            className="w-12 h-12 rounded-full bg-pure-white p-1.5 object-contain border border-outline-variant/60 shadow-sm"
          />
          <span className="font-display text-headline-lg-mobile md:text-headline-lg tracking-widest text-deep-charcoal">
            SKINOLOGY
          </span>
          <span className="font-label text-label-lg uppercase text-primary">
            Your Skin. Your Confidence. Our Care.
          </span>
        </div>
      </div>
    </div>
  );
}
