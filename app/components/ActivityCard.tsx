'use client';

import { Clock, Award, ChevronRight } from 'lucide-react';
import { Activity } from '../types';
import { CTAButton } from './CTAButton';

interface ActivityCardProps {
  activity: Activity;
  onSelect?: (activity: Activity) => void;
  variant?: 'default' | 'compact';
  selected?: boolean;
}

const typeIcons = {
  breathing: '🫁',
  journaling: '📝',
  gratitude: '🙏',
  affirmation: '✨',
  mindfulness: '🧠'
};

const typeColors = {
  breathing: 'from-blue-500 to-cyan-500',
  journaling: 'from-purple-500 to-pink-500',
  gratitude: 'from-green-500 to-emerald-500',
  affirmation: 'from-yellow-500 to-orange-500',
  mindfulness: 'from-indigo-500 to-violet-500'
};

export function ActivityCard({ 
  activity, 
  onSelect, 
  variant = 'default',
  selected = false 
}: ActivityCardProps) {
  if (variant === 'compact') {
    return (
      <div 
        className={`glass-card rounded-lg p-4 cursor-pointer transition-all duration-200 card-hover ${
          selected ? 'ring-2 ring-accent' : ''
        }`}
        onClick={() => onSelect?.(activity)}
      >
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 bg-gradient-to-br ${typeColors[activity.type]} rounded-lg flex items-center justify-center text-lg`}>
            {typeIcons[activity.type]}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-textPrimary text-sm truncate">{activity.name}</h4>
            <div className="flex items-center gap-2 text-xs text-textSecondary">
              <Clock className="w-3 h-3" />
              <span>{activity.duration}min</span>
              <Award className="w-3 h-3 ml-1" />
              <span>{activity.points}pts</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-textSecondary" />
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-lg p-6 space-y-4 card-hover">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${typeColors[activity.type]} rounded-lg flex items-center justify-center text-xl flex-shrink-0`}>
          {typeIcons[activity.type]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-textPrimary mb-1">{activity.name}</h3>
          <p className="text-textSecondary text-sm mb-3">{activity.description}</p>
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1 text-textSecondary">
              <Clock className="w-4 h-4" />
              <span>{activity.duration} minutes</span>
            </div>
            <div className="flex items-center gap-1 text-accent">
              <Award className="w-4 h-4" />
              <span>{activity.points} points</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-textPrimary">Instructions:</h4>
        <ul className="space-y-1">
          {activity.instructions.map((instruction, index) => (
            <li key={index} className="text-sm text-textSecondary flex items-start gap-2">
              <span className="text-accent mt-1">•</span>
              <span>{instruction}</span>
            </li>
          ))}
        </ul>
      </div>

      {onSelect && (
        <CTAButton onClick={() => onSelect(activity)} className="w-full">
          Start Activity
        </CTAButton>
      )}
    </div>
  );
}
