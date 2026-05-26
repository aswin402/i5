import { useState } from 'react';
import { Hero } from './homepage/sections/Hero';
import { Architecture } from './homepage/sections/Architecture';
import { Teaser } from './homepage/sections/Teaser';
import { Layers } from './homepage/sections/Layers';
import { Modules } from './homepage/sections/Modules';
import { Comparison } from './homepage/sections/Comparison';
import { Workflows, type WorkflowKey } from './homepage/sections/Workflows';
import { CTA } from './homepage/sections/CTA';
import { Footer } from './homepage/sections/Footer';

export function HomePage() {
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);
  const [activeWorkflow, setActiveWorkflow] = useState<WorkflowKey>('research');

  const handleBookDemo = () => {
    alert('Thank you for your interest! A sales engineer will contact you shortly to coordinate an on-premise demonstration.');
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      {/* Hero section */}
      <Hero onBookDemo={handleBookDemo} />

      {/* Low-latency zero-copy architecture flow */}
      <Architecture />

      {/* Branding Teaser & bare metal Native runtime */}
      <Teaser />

      {/* Five Layers stacked 3D Interactive section */}
      <Layers hoveredLayer={hoveredLayer} onHoverLayer={setHoveredLayer} />

      {/* Modular grid of everything quants need */}
      <Modules />

      {/* Metric comparison traditional vs. i5 */}
      <Comparison />

      {/* Workflow Tabs and simulated live environment */}
      <Workflows activeWorkflow={activeWorkflow} onWorkflowChange={setActiveWorkflow} />

      {/* Final Call to Action scheduling demo */}
      <CTA onBookDemo={handleBookDemo} />

      {/* Standard multi-column link Footer */}
      <Footer />
    </div>
  );
}
