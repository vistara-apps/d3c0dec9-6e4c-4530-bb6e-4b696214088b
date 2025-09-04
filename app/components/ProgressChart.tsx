'use client';

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { UserStats } from '../types';

interface ProgressChartProps {
  stats: UserStats;
}

export function ProgressChart({ stats }: ProgressChartProps) {
  const chartData = stats.weeklyProgress.map((points, index) => ({
    day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][index],
    points,
    streak: points > 0 ? 1 : 0
  }));

  const maxPoints = Math.max(...stats.weeklyProgress, 50);

  return (
    <div className="glass-card rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-textPrimary">Progress Trend</h3>
        <div className="text-sm text-textSecondary">
          {stats.totalPoints} total points
        </div>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160 60% 45%)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="hsl(160 60% 45%)" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(220 10% 70%)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(220 10% 70%)', fontSize: 12 }}
              domain={[0, maxPoints]}
            />
            <Area
              type="monotone"
              dataKey="points"
              stroke="hsl(160 60% 45%)"
              strokeWidth={2}
              fill="url(#colorGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
        <div className="text-center">
          <div className="text-2xl font-bold text-textPrimary">
            {stats.weeklyProgress.reduce((sum, points) => sum + points, 0)}
          </div>
          <div className="text-sm text-textSecondary">Weekly Points</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-textPrimary">
            {stats.weeklyProgress.filter(points => points > 0).length}
          </div>
          <div className="text-sm text-textSecondary">Active Days</div>
        </div>
      </div>
    </div>
  );
}
