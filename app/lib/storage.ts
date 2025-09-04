'use client';

import { User, ActivityLog, UserStats } from '../types';

const STORAGE_KEYS = {
  USER_DATA: 'resilience_user_data',
  ACTIVITY_LOGS: 'resilience_activity_logs',
  LAST_CHECK_IN: 'resilience_last_checkin',
};

export class LocalStorage {
  static getUser(farcasterId: string): User | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const userData = localStorage.getItem(`${STORAGE_KEYS.USER_DATA}_${farcasterId}`);
      if (!userData) return null;
      
      const user = JSON.parse(userData);
      return {
        ...user,
        lastActivityTimestamp: new Date(user.lastActivityTimestamp),
        activityHistory: user.activityHistory.map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp)
        }))
      };
    } catch (error) {
      console.error('Error loading user data:', error);
      return null;
    }
  }

  static saveUser(user: User): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(`${STORAGE_KEYS.USER_DATA}_${user.farcasterId}`, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  }

  static createUser(farcasterId: string): User {
    const newUser: User = {
      farcasterId,
      streakCount: 0,
      totalPoints: 0,
      lastActivityTimestamp: new Date(),
      activityHistory: []
    };
    
    this.saveUser(newUser);
    return newUser;
  }

  static logActivity(userId: string, activityId: string, points: number): ActivityLog {
    const log: ActivityLog = {
      userId,
      activityId,
      timestamp: new Date(),
      score: points
    };

    // Update user data
    const user = this.getUser(userId);
    if (user) {
      const today = new Date();
      const lastActivity = user.lastActivityTimestamp;
      const isNewDay = !this.isSameDay(today, lastActivity);
      
      if (isNewDay) {
        // Check if it's consecutive day
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (this.isSameDay(yesterday, lastActivity)) {
          user.streakCount++;
        } else {
          user.streakCount = 1; // Reset streak
        }
      }
      
      user.totalPoints += points;
      user.lastActivityTimestamp = today;
      user.activityHistory.push(log);
      
      // Keep only last 30 days of history
      user.activityHistory = user.activityHistory
        .filter(log => {
          const daysDiff = Math.floor((today.getTime() - log.timestamp.getTime()) / (1000 * 60 * 60 * 24));
          return daysDiff <= 30;
        });
      
      this.saveUser(user);
    }

    return log;
  }

  static getUserStats(farcasterId: string): UserStats {
    const user = this.getUser(farcasterId);
    if (!user) {
      return {
        streakCount: 0,
        totalPoints: 0,
        weeklyProgress: [0, 0, 0, 0, 0, 0, 0],
        completedToday: false,
        currentStreak: 0
      };
    }

    const today = new Date();
    const completedToday = this.isSameDay(today, user.lastActivityTimestamp);
    
    // Calculate weekly progress (last 7 days)
    const weeklyProgress: number[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      const dayActivities = user.activityHistory.filter(log => 
        this.isSameDay(date, log.timestamp)
      );
      
      weeklyProgress.push(dayActivities.reduce((sum, log) => sum + log.score, 0));
    }

    return {
      streakCount: user.streakCount,
      totalPoints: user.totalPoints,
      weeklyProgress,
      completedToday,
      currentStreak: user.streakCount
    };
  }

  private static isSameDay(date1: Date, date2: Date): boolean {
    return date1.toDateString() === date2.toDateString();
  }

  static hasCompletedToday(farcasterId: string): boolean {
    const user = this.getUser(farcasterId);
    if (!user) return false;
    
    const today = new Date();
    return this.isSameDay(today, user.lastActivityTimestamp);
  }
}
