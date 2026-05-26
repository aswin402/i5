import { Check, X } from 'lucide-react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';

export function Comparison() {
  const comparisonRows = [
    {
      feature: 'Core Infrastructure',
      traditional: 'VM Virtualization Overhead',
      i5: 'Bare-Metal Native Execution',
      i5Advantage: true,
    },
    {
      feature: 'Memory Management',
      traditional: 'GC Pauses & Jitter Outliers',
      i5: 'Zero GC, Lock-Free Ring Buffer',
      i5Advantage: true,
    },
    {
      feature: 'Network Stack',
      traditional: 'Standard OS TCP/IP Kernel Stack',
      i5: 'Kernel Bypass & custom UDP multicast',
      i5Advantage: true,
    },
    {
      feature: 'Execution Jitter',
      traditional: 'Microsecond-scale variance (10μs+)',
      i5: 'Sub-microsecond (nanosecond) boundary',
      i5Advantage: true,
    },
    {
      feature: 'Architecture Layers',
      traditional: 'Decoupled monolithic application layers',
      i5: 'Coordinated single-process engine',
      i5Advantage: true,
    },
    {
      feature: 'Core Allocation',
      traditional: 'High CPU context switching & thrashing',
      i5: 'Dedicated Core-Pinning & Isolation',
      i5Advantage: true,
    },
  ];

  return (
    <section id="comparison" className="py-24 border-t border-border/30 bg-muted/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight mb-4">
            Traditional trading vs. <span className="text-primary font-black">i5</span>.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Why leading quant funds are migrating their core infrastructure to our runtime.
          </p>
        </div>

        {/* Shadcn Table component integration */}
        <div className="w-full rounded-3xl border border-border/50 bg-card/60 backdrop-blur-md shadow-sm overflow-hidden">
          <Table className="min-w-[700px]">
            <TableHeader className="bg-muted/20 font-mono text-xs uppercase tracking-wider text-muted-foreground border-b border-border/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="py-5 px-6 font-bold">Infrastructure Metric</TableHead>
                <TableHead className="py-5 px-6 font-bold">Traditional Pipeline</TableHead>
                <TableHead className="py-5 px-6 font-bold text-primary">i5 Runtime</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border/40">
              {comparisonRows.map((row, idx) => (
                <TableRow key={idx} className="hover:bg-muted/15 transition-colors group">
                  <TableCell className="py-5 px-6 font-heading font-bold text-sm text-foreground">
                    {row.feature}
                  </TableCell>
                  <TableCell className="py-5 px-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <X className="w-4 h-4 text-destructive shrink-0" />
                      {row.traditional}
                    </div>
                  </TableCell>
                  <TableCell className="py-5 px-6 text-sm text-foreground font-semibold">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="text-primary font-bold">{row.i5}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
