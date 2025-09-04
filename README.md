# Resilience Rituals - Base Mini App

A Farcaster mini-app that helps users build emotional resilience through daily practice, progress tracking, and personalized activities.

## Features

- **Daily Resilience Check-in**: Gamified frame interaction for logging daily activities
- **Micro-Activities Library**: Curated short exercises (breathing, gratitude, affirmations)
- **Progress Dashboard**: Visual tracking of streaks, points, and weekly trends
- **Personalized Suggestions**: Activity recommendations based on user patterns

## Tech Stack

- Next.js 15 with TypeScript
- OnchainKit for Base integration
- Tailwind CSS for styling
- Framer Motion for animations
- Recharts for progress visualization
- Local Storage for MVP data persistence

## Getting Started

1. Clone and install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env.local`:
```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_key
OPENAI_API_KEY=your_openai_key
```

3. Run the development server:
```bash
npm run dev
```

## Business Model

Freemium with micro-transactions:
- Core daily check-ins and basic activities are free
- Advanced analytics and personalized recommendations via small USDC payments on Base
- Premium content and features unlock-able on-chain

## User Flow

1. Welcome screen with app introduction
2. Daily dashboard showing streak, points, and today's suggestion
3. Activity selection from curated library
4. Guided activity completion with instructions
5. Progress tracking with charts and insights

## Data Model

- **User**: Farcaster ID, streak count, total points, activity history
- **Activity**: ID, name, type, duration, instructions, points value
- **ActivityLog**: User ID, activity ID, timestamp, score

## Future Enhancements

- AI-powered personalized recommendations
- Social features and friend challenges
- Advanced analytics and insights
- Integration with health tracking apps
- NFT rewards for milestone achievements
