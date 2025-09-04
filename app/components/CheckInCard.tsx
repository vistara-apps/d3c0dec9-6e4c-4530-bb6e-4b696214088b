'use client';

import { CheckCircle, Circle, Calendar, Sparkles } from 'lucide-react';
import { CTAButton } from './CTAButton';

interface CheckInCardProps {
  completedToday: boolean;
  onCheckIn: () => void;
  streakCount: number;
}

export function CheckInCard({ completedToday, onCheckIn, streakCount }: CheckInCardProps) {
  return (
    <div className="glass-card rounded-lg p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          completedToday 
            ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
            : 'bg-gradient-to-br from-gray-600 to-gray-700'
        }`}>
          {completedToday ? (
            <CheckCircle className="w-6 h-6 text-white" />
          ) : (
            <Circle className="w-6 h-6 text-white" />
          )}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-textPrimary">Daily Check-in</h3>
          <p className="text-sm text-textSecondary">
            {completedToday ? 'Great job today! 🎉' : 'Ready for today\'s practice?'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between bg-surface/50 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-accent" />
          <div>
            <div className="text-sm text-textSecondary">Current Streak</div>
            <div className="text-xl font-bold text-textPrimary">{streakCount} days</div>
          </div>
        </div>
        {streakCount > 0 && (
          <div className="flex items-center gap-1 text-accent animate-pulse-glow">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Keep it up!</span>
          </div>
        )}
      </div>

      {!completedToday && (
        <CTAButton onClick={onCheckIn} className="w-full">
          Complete Today's Practice
        </CTAButton>
      )}
      
      {completedToday && (
        <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/20">
          <p className="text-green-400 font-medium">All done for today! ✨</p>
          <p className="text-green-300/70 text-sm mt-1">Come back tomorrow to continue your streak</p>
        </div>
      )}
    </div>
  );
}
