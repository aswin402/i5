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

      // Draw background grid lines (sleek technology mesh grid)
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.05)';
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

      // Draw 3 overlapping waves with slight offsets for a premium glassmorphic depth
      const waveConfigs = [
        {
          color: 'rgba(16, 185, 129, 0.65)', // Primary Green
          lineWidth: 2,
          freq: 0.015,
          speed: 0.04,
          amp: height * 0.25,
          noiseAmp: 35,
        },
        {
          color: 'rgba(6, 182, 212, 0.45)', // Cyan
          lineWidth: 1.5,
          freq: 0.012,
          speed: -0.03,
          amp: height * 0.22,
          noiseAmp: 25,
        },
        {
          color: 'rgba(99, 102, 241, 0.3)', // Indigo
          lineWidth: 1.2,
          freq: 0.02,
          speed: 0.02,
          amp: height * 0.28,
          noiseAmp: 45,
        },
      ];

      waveConfigs.forEach((cfg) => {
        ctx.beginPath();
        ctx.strokeStyle = cfg.color;
        ctx.lineWidth = cfg.lineWidth;
        ctx.lineJoin = 'round';

        const centerY = height / 2;

        for (let x = 0; x < width; x++) {
          const ratio = x / width; // 0 to 1

          // The signal component (clean sine wave) grows from left to right
          const signalWeight = Math.pow(ratio, 1.2);
          const signal = Math.sin(x * cfg.freq + phase * (cfg.speed > 0 ? 1 : -1) * Math.abs(cfg.speed)) * cfg.amp * signalWeight;

          // The noise component (random jitter) decays from left to right
          const noiseWeight = Math.pow(1 - ratio, 2.5);
          
          // Seeded-like noise using multiple high frequency sine waves for smoother, organic jitter
          const jitter = (
            Math.sin(x * 0.2 + phase * 4) * 0.4 +
            Math.cos(x * 0.4 - phase * 7) * 0.35 +
            Math.sin(x * 0.95 + phase * 11) * 0.25
          ) * cfg.noiseAmp * noiseWeight;

          const y = centerY + signal + jitter;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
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
