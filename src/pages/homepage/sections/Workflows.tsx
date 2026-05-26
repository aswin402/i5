import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LordIcon } from '@/components/LordIcon';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useThemeStore } from '@/store/useThemeStore';

export type WorkflowKey = 'research' | 'simulation' | 'backtesting' | 'staging' | 'production';

interface WorkflowsProps {
  activeWorkflow: WorkflowKey;
  onWorkflowChange: (workflow: WorkflowKey) => void;
}

export function Workflows({ activeWorkflow, onWorkflowChange }: WorkflowsProps) {
  const { theme } = useThemeStore();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      if (theme === 'system') {
        setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
      } else {
        setIsDark(theme === 'dark');
      }
    };
    checkTheme();

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => setIsDark(mediaQuery.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [theme]);
  const workflows = {
    research: {
      title: 'Jupyter integrations, historical data API, vector-optimized backtester.',
      desc: 'Build features, optimize algorithms, and run backtests directly within a unified Python container linked to our high-performance query engine.',
      metrics: ['C++ Vector Math', 'Pandas Native Integration', 'Tick-Level Resolution'],
    },
    simulation: {
      title: 'High-fidelity exchange simulators reproducing market queue dynamics.',
      desc: 'Test queue placement and execution strategies against a replica matching engine that mirrors order book depth and queue priority.',
      metrics: ['FIFO Matching Simulation', 'L3 Order Tracking', 'Replay Simulation'],
    },
    backtesting: {
      title: 'Core-pinned backtester that processes billions of events per second.',
      desc: 'Verify strategies across petabytes of historical tick data using dedicated, isolated cores running zero-copy event loop handlers.',
      metrics: ['1.2 Billion events/sec', 'Zero-Allocation Pipeline', 'Deterministic Execution'],
    },
    staging: {
      title: 'Realistic dry-run environment using live production feeds.',
      desc: 'Test production strategy binaries on real-time market feeds without execution risk, routing orders into local matching loopbacks.',
      metrics: ['Live Multicast Feeds', 'Virtual DMA Loopback', 'Real-time Risk Checks'],
    },
    production: {
      title: 'Full DMA access with active risk gate and redundant paths.',
      desc: 'Go live on bare-metal hardware. Fully pin process threads, arm risk gateways, and trigger microwave routing endpoints.',
      metrics: ['Co-located Deployments', 'Dual-redundant Feeds', 'Hardwired Risk Interlocks'],
    },
  };

  return (
    <section id="workflows" className="py-24 border-t border-border/30 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight mb-4">
            One platform. Every workflow.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Whether you're backtesting a new alpha model or executing large blocks, i5 has you covered.
          </p>
        </div>

        {/* Shadcn Tabs integration */}
        <Tabs 
          value={activeWorkflow} 
          onValueChange={(val) => onWorkflowChange(val as WorkflowKey)}
          className="w-full flex flex-col items-center"
        >
          <TabsList className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-2xl bg-muted/60 max-w-2xl mx-auto border border-border/40 mb-12 h-auto">
            <TabsTrigger value="research" className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer">
              Research
            </TabsTrigger>
            <TabsTrigger value="simulation" className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer">
              Simulation
            </TabsTrigger>
            <TabsTrigger value="backtesting" className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer">
              Backtesting
            </TabsTrigger>
            <TabsTrigger value="staging" className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer">
              Staging
            </TabsTrigger>
            <TabsTrigger value="production" className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer">
              Production
            </TabsTrigger>
          </TabsList>

          {/* Controlled dynamic panel with framer-motion container */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorkflow}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-8 md:p-12 rounded-3xl border border-border/50 bg-card/35 backdrop-blur-[2px] w-full text-left"
            >
              <div>
                <div className="flex items-center gap-2 mb-6">
                  {/* Tab dynamic icon mapping using Lordicon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                    <LordIcon
                      id={
                        activeWorkflow === 'research' ? 'nocovwne' : // Document
                        activeWorkflow === 'simulation' ? 'sygggnra' : // Article/Sim
                        activeWorkflow === 'backtesting' ? 'xulniijg' : // Analytics
                        activeWorkflow === 'staging' ? 'kbtmbyzy' : // Clock
                        'pvbjsfif' // Briefcase
                      }
                      size={28}
                      trigger="loop-on-hover"
                      colors={{
                        primary: isDark ? '#ffffff' : '#10b981',
                        secondary: isDark ? '#64748b' : '#94a3b8'
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest font-black text-primary">
                    Workflow: {activeWorkflow}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-heading font-black mb-4 leading-snug">
                  {workflows[activeWorkflow].title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {workflows[activeWorkflow].desc}
                </p>

                {/* Bullet tags details */}
                <div className="flex flex-col gap-3">
                  {workflows[activeWorkflow].metrics.map((metric, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="text-sm font-semibold font-mono text-foreground/80">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Graphic container simulating the environment */}
              <div className="aspect-[4/3] rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between p-6 relative overflow-hidden shadow-2xl">
                {/* Visual interface simulation styling */}
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">i5://terminal/{activeWorkflow}_process</span>
                </div>

                <div className="flex-1 flex flex-col justify-center gap-3 font-mono text-xs text-zinc-400 mt-4">
                  <p className="text-emerald-400 font-bold">$ i5 run --env={activeWorkflow}</p>
                  <p className="text-zinc-500">[SYS] Initializing core pinning on CPUs 4-8...</p>
                  <p className="text-zinc-500">[MEM] Allocating 16GB ring buffer aligned page cache...</p>
                  <p className="text-zinc-500">[NET] Bypassing kernel stacks. Binding socket DMA...</p>
                  <p className="text-zinc-100">[OK] Operating system in low latency execution boundary.</p>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-800/80 pt-4 mt-4">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">STATUS: COMPILING_OK</span>
                  <span className="text-[10px] font-mono text-primary font-bold">LATENCY: 420ns</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </div>
    </section>
  );
}
