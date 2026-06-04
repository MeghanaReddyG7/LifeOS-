export interface Milestone {
  id: string;
  number: string;
  title: string;
  description: string;
  successImpact: number; // e.g. 15 for +15%
  status: 'Completed' | 'In Progress' | 'Upcoming';
  progress?: number; // e.g. 75 for 75%
  upcomingTimeline?: string; // e.g. "Week 06"
}

export interface Goal {
  id: string;
  objective: string;
  targetDate: string;
  priority: 'Low' | 'Med' | 'High';
  pillar: string; // "Career" | "Learning" | "Health" | "Finance" | "Business" | "Relationships" | "Productivity"
  difficulty: 'Low' | 'Moderate' | 'High';
  successChance: number; // e.g. 78 for 78%
  timelineMonths: number;
  aiInsight: string;
  milestones: Milestone[];
  completedMilestonesCount: number;
  totalMilestonesCount: number;
}

export interface Task {
  id: string;
  title: string;
  pillar: string;
  dueText: string;
  completed: boolean;
}

export interface PillarMetric {
  name: string;
  score: number; // 0 - 100
  color: string;
  iconName: string;
}

export interface ForecastScenario {
  id: string;
  name: string;
  score: number;
  careerGrowth: string;
  incomeProjection: number;
  healthScore: number;
  description: string;
  status: 'Current' | 'Improved' | 'Optimal';
}
