export function Footer() {
  return (
    <footer className="py-16 border-t border-border/30 bg-card/25 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-heading font-black text-lg">
              i5
            </div>
            <span className="text-lg font-heading font-extrabold tracking-tight">
              celestialabs
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Pioneering sub-microsecond low-latency quantitative runtime infrastructures.
          </p>
        </div>

        {/* Links col 1 */}
        <div>
          <h4 className="font-heading font-bold text-sm mb-4 tracking-wide uppercase text-primary">Runtime Modules</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><a href="#features" className="hover:text-foreground transition-colors">Market Feeds Ingestion</a></li>
            <li><a href="#layers" className="hover:text-foreground transition-colors">Zero-Copy Normalizer</a></li>
            <li><a href="#features" className="hover:text-foreground transition-colors">Lock-free Ring Buffer</a></li>
            <li><a href="#features" className="hover:text-foreground transition-colors">Pre-Trade Risk Control</a></li>
          </ul>
        </div>

        {/* Links col 2 */}
        <div>
          <h4 className="font-heading font-bold text-sm mb-4 tracking-wide uppercase text-primary">Resources</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><a href="#cta" className="hover:text-foreground transition-colors">Developer Documentation</a></li>
            <li><a href="#cta" className="hover:text-foreground transition-colors">Latency Performance Benchmarks</a></li>
            <li><a href="#cta" className="hover:text-foreground transition-colors">Co-located Site Specs</a></li>
            <li><a href="#cta" className="hover:text-foreground transition-colors">Quant Research Blog</a></li>
          </ul>
        </div>

        {/* Links col 3 */}
        <div>
          <h4 className="font-heading font-bold text-sm mb-4 tracking-wide uppercase text-primary">Company</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><a href="#cta" className="hover:text-foreground transition-colors">About Us</a></li>
            <li><a href="#cta" className="hover:text-foreground transition-colors">Security Audit Report</a></li>
            <li><a href="#cta" className="hover:text-foreground transition-colors">Quant/Systems Careers</a></li>
            <li><a href="#cta" className="hover:text-foreground transition-colors">Contact Sales</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright strip */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
        <p>© {new Date().getFullYear()} Celestialabs. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#cta" className="hover:text-foreground transition-colors">Terms of Service</a>
          <a href="#cta" className="hover:text-foreground transition-colors">Privacy Policy</a>
          <a href="#cta" className="hover:text-foreground transition-colors">Security SLA</a>
        </div>
      </div>
    </footer>
  );
}
