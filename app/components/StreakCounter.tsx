'use client';

import { Flame, Trophy, Target } from 'lucide-react';
import { UserStats } from '../types';

interface StreakCounterProps {
  stats: UserStats;
}

export function StreakCounter({ stats }: StreakCounterProps) {
  return (
    <div className="glass-card rounded-lg p-6 space-y-4 card-hover">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-textPrimary">Your Progress</h3>
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Current Streak */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mx-auto">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-2xl font-bold text-textPrimary">{stats.currentStreak}</div>
            <div className="text-xs text-textSecondary">Day Streak</div>
          </div>
        </div>

        {/* Total Points */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center mx-auto">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-2xl font-bold text-textPrimary">{stats.totalPoints}</div>
            <div className="text-xs text-textSecondary">Total Points</div>
          </div>
        </div>

        {/* Completion Status */}
        <div className="text-center space-y-2">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto ${
            stats.completedToday 
              ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
              : 'bg-gradient-to-br from-gray-500 to-gray-600'
          }`}>
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-textPrimary">
              {stats.completedToday ? 'Done!' : 'Pending'}
            </div>
            <div className="text-xs text-textSecondary">Today</div>
          </div>
        </div>
      </div>

      {/* Weekly Progress Bar */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-textSecondary">This Week</span>
          <span className="text-sm font-medium text-accent">
            {stats.weeklyProgress.filter(day => day > 0).length}/7 days
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {stats.weeklyProgress.map((points, index) => (
            <div
              key={index}
              className={`h-8 rounded flex items-end justify-center ${
                points > 0 
                  ? 'bg-gradient-to-t from-accent to-primary' 
                  : 'bg-gray-700'
              }`}
            >
              <div 
                className={`w-full rounded transition-all duration-300 ${
                  points > 0 ? 'bg-white/20' : 'bg-transparent'
                }`}
                style={{ 
                  height: points > 0 ? `${Math.min((points / 50) * 100, 100)}%` : '4px' 
                }}
              />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-xs text-textSecondary text-center">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <span key={index}>{day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
