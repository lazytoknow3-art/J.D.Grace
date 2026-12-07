import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks';

/**
 * Subtle animated water ripples/bubbles in the hero background.
 * Uses canvas for performance, respects prefers-reduced-motion.
 */
export default function WaterBackground() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let bubbles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const createBubble = () => ({
      x: Math.random() * canvas.offsetWidth,
      y: canvas.offsetHeight + 10,
      radius: Math.random() * 4 + 1,
      speed: Math.random() * 0.5 + 0.2,
      opacity: Math.random() * 0.3 + 0.05,
      wobble: Math.random() * 2 - 1,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      phase: Math.random() * Math.PI * 2,
    });

    const init = () => {
      resize();
      bubbles = Array.from({ length: 20 }, createBubble);
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      // Draw ripple circles
      for (let i = 0; i < 3; i++) {
        const t = (time * 0.001 + i * 2) % 8;
        const progress = t / 8;
        const x = canvas.offsetWidth * (0.2 + i * 0.3);
        const y = canvas.offsetHeight * 0.7;
        const radius = progress * 120;
        const opacity = (1 - progress) * 0.06;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(19, 168, 224, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw bubbles
      bubbles.forEach((bubble) => {
        bubble.y -= bubble.speed;
        bubble.x += Math.sin(bubble.phase) * bubble.wobble;
        bubble.phase += bubble.wobbleSpeed;

        if (bubble.y < -10) {
          Object.assign(bubble, createBubble());
        }

        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(19, 168, 224, ${bubble.opacity})`;
        ctx.fill();

        // Tiny highlight
        ctx.beginPath();
        ctx.arc(
          bubble.x - bubble.radius * 0.3,
          bubble.y - bubble.radius * 0.3,
          bubble.radius * 0.3,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(255, 255, 255, ${bubble.opacity * 0.5})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    init();
    animationId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full border border-aqua/20" />
        <div className="absolute bottom-1/3 right-1/3 w-60 h-60 rounded-full border border-aqua/10" />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

