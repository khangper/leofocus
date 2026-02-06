
export enum Category {
  WORK = 'Công việc',
  PERSONAL = 'Cá nhân',
  HEALTH = 'Sức khỏe',
  STUDY = 'Học tập',
  ENTERTAINMENT = 'Giải trí'
}

// export enum GoalTerm {
//   SHORT = '3 Tháng',
//   MEDIUM = '6 Tháng',
//   LONG = '1 Năm'
// }
export enum GoalTerm {
  SHORT = 'short',
  LONG = 'long'
}


export interface Activity {
  id: string;
  title: string;
  category: Category;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  date: string;      // YYYY-MM-DD
  completed: boolean;
  notes?: string;
  priority: 1 | 2 | 3;
}

export interface Habit {
  id: string;
  title: string;
  category: Category;
  streak: number;
  completedToday: boolean;
  targetDays: number;
  lastCompletedDate?: string; // số ngày mục tiêu mỗi tuần
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  term: GoalTerm;
  milestones: Milestone[];
  createdAt: string;
  description?: string;
  completed: boolean;
}

export interface AppState {
  activities: Activity[];
  habits: Habit[];
  goals: Goal[];
  darkMode: boolean;
}
