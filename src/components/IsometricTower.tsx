import { cn } from '@/lib/utils';

interface IsometricTowerProps {
  hoveredIndex: number | null;
  onHoverIndex: (index: number | null) => void;
}

export function IsometricTower({ hoveredIndex, onHoverIndex }: IsometricTowerProps) {
  const layers = [
    { index: 5, name: 'Venue Gateway', color: 'from-cyan-500 to-teal-500', label: 'L5' },
    { index: 4, name: 'Strategy Engine', color: 'from-emerald-500 to-teal-500', label: 'L4' },
    { index: 3, name: 'In-Memory Ledger', color: 'from-emerald-500 to-green-500', label: 'L3' },
    { index: 2, name: 'Normalizer', color: 'from-green-500 to-teal-500', label: 'L2' },
    { index: 1, name: 'Market Feed Handler', color: 'from-teal-500 to-cyan-500', label: 'L1' },
  ];

  return (
    <div className="relative w-full h-[360px] flex items-center justify-center select-none" style={{ perspective: '1000px' }}>
      {/* 3D Stack container */}
      <div 
        className="relative w-64 h-64 transition-transform duration-700 ease-out"
        style={{ transform: 'rotateX(55deg) rotateZ(-45deg)', transformStyle: 'preserve-3d' }}
      >
        {/* Connection lines running down the center representing low-latency fiber data conduit */}
        <div 
          className="absolute left-1/2 top-1/2 w-1.5 bg-gradient-to-t from-primary/10 via-primary/60 to-primary/10 -translate-x-1/2 -translate-y-1/2"
          style={{ 
            height: '240px', 
            transform: 'translateZ(-20px) rotateY(90deg)',
            transformOrigin: 'center'
          }} 
        />

        {layers.map((layer) => {
          const isHovered = hoveredIndex === layer.index;
          // Calculate Z translation for stacking layers vertically
          const baseZ = (layer.index - 1) * 44;
          // Extra height offset on hover for translation effect
          const zTranslate = isHovered ? baseZ + 15 : baseZ;

          return (
            <div
              key={layer.index}
              className={cn(
                "absolute inset-0 m-auto w-40 h-40 cursor-pointer rounded-2xl transition-all duration-300",
                isHovered ? "z-30" : "z-10"
              )}
              style={{
                transform: `translateZ(${zTranslate}px)`,
                transformStyle: 'preserve-3d'
              }}
              onMouseEnter={() => onHoverIndex(layer.index)}
              onMouseLeave={() => onHoverIndex(null)}
            >
              {/* Outer boundary glow */}
              <div 
                className={cn(
                  "absolute inset-0 rounded-2xl border transition-all duration-300",
                  isHovered 
                    ? "border-primary bg-primary/20 shadow-[0_0_30px_rgba(16,185,129,0.4)] scale-105" 
                    : "border-primary/20 bg-background/40 backdrop-blur-[2px] hover:border-primary/50"
                )}
              >
                {/* Plate inner details */}
                <div className="absolute inset-2 rounded-xl border border-dashed border-primary/20 flex flex-col items-center justify-center">
                  <span className={cn(
                    "text-xs font-mono font-bold tracking-widest transition-colors duration-300",
                    isHovered ? "text-primary-foreground" : "text-primary/70"
                  )}>
                    {layer.label}
                  </span>
                  <span className={cn(
                    "text-[10px] font-sans text-center mt-1 max-w-[80px] truncate transition-colors duration-300",
                    isHovered ? "text-primary-foreground/80 font-medium" : "text-muted-foreground"
                  )}>
                    {layer.name}
                  </span>
                </div>

                {/* Glass reflections */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/5 to-white/0 pointer-events-none" />
              </div>

              {/* Plate thickness 3D edges (left/bottom sides of the layer slab) */}
              <div 
                className={cn(
                  "absolute left-0 bottom-0 w-full h-2 origin-bottom bg-gradient-to-r transition-all duration-300",
                  layer.color,
                  isHovered ? "opacity-100 h-3" : "opacity-40"
                )}
                style={{
                  transform: 'rotateX(-90deg) translateZ(0px)',
                }}
              />
              <div 
                className={cn(
                  "absolute left-0 top-0 w-2 h-full origin-left bg-gradient-to-b transition-all duration-300",
                  layer.color,
                  isHovered ? "opacity-100 w-3" : "opacity-40"
                )}
                style={{
                  transform: 'rotateY(90deg) translateZ(0px)',
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
