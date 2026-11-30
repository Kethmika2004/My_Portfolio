import React, { useEffect, useRef } from 'react';

/**
 * Lightweight 60fps HTML5 Canvas background rendering gentle mathematical /
 * classical-string harmonic sine waves that subtly respond to cursor movement.
 */
export const HarmonicWaveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      pointer.targetX = e.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const waves = [
      { amplitude: 34, frequency: 0.0042, speed: 0.009, yRatio: 0.36, color: 'rgba(212, 175, 55, 0.22)', lineWidth: 1.5, harmonic: 2 },
      { amplitude: 24, frequency: 0.0061, speed: -0.007, yRatio: 0.44, color: 'rgba(244, 241, 234, 0.09)', lineWidth: 1.1, harmonic: 3 },
      { amplitude: 42, frequency: 0.0031, speed: 0.0055, yRatio: 0.54, color: 'rgba(212, 175, 55, 0.14)', lineWidth: 1.25, harmonic: 1.5 },
      { amplitude: 18, frequency: 0.0078, speed: 0.011, yRatio: 0.62, color: 'rgba(52, 211, 153, 0.08)', lineWidth: 0.9, harmonic: 4 },
      { amplitude: 28, frequency: 0.0048, speed: -0.006, yRatio: 0.72, color: 'rgba(244, 241, 234, 0.055)', lineWidth: 1.0, harmonic: 2.5 },
    ];

    let phase = 0;

    const render = () => {
      phase += 1;
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle warm champagne-gold radial resonance following cursor
      const glowX = pointer.x * width;
      const glowY = pointer.y * height;
      const grad = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.max(width * 0.42, 320));
      grad.addColorStop(0, 'rgba(212, 175, 55, 0.075)');
      grad.addColorStop(0.55, 'rgba(212, 175, 55, 0.02)');
      grad.addColorStop(1, 'rgba(11, 13, 16, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw harmonic sine curves (superposition of fundamental + overtone)
      const cursorAmpBoost = 1 + (pointer.y - 0.5) * 0.45;
      const cursorPhaseShift = (pointer.x - 0.5) * 2.4;

      for (const w of waves) {
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.lineWidth;

        const baseY = height * w.yRatio;
        const step = width > 900 ? 10 : 14;

        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(width, 1);
          // Smooth envelope tapering subtly at edges like a plucked string
          const envelope = Math.sin(normX * Math.PI) * 0.65 + 0.35;
          const distToCursor = Math.abs(normX - pointer.x);
          const localResonance = Math.exp(-distToCursor * distToCursor * 9) * 14;

          const primary = Math.sin(x * w.frequency + phase * w.speed + cursorPhaseShift);
          const overtone =
            0.35 * Math.sin(x * w.frequency * w.harmonic - phase * w.speed * 1.35 + cursorPhaseShift * 0.5);

          const y = baseY + (primary + overtone) * (w.amplitude * cursorAmpBoost + localResonance) * envelope;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
};
