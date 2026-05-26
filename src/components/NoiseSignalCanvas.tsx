import { useEffect, useRef } from 'react';

interface NoiseSignalCanvasProps {
  className?: string;
  active?: boolean;
}

export function NoiseSignalCanvas({ className = '', active = true }: NoiseSignalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      // Set display size (css pixels)
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      if (!active) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      const isDarkMode = document.documentElement.classList.contains('dark');

      // Draw background grid lines (sleek technology mesh grid)
      ctx.strokeStyle = isDarkMode ? 'rgba(16, 185, 129, 0.22)' : 'rgba(16, 185, 129, 0.18)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw 3 overlapping waves with neon glow styling
      const waveConfigs = isDarkMode
        ? [
            {
              glowColor: '#00ff87', // High brightness Neon Green
              coreColor: '#e0ffe3', // Light Greenish White core
              lineWidth: 2,
              freq: 0.015,
              speed: 0.04,
              amp: height * 0.25,
              noiseAmp: 35,
            },
            {
              glowColor: '#00f0ff', // High brightness Neon Cyan
              coreColor: '#e0faff', // Light Cyanish White core
              lineWidth: 1.5,
              freq: 0.012,
              speed: -0.03,
              amp: height * 0.22,
              noiseAmp: 25,
            },
            {
              glowColor: '#d946ef', // Bright Neon Fuchsia/Indigo
              coreColor: '#fdf4ff', // Light Pinkish White core
              lineWidth: 1.2,
              freq: 0.02,
              speed: 0.02,
              amp: height * 0.28,
              noiseAmp: 45,
            },
          ]
        : [
            {
              glowColor: 'rgba(16, 185, 129, 0.55)', // Emerald glow
              coreColor: '#047857', // High contrast Emerald Green core
              lineWidth: 2.2,
              freq: 0.015,
              speed: 0.04,
              amp: height * 0.25,
              noiseAmp: 35,
            },
            {
              glowColor: 'rgba(6, 182, 212, 0.55)', // Cyan glow
              coreColor: '#0369a1', // High contrast Sky Blue core
              lineWidth: 1.8,
              freq: 0.012,
              speed: -0.03,
              amp: height * 0.22,
              noiseAmp: 25,
            },
            {
              glowColor: 'rgba(217, 70, 239, 0.45)', // Fuchsia glow
              coreColor: '#a21caf', // High contrast Fuchsia core
              lineWidth: 1.5,
              freq: 0.02,
              speed: 0.02,
              amp: height * 0.28,
              noiseAmp: 45,
            },
          ];

      waveConfigs.forEach((cfg) => {
        const centerY = height * 0.58;
        const points: { x: number; y: number }[] = [];

        for (let x = 0; x < width; x++) {
          const ratio = x / width; // 0 to 1

          // The signal component (clean sine wave) grows from left to right
          const signalWeight = Math.pow(ratio, 1.2);
          const signal = Math.sin(x * cfg.freq + phase * (cfg.speed > 0 ? 1 : -1) * Math.abs(cfg.speed)) * cfg.amp * signalWeight;

          // The noise component (random jitter) decays from left to right
          const noiseWeight = Math.pow(1 - ratio, 2.5);
          
          // Seeded-like noise using multiple high frequency sine waves
          const jitter = (
            Math.sin(x * 0.2 + phase * 4) * 0.4 +
            Math.cos(x * 0.4 - phase * 7) * 0.35 +
            Math.sin(x * 0.95 + phase * 11) * 0.25
          ) * cfg.noiseAmp * noiseWeight;

          const y = centerY + signal + jitter;
          points.push({ x, y });
        }

        // --- DRAW GLOW PASS ---
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = cfg.glowColor;
        ctx.lineWidth = cfg.lineWidth * (isDarkMode ? 4.5 : 3.5);
        ctx.shadowBlur = isDarkMode ? 24 : 12;
        ctx.shadowColor = cfg.glowColor;
        ctx.lineJoin = 'round';
        
        points.forEach((p, idx) => {
          if (idx === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        });
        ctx.stroke();
        ctx.restore();

        // --- DRAW CORE PASS ---
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = cfg.coreColor;
        ctx.lineWidth = cfg.lineWidth;
        ctx.lineJoin = 'round';
        
        points.forEach((p, idx) => {
          if (idx === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        });
        ctx.stroke();
        ctx.restore();
      });

      phase += 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
    />
  );
}
