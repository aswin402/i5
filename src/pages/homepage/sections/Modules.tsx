import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LordIcon } from '@/components/LordIcon';
import { Card, CardContent } from '@/components/ui/card';
import { useThemeStore } from '@/store/useThemeStore';

export function Modules() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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

  const modules = [
    {
      title: 'Raw Feeds Ingestion',
      desc: 'Read market data directly from fiber or microwave links with line-rate packet capture.',
      icon: 'xhebrhsj', // Category grid icon
    },
    {
      title: 'Custom Normalization',
      desc: 'Standardize diverse exchange protocols into your custom, high-speed binary format.',
      icon: 'oclwxpmm', // Build/Tools icon
    },
    {
      title: 'Historical Replay',
      desc: 'Replay historical market books Tick-by-Tick to backtest and analyze strategies.',
      icon: 'kbtmbyzy', // Clock/Time icon
    },
    {
      title: 'Risk Control Gate',
      desc: 'Pre-trade risk evaluations in nanoseconds to prevent catastrophic flash crashes.',
      icon: 'gsqxdxog', // Warning / Risk icon
    },
    {
      title: 'Smart Routing',
      desc: 'Optimize execution paths dynamically across multiple lit and dark liquidity pools.',
      icon: 'whtfgdfm', // Arrow right/routing icon
    },
    {
      title: 'Direct Venue Access',
      desc: 'Execute orders directly onto global exchange matching engines with sub-microsecond latency.',
      icon: 'pvbjsfif', // Work/Briefcase/DMA icon
    },
  ];

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.08 } },
    viewport: { once: true, margin: '-60px' },
  };

  return (
    <section id="features" className="py-24 border-t border-border/30 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight mb-4 text-balance">
            Everything you need to read the market — and act on it.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            High-performance modules designed for sophisticated quants.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {modules.map((mod, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
            >
              <Card 
                className="group p-8 rounded-3xl border border-border/60 bg-card/45 backdrop-blur-[2px] hover:border-primary/50 hover:bg-card hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <CardContent className="p-0">
                  <div className="w-14 h-14 rounded-2xl border border-primary/20 bg-primary/[0.04] text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <LordIcon 
                      id={mod.icon} 
                      size={32}
                      trigger="hover"
                      colors={{
                        primary: hoveredIndex === index 
                          ? '#ffffff' 
                          : (isDark ? '#ffffff' : '#10b981'),
                        secondary: hoveredIndex === index 
                          ? '#ffffff' 
                          : (isDark ? '#64748b' : '#94a3b8')
                      }}
                    />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {mod.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
