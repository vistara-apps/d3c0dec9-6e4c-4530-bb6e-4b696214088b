'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FrameContainer } from './components/FrameContainer';
import { Header } from './components/Header';
import { CTAButton } from './components/CTAButton';
import { StreakCounter } from './components/StreakCounter';
import { CheckInCard } from './components/CheckInCard';
import { ActivityCard } from './components/ActivityCard';
import { ProgressChart } from './components/ProgressChart';
import { ACTIVITIES, getRandomActivity } from './lib/activities';
import { LocalStorage } from './lib/storage';
import { User, UserStats, Activity } from './types';
import { ArrowLeft, Sparkles, Target, TrendingUp, BookOpen } from 'lucide-react';

type AppState = 'welcome' | 'dashboard' | 'activity-selection' | 'activity-detail' | 'progress';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [user, setUser] = useState<User | null>(null);
  const [userStats, setUserStats] = useState<UserStats>({
    streakCount: 0,
    totalPoints: 0,
    weeklyProgress: [0, 0, 0, 0, 0, 0, 0],
    completedToday: false,
    currentStreak: 0
  });
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [suggestedActivity, setSuggestedActivity] = useState<Activity>(getRandomActivity());

  // Initialize user on component mount
  useEffect(() => {
    const mockFid = 'demo-user'; // In real app, get from Farcaster SDK
    let userData = LocalStorage.getUser(mockFid);
    
    if (!userData) {
      userData = LocalStorage.createUser(mockFid);
    }
    
    setUser(userData);
    setUserStats(LocalStorage.getUserStats(mockFid));
  }, []);

  const handleGetStarted = () => {
    setAppState('dashboard');
  };

  const handleCompleteCheckIn = () => {
    if (!user) return;

    const points = suggestedActivity.points;
    LocalStorage.logActivity(user.farcasterId, suggestedActivity.activityId, points);
    
    // Refresh user data
    const updatedUser = LocalStorage.getUser(user.farcasterId);
    const updatedStats = LocalStorage.getUserStats(user.farcasterId);
    
    if (updatedUser) {
      setUser(updatedUser);
      setUserStats(updatedStats);
    }

    // Get new suggestion for tomorrow
    setSuggestedActivity(getRandomActivity());
  };

  const handleActivitySelect = (activity: Activity) => {
    setSelectedActivity(activity);
    setAppState('activity-detail');
  };

  const handleCompleteActivity = (activity: Activity) => {
    if (!user) return;

    LocalStorage.logActivity(user.farcasterId, activity.activityId, activity.points);
    
    // Refresh user data
    const updatedUser = LocalStorage.getUser(user.farcasterId);
    const updatedStats = LocalStorage.getUserStats(user.farcasterId);
    
    if (updatedUser) {
      setUser(updatedUser);
      setUserStats(updatedStats);
    }

    setAppState('dashboard');
  };

  const renderWelcome = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="text-center space-y-8"
    >
      <Header />
      
      <div className="space-y-6">
        <div className="glass-card rounded-lg p-8 space-y-4 neon-glow">
          <div className="text-6xl">🧠</div>
          <h2 className="text-xl font-semibold text-textPrimary">
            Build Mental Resilience
          </h2>
          <p className="text-textSecondary">
            Start your daily practice with guided activities designed to strengthen your emotional well-being.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-sm font-medium text-textPrimary">Quick</div>
            <div className="text-xs text-textSecondary">2-5 min activities</div>
          </div>
          <div className="glass-card rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">📈</div>
            <div className="text-sm font-medium text-textPrimary">Trackable</div>
            <div className="text-xs text-textSecondary">Progress & streaks</div>
          </div>
        </div>

        <CTAButton 
          onClick={handleGetStarted} 
          className="w-full"
          size="lg"
        >
          <Sparkles className="w-5 h-5" />
          Start Your Journey
        </CTAButton>
      </div>
    </motion.div>
  );

  const renderDashboard = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <Header title="Your Resilience Hub" subtitle="Track your progress and build stronger mental habits" />
      
      <StreakCounter stats={userStats} />
      
      <CheckInCard 
        completedToday={userStats.completedToday}
        onCheckIn={handleCompleteCheckIn}
        streakCount={userStats.currentStreak}
      />

      {!userStats.completedToday && (
        <div className="glass-card rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Target className="w-6 h-6 text-accent" />
            <h3 className="text-lg font-semibold text-textPrimary">Today's Suggestion</h3>
          </div>
          <ActivityCard 
            activity={suggestedActivity} 
            variant="compact"
            onSelect={handleActivitySelect}
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <CTAButton 
          onClick={() => setAppState('activity-selection')}
          variant="secondary"
          className="h-16 flex-col gap-1"
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-sm">Browse Activities</span>
        </CTAButton>
        
        <CTAButton 
          onClick={() => setAppState('progress')}
          variant="secondary"
          className="h-16 flex-col gap-1"
        >
          <TrendingUp className="w-5 h-5" />
          <span className="text-sm">View Progress</span>
        </CTAButton>
      </div>
    </motion.div>
  );

  const renderActivitySelection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setAppState('dashboard')}
          className="p-2 rounded-lg bg-surface/50 hover:bg-surface/70 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-textSecondary" />
        </button>
        <div>
          <h2 className="text-xl font-semibold text-textPrimary">Choose Your Activity</h2>
          <p className="text-sm text-textSecondary">Pick what feels right for you today</p>
        </div>
      </div>

      <div className="space-y-4">
        {ACTIVITIES.map((activity) => (
          <ActivityCard
            key={activity.activityId}
            activity={activity}
            variant="compact"
            onSelect={handleActivitySelect}
          />
        ))}
      </div>
    </motion.div>
  );

  const renderActivityDetail = () => {
    if (!selectedActivity) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setAppState('activity-selection')}
            className="p-2 rounded-lg bg-surface/50 hover:bg-surface/70 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-textSecondary" />
          </button>
          <div>
            <h2 className="text-xl font-semibold text-textPrimary">Activity Guide</h2>
            <p className="text-sm text-textSecondary">Follow the steps below</p>
          </div>
        </div>

        <ActivityCard activity={selectedActivity} />
        
        <div className="space-y-4">
          <CTAButton 
            onClick={() => handleCompleteActivity(selectedActivity)}
            className="w-full"
            size="lg"
          >
            <Sparkles className="w-5 h-5" />
            Mark as Complete (+{selectedActivity.points} points)
          </CTAButton>
          
          <CTAButton 
            onClick={() => setAppState('dashboard')}
            variant="secondary"
            className="w-full"
          >
            Maybe Later
          </CTAButton>
        </div>
      </motion.div>
    );
  };

  const renderProgress = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setAppState('dashboard')}
          className="p-2 rounded-lg bg-surface/50 hover:bg-surface/70 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-textSecondary" />
        </button>
        <div>
          <h2 className="text-xl font-semibold text-textPrimary">Your Progress</h2>
          <p className="text-sm text-textSecondary">Track your resilience journey</p>
        </div>
      </div>

      <StreakCounter stats={userStats} />
      <ProgressChart stats={userStats} />

      <div className="glass-card rounded-lg p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Insights</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-textSecondary">Best streak:</span>
            <span className="text-textPrimary font-medium">{userStats.currentStreak} days</span>
          </div>
          <div className="flex justify-between">
            <span className="text-textSecondary">Weekly average:</span>
            <span className="text-textPrimary font-medium">
              {Math.round(userStats.weeklyProgress.reduce((sum, p) => sum + p, 0) / 7)} pts/day
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-textSecondary">Consistency:</span>
            <span className="text-textPrimary font-medium">
              {Math.round((userStats.weeklyProgress.filter(p => p > 0).length / 7) * 100)}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <FrameContainer>
      <AnimatePresence mode="wait">
        {appState === 'welcome' && renderWelcome()}
        {appState === 'dashboard' && renderDashboard()}
        {appState === 'activity-selection' && renderActivitySelection()}
        {appState === 'activity-detail' && renderActivityDetail()}
        {appState === 'progress' && renderProgress()}
      </AnimatePresence>
    </FrameContainer>
  );
}
