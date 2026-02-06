
import { AppState, Activity, Habit, Goal } from './types';

const STORAGE_KEY = 'leo_focus_mock_db';

// Dữ liệu mặc định
const initialData: AppState = {
  activities: [],
  habits: [
    {
      id: 'h1',
      title: 'Thiền 10 phút',
      category: 'Sức khỏe' as any,
      streak: 14,
      completedToday: true,
      targetDays: 7
    }
  ],
  goals: [],
  darkMode: true
};

const getRawData = (): AppState => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(data);
};

const setRawData = (data: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // =============================
  // 1. APP STATE
  // =============================
  fetchState: async (): Promise<AppState> => {
    await delay();
    return getRawData();
  },

  // =============================
  // 2. ACTIVITY
  // =============================
  saveActivity: async (activity: Activity): Promise<Activity> => {
    await delay();
    const state = getRawData();
    const index = state.activities.findIndex(a => a.id === activity.id);

    if (index > -1) {
      state.activities[index] = activity;
    } else {
      state.activities.push(activity);
    }

    setRawData(state);
    return activity;
  },

  deleteActivity: async (id: string): Promise<void> => {
    await delay();
    const state = getRawData();
    state.activities = state.activities.filter(a => a.id !== id);
    setRawData(state);
  },

  // =============================
  // 3. HABIT
  // =============================
  saveHabit: async (habit: Habit): Promise<Habit> => {
    await delay();
    const state = getRawData();
    const index = state.habits.findIndex(h => h.id === habit.id);

    if (index > -1) {
      state.habits[index] = habit;
    } else {
      state.habits.push(habit);
    }

    setRawData(state);
    return habit;
  },

  deleteHabit: async (id: string): Promise<void> => {
    await delay();
    const state = getRawData();
    state.habits = state.habits.filter(h => h.id !== id);
    setRawData(state);
  },

  // =============================
  // 4. GOAL
  // =============================
  saveGoal: async (goal: Goal): Promise<Goal> => {
    await delay();
    const state = getRawData();
    const index = state.goals.findIndex(g => g.id === goal.id);

    if (index > -1) {
      state.goals[index] = goal;
    } else {
      state.goals.push(goal);
    }

    setRawData(state);
    return goal;
  },

  deleteGoal: async (id: string): Promise<void> => {
    await delay();
    const state = getRawData();
    state.goals = state.goals.filter(g => g.id !== id);
    setRawData(state);
  },

  // =============================
  // 5. SETTINGS
  // =============================
  updateSettings: async (settings: { darkMode: boolean }): Promise<void> => {
    await delay();
    const state = getRawData();
    state.darkMode = settings.darkMode;
    setRawData(state);
  }
};
