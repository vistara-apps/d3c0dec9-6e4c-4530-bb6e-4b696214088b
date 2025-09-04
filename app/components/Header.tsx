'use client';

import { Heart, Sparkles } from 'lucide-react';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function Header({ 
  title = "Resilience Rituals", 
  subtitle = "Daily habits for a stronger mind, onchain" 
}: HeaderProps) {
  return (
    <div className="text-center space-y-4 mb-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="relative">
          <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center shadow-lg neon-glow">
            <Heart className="w-6 h-6 text-white" fill="currentColor" />
          </div>
          <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-accent animate-pulse-glow" />
        </div>
        <div className="text-sm font-medium text-textSecondary uppercase tracking-wider">
          Resilience
        </div>
      </div>
      
      <div>
        <h1 className="text-display text-textPrimary mb-2 font-bold text-3xl">
          {title}
        </h1>
        <p className="text-body text-textSecondary">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
