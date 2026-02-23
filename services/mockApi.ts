// // src/services/mockApi.ts
// import { AppState, Activity, Habit, Goal } from '../types';

// const STORAGE_KEY = 'leo_focus_mock_db';

// const getRawData = (): AppState => {
//   const data = localStorage.getItem(STORAGE_KEY);
//   return data
//     ? JSON.parse(data)
//     : { activities: [], habits: [], goals: [], darkMode: true };
// };

// const setRawData = (data: AppState) => {
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
// };

// const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// export const mockApi = {
//   // =============================
//   // APP STATE
//   // =============================
//   fetchState: async (): Promise<AppState> => {
//     await delay();
//     return getRawData();
//   },

//   // =============================
//   // ACTIVITY
//   // =============================
//   saveActivity: async (activity: Activity): Promise<Activity> => {
//     await delay();
//     const state = getRawData();
//     const index = state.activities.findIndex(a => a.id === activity.id);

//     if (index > -1) state.activities[index] = activity;
//     else state.activities.push(activity);

//     setRawData(state);
//     return activity;
//   },

//   deleteActivity: async (id: string): Promise<void> => {
//     await delay();
//     const state = getRawData();
//     state.activities = state.activities.filter(a => a.id !== id);
//     setRawData(state);
//   },

//   // =============================
//   // HABIT
//   // =============================
//   saveHabit: async (habit: Habit): Promise<Habit> => {
//     await delay();
//     const state = getRawData();
//     const index = state.habits.findIndex(h => h.id === habit.id);

//     if (index > -1) state.habits[index] = habit;
//     else state.habits.push(habit);

//     setRawData(state);
//     return habit;
//   },

//   deleteHabit: async (id: string): Promise<void> => {
//     await delay();
//     const state = getRawData();
//     state.habits = state.habits.filter(h => h.id !== id);
//     setRawData(state);
//   },

//   // =============================
//   // GOAL
//   // =============================
//   saveGoal: async (goal: Goal): Promise<Goal> => {
//     await delay();
//     const state = getRawData();
//     const index = state.goals.findIndex(g => g.id === goal.id);

//     if (index > -1) state.goals[index] = goal;
//     else state.goals.push(goal);

//     setRawData(state);
//     return goal;
//   },

//   deleteGoal: async (id: string): Promise<void> => {
//     await delay();
//     const state = getRawData();
//     state.goals = state.goals.filter(g => g.id !== id);
//     setRawData(state);
//   },

//   // =============================
//   // SETTINGS
//   // =============================
//   updateSettings: async ({ darkMode }: { darkMode: boolean }) => {
//     await delay();
//     const state = getRawData();
//     state.darkMode = darkMode;
//     setRawData(state);
//   }
// };
// src/services/mockApi.ts
import { AppState, Activity, Habit, Goal } from '../types';

const STORAGE_KEY = 'leo_focus_mock_db';

// =============================
// DATE HELPERS
// =============================
const today = () => new Date().toISOString().split('T')[0];
const yesterday = () =>
  new Date(Date.now() - 86400000).toISOString().split('T')[0];

// =============================
// STORAGE
// =============================
const getRawData = (): AppState => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data
    ? JSON.parse(data)
    : {
        activities: [],
        habits: [],
        goals: [],
        darkMode: true
      };
};

const setRawData = (data: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// =============================
// MOCK API
// =============================
export const mockApi = {
  // =============================
  // 1. APP STATE
  // =============================
  fetchState: async (): Promise<AppState> => {
    await delay();
    const state = getRawData();

    // 🔥 QUAN TRỌNG: reset completedToday theo ngày
    state.habits = state.habits.map(habit => ({
      ...habit,
      completedToday: habit.lastCompletedDate === today()
    }));

    return state;
  },

  // =============================
  // 2. ACTIVITY
  // =============================
  saveActivity: async (activity: Activity): Promise<Activity> => {
    await delay();
    const state = getRawData();
    const index = state.activities.findIndex(a => a.id === activity.id);

    if (index > -1) state.activities[index] = activity;
    else state.activities.push(activity);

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

    if (index > -1) state.habits[index] = habit;
    else state.habits.push(habit);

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

    if (index > -1) state.goals[index] = goal;
    else state.goals.push(goal);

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
  updateSettings: async ({ darkMode }: { darkMode: boolean }) => {
    await delay();
    const state = getRawData();
    state.darkMode = darkMode;
    setRawData(state);
  }
};