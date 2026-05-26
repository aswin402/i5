import { motion } from 'framer-motion';
import { Cpu, Layers } from 'lucide-react';
import { NoiseSignalCanvas } from '@/components/NoiseSignalCanvas';

export function Teaser() {
  // Fade-in animation configs for scroll reveals
  const scrollReveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, ease: 'easeOut' },
  } as const;

  return (
    <section className="py-24 border-t border-border/30 bg-background relative overflow-hidden">
      {/* Noise signal background canvas representation of signal-to-noise transition */}
      <div className="absolute inset-0 z-0 opacity-90 select-none pointer-events-none">
        {/* Direct blur filter on the canvas to diffuse lines into gorgeous glowing trails */}
        <div className="absolute inset-0 blur-[2px]">
          <NoiseSignalCanvas />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, transparent 10%, var(--background) 80%)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        {/* Left Text */}
        <motion.div {...scrollReveal} className="space-y-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-black">
            The next generation of latency.
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Seven years in research, built completely from scratch to redefine the speed limits of high-frequency pipelines.
          </p>
        </motion.div>

        {/* Center Emblem Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex justify-center relative py-12"
        >
          {/* Glowing backgrounds */}
          <div className="absolute w-48 h-48 bg-primary/20 blur-[60px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          
          {/* Visual i5 branding card */}
          <div className="relative w-64 h-64 rounded-3xl border border-primary/30 bg-card/60 backdrop-blur-md flex flex-col items-center justify-center p-8 shadow-2xl">
            <div className="absolute inset-4 rounded-2xl border border-dashed border-primary/25 animate-spin-slow pointer-events-none" />
            {/* Central text representation of i5 */}
            <div className="text-7xl font-heading font-black tracking-tighter bg-gradient-to-br from-foreground via-primary to-emerald-400 bg-clip-text text-transparent">
              i5
            </div>
            <div className="mt-4 px-3 py-1 bg-primary/10 border border-primary/25 rounded-full text-[10px] font-mono text-primary font-bold uppercase tracking-widest">
              Operating Engine
            </div>
          </div>
        </motion.div>

        {/* Right Text */}
        <motion.div {...scrollReveal} className="space-y-4 lg:text-right">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center lg:ml-auto">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-black">
            Running native on bare metal.
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Bypasses standard operating system scheduling, virtualization layers, and context switching bottlenecks for true zero-jitter performance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
