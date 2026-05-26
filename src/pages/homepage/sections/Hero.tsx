import { motion } from 'framer-motion';
import { NoiseSignalCanvas } from '@/components/NoiseSignalCanvas';
import { ArrowRight, Zap } from 'lucide-react';

interface HeroProps {
  onBookDemo: () => void;
}

export function Hero({ onBookDemo }: HeroProps) {
  return (
    <section className="relative pt-24 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono font-bold tracking-widest uppercase mb-8"
      >
        <Zap className="w-3.5 h-3.5 text-primary animate-pulse" />
        A New Paradigm For Trading
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-5xl md:text-7xl font-heading font-black tracking-tight leading-[1.08] mb-6 max-w-4xl text-balance"
      >
        From noise to{' '}
        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">
          signals
          <span className="absolute bottom-1 left-0 w-full h-[6px] bg-primary/20 rounded-full" />
        </span>
        .
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10 text-balance"
      >
        The first ultra-low-latency operating environment built for quantitative trading. Designed by quant traders, for quant traders.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center gap-4 mb-16"
      >
        <button 
          onClick={onBookDemo}
          className="group relative bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-2xl hover:bg-primary/95 transition-all shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
        >
          Get Started
        </button>
        <a 
          href="#architecture" 
          className="flex items-center gap-2 px-6 py-4 rounded-2xl border border-border/60 hover:bg-muted/50 font-semibold transition-all hover:scale-[1.02]"
        >
          Explore Architecture <ArrowRight className="w-4 h-4 text-muted-foreground" />
        </a>
      </motion.div>

      {/* Stats strip */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="w-full max-w-3xl grid grid-cols-2 gap-8 border-y border-border/40 py-6 mb-16"
      >
        <div>
          <p className="text-4xl font-heading font-black text-primary">Under 1μs</p>
          <p className="text-sm font-mono text-muted-foreground mt-1 uppercase tracking-wider">Execution Latency</p>
        </div>
        <div>
          <p className="text-4xl font-heading font-black text-primary">99.999%</p>
          <p className="text-sm font-mono text-muted-foreground mt-1 uppercase tracking-wider">Uptime SLA</p>
        </div>
      </motion.div>

      {/* Fluid wave simulation container */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="w-full h-48 md:h-64 rounded-3xl border border-border/40 bg-card/25 backdrop-blur-[2px] overflow-hidden p-1 shadow-inner shadow-black/5"
      >
        <NoiseSignalCanvas />
      </motion.div>
    </section>
  );
}
