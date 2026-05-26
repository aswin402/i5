import { ShinyText } from '@/components/ShinyText';

interface CTAProps {
  onBookDemo: () => void;
}

export function CTA({ onBookDemo }: CTAProps) {
  return (
    <section id="cta" className="py-24 border-t border-border/30 bg-muted/10">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="p-12 md:p-16 rounded-[40px] border border-primary/25 bg-card/65 backdrop-blur-sm relative overflow-hidden shadow-xl">
          {/* Background elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
          
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight leading-tight mb-4">
            <ShinyText text="Detect earlier. Analyze faster." speed={3} /> <br />
            <span className="text-primary">Execute smarter.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed text-balance">
            Experience the next level of quantitative trading infrastructure with Celestialabs i5.
          </p>

          <button 
            onClick={onBookDemo}
            className="bg-primary text-primary-foreground hover:bg-primary/95 font-semibold px-10 py-4 rounded-2xl transition-all shadow-md shadow-primary/10 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            Book a Demo
          </button>

          <p className="text-xs text-muted-foreground mt-6 font-mono tracking-wider uppercase">
            Available for on-premise or co-located deployments.
          </p>
        </div>
      </div>
    </section>
  );
}
