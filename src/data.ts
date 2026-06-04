import { Goal, Task, PillarMetric, ForecastScenario } from './types';

export const INITIAL_GOAL: Goal = {
  id: 'frontend-job',
  objective: 'Get Frontend Developer Job',
  targetDate: '3 Months',
  priority: 'High',
  pillar: 'Career',
  difficulty: 'Moderate',
  successChance: 43, // Wait, circular progress is "43% COMPLETE", let's use 43 here as overall completion!
  timelineMonths: 3,
  aiInsight: 'Breaking this goal into 3 sub-milestones will increase your success probability by 14%.',
  milestones: [
    {
      id: 'm1',
      number: '01',
      title: 'Learn React',
      description: 'Master fundamental hooks, component architecture, and state management.',
      successImpact: 15,
      status: 'Completed',
    },
    {
      id: 'm2',
      number: '02',
      title: 'Build Portfolio',
      description: 'Design and develop a high-performance personal brand site using Next.js.',
      successImpact: 20,
      status: 'In Progress',
      progress: 75,
    },
    {
      id: 'm3',
      number: '03',
      title: 'Complete Projects',
      description: 'Ship 3 complex applications: E-commerce UI, Dashboard, and SaaS Landing Page.',
      successImpact: 25,
      status: 'Upcoming',
      upcomingTimeline: 'Week 06',
    },
    {
      id: 'm4',
      number: '04',
      title: 'Practice Interviews',
      description: 'Mock interviews focused on LeetCode patterns and behavioral scenarios.',
      successImpact: 10,
      status: 'Upcoming',
      upcomingTimeline: 'Week 09',
    },
    {
      id: 'm5',
      number: 'UD',
      title: 'Apply to Companies',
      description: 'Direct outreach and application flow for 50 target tech companies.',
      successImpact: 30,
      status: 'Upcoming',
    },
  ],
  completedMilestonesCount: 1,
  totalMilestonesCount: 5,
};

export const INITIAL_TASLS: Task[] = [
  {
    id: 't1',
    title: 'Finalize Career Roadmap Q3',
    pillar: 'Career',
    dueText: 'Due in 2h',
    completed: false,
  },
  {
    id: 't2',
    title: 'Deep Meditation Session',
    pillar: 'Health',
    dueText: 'Today',
    completed: false,
  },
  {
    id: 't3',
    title: 'Update Portfolio with Simulation Data',
    pillar: 'Learning',
    dueText: 'Tomorrow',
    completed: false,
  },
];

export const PILLAR_METRICS: PillarMetric[] = [
  { name: 'Career', score: 82, color: 'from-blue-600 to-indigo-500', iconName: 'Briefcase' },
  { name: 'Learning', score: 68, color: 'from-teal-500 to-cyan-500', iconName: 'BookOpen' },
  { name: 'Health', score: 91, color: 'from-emerald-500 to-green-400', iconName: 'Heart' },
  { name: 'Finance', score: 74, color: 'from-sky-500 to-blue-500', iconName: 'Wallet' },
  { name: 'Relationship', score: 59, color: 'from-purple-500 to-pink-500', iconName: 'Users' },
  { name: 'Productivity', score: 88, color: 'from-amber-500 to-orange-500', iconName: 'Zap' },
];

export const FORECAST_SCENARIOS: ForecastScenario[] = [
  {
    id: 's-current',
    name: 'Current Path',
    score: 72,
    careerGrowth: 'Mid-Level Developer',
    incomeProjection: 120000,
    healthScore: 60,
    description: 'Status quo maintained with standard annual increments.',
    status: 'Current',
  },
  {
    id: 's-improved',
    name: 'Improved Path',
    score: 85,
    careerGrowth: 'Senior Developer',
    incomeProjection: 150000,
    healthScore: 78,
    description: 'Gains achieved through consistent weekly optimization.',
    status: 'Improved',
  },
  {
    id: 's-optimal',
    name: 'Optimal Path',
    score: 94,
    careerGrowth: 'Lead Developer / Architect',
    incomeProjection: 200000,
    healthScore: 92,
    description: 'Peak performance and high-impact decision making.',
    status: 'Optimal',
  },
];
