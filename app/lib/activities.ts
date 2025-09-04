import { Activity } from '../types';

export const ACTIVITIES: Activity[] = [
  {
    activityId: 'breathing-2min',
    name: '2-Minute Deep Breathing',
    description: 'Calm your mind with focused breathing',
    type: 'breathing',
    duration: 2,
    points: 10,
    instructions: [
      'Find a comfortable position',
      'Breathe in slowly for 4 counts',
      'Hold for 2 counts',
      'Exhale slowly for 6 counts',
      'Repeat for 2 minutes'
    ]
  },
  {
    activityId: 'gratitude-journal',
    name: 'Gratitude Journaling',
    description: 'Write down three things you\'re grateful for',
    type: 'gratitude',
    duration: 3,
    points: 15,
    instructions: [
      'Think about your day',
      'Identify 3 things you\'re grateful for',
      'Write them down or reflect deeply',
      'Consider why each one matters to you'
    ]
  },
  {
    activityId: 'positive-affirmation',
    name: 'Positive Affirmations',
    description: 'Boost confidence with self-affirming statements',
    type: 'affirmation',
    duration: 2,
    points: 10,
    instructions: [
      'Stand or sit with good posture',
      'Say: "I am capable and strong"',
      'Say: "I handle challenges with grace"',
      'Say: "I am worthy of good things"',
      'Repeat each 3 times with conviction'
    ]
  },
  {
    activityId: 'mindful-observation',
    name: 'Mindful Observation',
    description: 'Ground yourself in the present moment',
    type: 'mindfulness',
    duration: 4,
    points: 20,
    instructions: [
      'Find 5 things you can see',
      'Notice 4 things you can touch',
      'Listen for 3 things you can hear',
      'Find 2 things you can smell',
      'Think of 1 thing you can taste'
    ]
  },
  {
    activityId: 'stress-release',
    name: 'Progressive Muscle Relaxation',
    description: 'Release physical tension and stress',
    type: 'breathing',
    duration: 5,
    points: 25,
    instructions: [
      'Start with your feet, tense for 5 seconds',
      'Release and notice the relaxation',
      'Move up to calves, thighs, abdomen',
      'Continue with arms, shoulders, face',
      'End with deep, relaxing breaths'
    ]
  }
];

export function getActivityById(id: string): Activity | undefined {
  return ACTIVITIES.find(activity => activity.activityId === id);
}

export function getRandomActivity(): Activity {
  const randomIndex = Math.floor(Math.random() * ACTIVITIES.length);
  return ACTIVITIES[randomIndex];
}

export function getActivitiesByType(type: Activity['type']): Activity[] {
  return ACTIVITIES.filter(activity => activity.type === type);
}
