export interface User {
  farcasterId: string;
  walletAddress?: string;
  streakCount: number;
  totalPoints: number;
  lastActivityTimestamp: Date;
  activityHistory: ActivityLog[];
}

export interface ActivityLog {
  userId: string;
  activityId: string;
  timestamp: Date;
  score: number;
}

export interface Activity {
  activityId: string;
  name: string;
  description: string;
  type: 'breathing' | 'journaling' | 'gratitude' | 'affirmation' | 'mindfulness';
  duration: number; // in minutes
  instructions: string[];
  points: number;
}

export interface UserStats {
  streakCount: number;
  totalPoints: number;
  weeklyProgress: number[];
  completedToday: boolean;
  currentStreak: number;
}
