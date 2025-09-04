'use client';

import { ReactNode } from 'react';

interface FrameContainerProps {
  children: ReactNode;
  className?: string;
}

export function FrameContainer({ children, className = '' }: FrameContainerProps) {
  return (
    <div className={`min-h-screen p-4 ${className}`}>
      <div className="max-w-md mx-auto space-y-6 animate-fade-in">
        {children}
      </div>
    </div>
  );
}
