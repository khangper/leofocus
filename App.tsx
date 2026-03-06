import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from "lucide-react";
import Sidebar from './components/Sidebar';
import ScheduleView from './components/ScheduleView';
import HabitPage from './components/HabitPage';
import GoalPage from './components/GoalPage';
import AnalyticsPage from './components/AnalyticsPage';
import AiSuggestionsPage from './components/AiSuggestionsPage';
import Modal, { ActivityForm, HabitForm, GoalForm } from './components/Modals';
import { Activity, Category, AppState, Habit, Goal } from './types';
import { mockApi } from './services/mockApi'; 

const App: React.FC = () => {
  // Khởi tạo state trống ban đầu
  const [state, setState] = useState<AppState>({
    activities: [],
    habits: [],
    goals: [],
    darkMode: true
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'schedule' | 'habits' | 'goals' | 'analytics' | 'ai-suggestions'>('schedule');
  
  // Modal States
  const [isActivityModalOpen, setActivityModalOpen] = useState(false);
  const [isHabitModalOpen, setHabitModalOpen] = useState(false);
  const [isGoalModalOpen, setGoalModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [currentWeekDate, setCurrentWeekDate] = useState(new Date());

  const [editingActivity, setEditingActivity] = useState<Activity | undefined>();
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>();
  const [editingGoal, setEditingGoal] = useState<Goal | undefined>();
  const [targetDeleteId, setTargetDeleteId] = useState<string | null>(null);
// const today = new Date().toISOString().slice(0, 10);

// const normalizedHabits = state.habits.map(habit => {
//   if (habit.lastCompletedDate !== today) {
//     return { ...habit, completedToday: false };
//   }
//   return habit;
// });
const formatLocalDate = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};
const getWeekStart = (date: Date) => {
  const d = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  ); // loại bỏ giờ phút

  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;

  d.setDate(d.getDate() + diff);
  return d;
};

const copyWeekToNext = async () => {
  const currentWeekStart = getWeekStart(currentWeekDate);

  const nextWeekStart = new Date(currentWeekStart);
  nextWeekStart.setDate(nextWeekStart.getDate() + 7);

  const newActivities = state.activities
    .filter(a => {
      const d = new Date(a.date);
      return (
        d >= currentWeekStart &&
        d < new Date(currentWeekStart.getTime() + 7 * 86400000)
      );
    })
    .map(a => {
      const oldDate = new Date(a.date);
      const diffDays =
        (oldDate.getTime() - currentWeekStart.getTime()) / 86400000;

      const newDate = new Date(nextWeekStart);
      newDate.setDate(newDate.getDate() + diffDays);

      return {
        ...a,
        id: crypto.randomUUID(),
        date: formatLocalDate(newDate),
        completed: false,
      };
    });

  // 🔥 LƯU VÀO LOCAL STORAGE QUA mockApi
  for (const activity of newActivities) {
    await mockApi.saveActivity(activity);
  }

  // 🔥 Sau đó update UI
  setState(prev => ({
    ...prev,
    activities: [...prev.activities, ...newActivities],
  }));

  setCurrentWeekDate(nextWeekStart);
};

const today = formatLocalDate(new Date());

const toggleHabit = async (id: string) => {
  const habit = state.habits.find(h => h.id === id);
  if (!habit || habit.completedToday) return;

  const today = formatLocalDate(new Date());

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = formatLocalDate(yesterdayDate);

  const updatedHabit: Habit = {
    ...habit,
    completedToday: true,
    lastCompletedDate: today,
    streak:
      habit.lastCompletedDate === yesterday
        ? habit.streak + 1
        : 1
  };

  await mockApi.saveHabit(updatedHabit);

  setState(prev => ({
    ...prev,
    habits: prev.habits.map(h =>
      h.id === id ? updatedHabit : h
    )
  }));
};
  // 1. Khởi tạo dữ liệu từ API khi load trang
  useEffect(() => {
    const initAppData = async () => {
      try {
        setIsLoading(true);
        const data = await mockApi.fetchState();
        setState(data);
        
        // Cấu hình giao diện ban đầu
        if (data.darkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initAppData();
  }, []);

  // 2. Xử lý lưu Activity (Create/Update)
  const handleActivitySubmit = async (data: Partial<Activity>) => {
    const activityData = {
      ...data,
      id: editingActivity?.id || Math.random().toString(36).substr(2, 9),
      completed: data.completed ?? false,
      date: data.date ?? formatLocalDate(new Date()),
      priority: data.priority ?? 2
    } as Activity;

    try {
      const savedActivity = await mockApi.saveActivity(activityData);
      
      setState(prev => ({
        ...prev,
        activities: editingActivity?.id 
          ? prev.activities.map(a => a.id === editingActivity.id ? savedActivity : a)
          : [...prev.activities, savedActivity]
      }));
    } catch (error) {
      alert("Không thể lưu hoạt động!");
    }

    setActivityModalOpen(false);
    setEditingActivity(undefined);
  };

  // 3. Xử lý xóa Activity
  const executeDelete = async () => {
    if (targetDeleteId) {
      try {
        await mockApi.deleteActivity(targetDeleteId);
        setState(prev => ({ 
          ...prev, 
          activities: prev.activities.filter(a => a.id !== targetDeleteId) 
        }));
      } catch (error) {
        alert("Lỗi khi xóa dữ liệu!");
      }
      setTargetDeleteId(null);
    }
    setDeleteConfirmOpen(false);
    setActivityModalOpen(false);
  };

  // 4. Xử lý Habit (Thói quen)
  const handleHabitSubmit = async (data: Partial<Habit>) => {
    const habitData = {
      ...data,
      id: editingHabit?.id || Math.random().toString(36).substr(2, 9),
      streak: data.streak ?? 0,
      completedToday: data.completedToday ?? false,
      targetDays: data.targetDays ?? 7
    } as Habit;

    const savedHabit = await mockApi.saveHabit(habitData);
    setState(prev => ({
      ...prev,
      habits: editingHabit?.id 
        ? prev.habits.map(h => h.id === editingHabit.id ? savedHabit : h)
        : [...prev.habits, savedHabit]
    }));
    
    setHabitModalOpen(false);
    setEditingHabit(undefined);
  };

 

  // 5. Dark Mode Sync
  const toggleDarkMode = async () => {
    const newMode = !state.darkMode;
    setState(prev => ({ ...prev, darkMode: newMode }));
    document.documentElement.classList.toggle('dark');
    await mockApi.updateSettings({ darkMode: newMode });
  };

  // Các hàm phụ trợ khác
  const handleAddAtTime = (date: string, time: string) => {
    const [h, m] = time.split(':').map(Number);
    const endTime = `${(h + 1).toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    setEditingActivity({ id: '', title: '', category: Category.WORK, startTime: time, endTime, date, completed: false, priority: 2 });
    setActivityModalOpen(true);
  };

  const confirmDeleteActivity = (id: string) => {
    setTargetDeleteId(id);
    setDeleteConfirmOpen(true);
  };

  // Hiển thị màn hình Loading nếu đang fetch dữ liệu
  if (isLoading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-orange-50 dark:bg-background-dark">
        <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-primary font-bold animate-pulse">Đang tải dữ liệu LeoFocus...</p>
      </div>
    );
  }

  return (
    <div className={`relative flex min-h-screen w-full flex-col overflow-x-hidden ${state.darkMode ? 'dark' : ''}`}>
      <header className="flex items-center justify-between border-b border-orange-100 dark:border-border-dark bg-white dark:bg-background-dark px-6 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('schedule')}>
<div className="size-9 rounded-lg flex items-center justify-center text-white shadow-lg">
  <img
    src="https://logo-icons.com/cdn/shop/files/201-logo-1712247205.603color-DAA520.svg?v=1712759419&width=416"
    alt="Lion Icon"
    className="w-12 h-12 object-contain" 
  />
</div>

            <h2 className="text-xl font-black text-primary">LeoFocus</h2>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            <button onClick={() => setActiveTab('schedule')} className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${activeTab === 'schedule' ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-orange-50 dark:hover:bg-card-dark'}`}>Lịch trình</button>
            <button onClick={() => setActiveTab('ai-suggestions')} className={`px-4 py-2 text-sm font-bold rounded-xl transition-all flex items-center gap-2 ${activeTab === 'ai-suggestions' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:bg-orange-50 dark:hover:bg-card-dark'}`}>
              <span className="material-symbols-outlined text-sm">auto_awesome</span> Trợ lý AI
            </button>
          </nav>
        </div>
        <div className="flex flex-1 justify-end gap-4 items-center">
          <button onClick={toggleDarkMode} className="p-2 rounded-xl bg-orange-50 dark:bg-card-dark text-primary">
            <span className="material-symbols-outlined">{state.darkMode ? 'light_mode' : 'dark_mode'}</span>
          </button>
          <div className="h-9 w-9 rounded-full gold-gradient flex items-center justify-center text-white text-xs font-bold border-2 border-white dark:border-primary shadow-sm">KD</div>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <Sidebar 
          habits={state.habits} 
          onAddActivity={(title, category) => {
            setEditingActivity({ id: '', title, category, startTime: '08:00', endTime: '09:00', date:formatLocalDate(new Date()), completed: false, priority: 2 });
            setActivityModalOpen(true);
          }} 
          onToggleHabit={toggleHabit}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

<section className="flex-1 flex flex-col bg-orange-50/30 dark:bg-background-dark p-4 md:p-8 overflow-y-auto">
  {activeTab === 'schedule' && (
    <>
      {/* ===== HEADER ===== */}
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black text-orange-900 dark:text-orange-50">
            Kế hoạch tuần
          </h1>
          <p className="text-[10px] font-bold text-orange-400 uppercase tracking-widest mt-1 italic">
            Dữ liệu được đồng bộ với Cloud API
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* ⬅️ Tuần trước */}
<button
  onClick={() => {
const currentMonday = getWeekStart(currentWeekDate);
const prevMonday = new Date(currentMonday);
prevMonday.setDate(prevMonday.getDate() - 7);
setCurrentWeekDate(prevMonday);
  }}
  className="px-3 py-2 rounded-xl bg-orange-100 hover:bg-orange-200
    dark:bg-card-dark dark:hover:bg-orange-900/40
    text-orange-600 font-bold shadow-sm transition
    flex items-center justify-center
    hover:scale-105 active:scale-95"
>
  <ChevronLeft className="w-5 h-5 transition-transform duration-200 hover:-translate-x-1" />
</button>


          {/* ➡️ Tuần sau */}
<button
  onClick={() => {
const currentMonday = getWeekStart(currentWeekDate);
const nextMonday = new Date(currentMonday);
nextMonday.setDate(nextMonday.getDate() + 7);
setCurrentWeekDate(nextMonday);
  }}
  className="px-3 py-2 rounded-xl bg-orange-100 hover:bg-orange-200
    dark:bg-card-dark dark:hover:bg-orange-900/40
    text-orange-600 font-bold shadow-sm transition
    flex items-center justify-center
    hover:scale-105 active:scale-95"
>
  <ChevronRight className="w-5 h-5 transition-transform duration-200 hover:translate-x-1" />
</button>


          {/* ⭐ Lập kế hoạch tuần sau */}
          <button
          
            onClick={copyWeekToNext}
            className="gold-gradient text-white rounded-xl px-4 py-2.5
              flex items-center gap-2 text-sm font-bold shadow-lg"
          >
            <span className="material-symbols-outlined text-lg">
              content_copy
            </span>
            Lập kế hoạch tuần sau
          </button>

          {/* ➕ Hoạt động mới */}
          <button
            onClick={() => {
              setEditingActivity(undefined);
              setActivityModalOpen(true);
            }}
            className="gold-gradient text-white rounded-xl px-4 py-2.5
              flex items-center gap-2 text-sm font-bold shadow-lg"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            Hoạt động mới
          </button>
        </div>
      </div>

      {/* ===== SCHEDULE VIEW ===== */}
      <ScheduleView
        activities={state.activities}
        currentWeekDate={currentWeekDate}
        onChangeWeek={setCurrentWeekDate}
        onEditActivity={(a) => {
          setEditingActivity(a);
          setActivityModalOpen(true);
        }}
        onAddAtTime={handleAddAtTime}
        onDeleteActivity={confirmDeleteActivity}
      />
    </>
  )}

  {activeTab === 'habits' && (
    <HabitPage
      habits={state.habits}
      onToggle={toggleHabit}
      onAdd={() => {
        setEditingHabit(undefined);
        setHabitModalOpen(true);
      }}
      onEdit={(h) => {
        setEditingHabit(h);
        setHabitModalOpen(true);
      }}
    />
  )}

  {activeTab === 'goals' && (
    <GoalPage
      goals={state.goals}
      onAdd={() => {
        setEditingGoal(undefined);
        setGoalModalOpen(true);
      }}
      onEdit={(g) => {
        setEditingGoal(g);
        setGoalModalOpen(true);
      }}
    />
  )}

  {activeTab === 'analytics' && <AnalyticsPage state={state} />}

  {activeTab === 'ai-suggestions' && (
    <AiSuggestionsPage
      currentActivities={state.activities}
      goals={state.goals}
      onApply={(s) => handleActivitySubmit(s)}
    />
  )}
</section>

      </main>

      {/* Modals */}
      <Modal isOpen={isActivityModalOpen} onClose={() => setActivityModalOpen(false)} title={editingActivity?.id ? "Sửa hoạt động" : "Hoạt động mới"}>
        <ActivityForm initialData={editingActivity} onSubmit={handleActivitySubmit} onDelete={confirmDeleteActivity} />
      </Modal>
      <Modal isOpen={isHabitModalOpen} onClose={() => setHabitModalOpen(false)} title={editingHabit ? "Sửa thói quen" : "Thói quen mới"}>
        <HabitForm initialData={editingHabit} onSubmit={handleHabitSubmit} onDelete={(id) => {
            mockApi.deleteHabit(id).then(() => {
                setState(prev => ({ ...prev, habits: prev.habits.filter(h => h.id !== id) }));
                setHabitModalOpen(false);
            });
        }} />
      </Modal>
      <Modal isOpen={isGoalModalOpen} onClose={() => setGoalModalOpen(false)} title={editingGoal ? "Sửa mục tiêu" : "Mục tiêu mới"}>
        <GoalForm initialData={editingGoal} onSubmit={async (data) => {
            const goal = { ...data, id: editingGoal?.id || Math.random().toString(36).substr(2, 9), createdAt: editingGoal?.createdAt || new Date().toISOString() } as Goal;
            await mockApi.saveGoal(goal);
            setState(prev => ({
                ...prev,
                goals: editingGoal?.id ? prev.goals.map(g => g.id === goal.id ? goal : g) : [...prev.goals, goal]
            }));
            setGoalModalOpen(false);
        }} onDelete={async (id) => {
            await mockApi.deleteGoal(id);
            setState(prev => ({ ...prev, goals: prev.goals.filter(g => g.id !== id) }));
            setGoalModalOpen(false);
        }} />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)} title="Xác nhận xóa">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="size-16 rounded-full bg-red-100 flex items-center justify-center text-red-500 mb-2">
            <span className="material-symbols-outlined text-4xl">warning</span>
          </div>
          <p className="text-orange-900 dark:text-orange-50 font-bold">Bạn có chắc chắn muốn xóa không? Hành động này không thể hoàn tác.</p>
          <div className="flex gap-3 w-full mt-4">
            <button onClick={() => setDeleteConfirmOpen(false)} className="flex-1 py-3 border border-orange-100 dark:border-border-dark rounded-xl font-bold text-orange-400">Hủy bỏ</button>
            <button onClick={executeDelete} className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold">Xóa vĩnh viễn</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default App;