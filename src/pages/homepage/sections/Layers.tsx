import { cn } from '@/lib/utils';
import { IsometricTower } from '@/components/IsometricTower';

interface LayersProps {
  hoveredLayer: number | null;
  onHoverLayer: (index: number | null) => void;
}

export function Layers({ hoveredLayer, onHoverLayer }: LayersProps) {
  const layersInfo = [
    {
      index: 5,
      name: 'Layer 5: Venue Gateway',
      desc: 'Direct DMA access to execution endpoints with hardware risk pre-checks.',
      meta: ['Direct DMA', 'Risk Checks', 'Low Jitter'],
    },
    {
      index: 4,
      name: 'Layer 4: Strategy Engine',
      desc: 'Isolated sandbox running compiled strategy pipelines with deterministic latency.',
      meta: ['Deterministic', 'Sandboxed', 'Compiled'],
    },
    {
      index: 3,
      name: 'Layer 3: In-Memory Ledger',
      desc: 'Lock-free ring buffer holding the global state with sub-nanosecond lookup.',
      meta: ['Lock Free', 'Ring Buffer', 'nanosecond lookup'],
    },
    {
      index: 2,
      name: 'Layer 2: Normalizer',
      desc: 'Zero-copy normalization into a unified, high-performance structured binary stream.',
      meta: ['Zero Copy', 'Binary Schema', 'Cache Aligned'],
    },
    {
      index: 1,
      name: 'Layer 1: Market Feed Handler',
      desc: 'Subsecond ingestion of raw exchange protocols with hardware-level timestamps.',
      meta: ['Under 100ns', '10GbE / 100GbE', 'Line Rate'],
    },
  ];

  return (
    <section id="layers" className="py-24 border-t border-border/30 bg-muted/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight mb-4">
            Five layers. One coordinated runtime.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            The i5 runtime coordinates five specialized layers to manage everything from market data capture to execution feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Interactive Stack Visualizer */}
          <div className="order-2 lg:order-1 flex justify-center">
            <IsometricTower hoveredIndex={hoveredLayer} onHoverIndex={onHoverLayer} />
          </div>

          {/* List side */}
          <div className="order-1 lg:order-2 space-y-6">
            {layersInfo.map((layer) => {
              const isHovered = hoveredLayer === layer.index;
              return (
                <div
                  key={layer.index}
                  className={cn(
                    "p-6 rounded-2xl border transition-all duration-300 cursor-pointer bg-card/45 backdrop-blur-[2px]",
                    isHovered 
                      ? "border-primary/80 bg-primary/[0.04] translate-x-2 shadow-sm" 
                      : "border-border/60 hover:border-primary/50 hover:bg-card/75"
                  )}
                  onMouseEnter={() => onHoverLayer(layer.index)}
                  onMouseLeave={() => onHoverLayer(null)}
                >
                  <div className="flex items-start gap-4">
                    {/* Interactive indicator badge */}
                    <span className={cn(
                      "font-mono font-black text-sm px-2.5 py-1 rounded-lg transition-colors duration-300",
                      isHovered ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      L{layer.index}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className={cn(
                        "font-heading font-bold text-lg mb-1 transition-colors duration-300",
                        isHovered ? "text-primary" : "text-foreground"
                      )}>
                        {layer.name.replace(/Layer \d: /, '')}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                        {layer.desc}
                      </p>
                      
                      {/* Micro badges tags */}
                      <div className="flex flex-wrap gap-2">
                        {layer.meta.map((tag, idx) => (
                          <span 
                            key={idx} 
                            className={cn(
                              "text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border transition-all duration-300",
                              isHovered 
                                ? "border-primary/20 bg-primary/5 text-primary" 
                                : "border-border bg-muted/40 text-muted-foreground"
                            )}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
