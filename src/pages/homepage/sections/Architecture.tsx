export function Architecture() {
  return (
    <section id="architecture" className="py-24 border-t border-border/30 bg-muted/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight mb-4">
            The i5 Architecture Flow
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A zero-copy data conduit designed to bypass kernel and OS scheduling overhead.
          </p>
        </div>

        {/* Interactive node visual grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {/* Connection line overlay for medium viewports */}
          <div className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary/10 via-primary to-primary/10 z-0" />

          <div className="p-6 rounded-2xl border border-border/50 bg-card/65 backdrop-blur-sm z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-heading font-bold mb-4 z-20">
              1
            </div>
            <h3 className="font-heading font-bold mb-2">Market Feeds</h3>
            <p className="text-xs text-muted-foreground">Direct feed connection from exchanges (Nasdaq, NYSE, CME).</p>
          </div>

          <div className="p-6 rounded-2xl border border-border/50 bg-card/65 backdrop-blur-sm z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-heading font-bold mb-4 z-20">
              2
            </div>
            <h3 className="font-heading font-bold mb-2">Normalizer</h3>
            <p className="text-xs text-muted-foreground">Transforms raw multicast packets into aligned structures.</p>
          </div>

          <div className="p-6 rounded-2xl border border-border/50 bg-card/65 backdrop-blur-sm z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-heading font-bold mb-4 z-20">
              3
            </div>
            <h3 className="font-heading font-bold mb-2">Lock-Free Ledger</h3>
            <p className="text-xs text-muted-foreground">Core-pinned ring buffer indexing global trading state.</p>
          </div>

          <div className="p-6 rounded-2xl border border-border/50 bg-card/65 backdrop-blur-sm z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-heading font-bold mb-4 z-20">
              4
            </div>
            <h3 className="font-heading font-bold mb-2">Strategy Sandbox</h3>
            <p className="text-xs text-muted-foreground">Isolated container executing logic under absolute bounds.</p>
          </div>

          <div className="p-6 rounded-2xl border border-border/50 bg-card/65 backdrop-blur-sm z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-heading font-bold mb-4 z-20">
              5
            </div>
            <h3 className="font-heading font-bold mb-2">Venue Gateway</h3>
            <p className="text-xs text-muted-foreground">Bypasses stacks to execute direct matching engine DMA.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
