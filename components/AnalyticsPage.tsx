import React, { useMemo } from 'react';
import { AppState } from '../types';

interface AnalyticsPageProps {
  state: AppState;
}

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ state }) => {
  /**
   * ============================
   * 1. HOẠT ĐỘNG TRONG TUẦN
   * ============================
   */
  const activitiesThisWeek = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    return state.activities.filter(a => new Date(a.date) >= startOfWeek);
  }, [state.activities]);

  /**
   * ============================
   * 2. CHUỖI DÀI NHẤT
   * ============================
   */
  const longestStreak = useMemo(() => {
    return Math.max(0, ...state.habits.map(h => h.streak));
  }, [state.habits]);

  /**
   * ============================
   * 3. ĐIỂM TẬP TRUNG (0–10)
   * ============================
   */
  const focusScore = useMemo(() => {
    const completedActivities = state.activities.filter(a => a.completed).length;
    const completedHabits = state.habits.filter(h => h.completedToday).length;

    const rawScore = completedActivities * 0.5 + completedHabits;
    return Math.min(10, Math.round(rawScore * 10) / 10);
  }, [state.activities, state.habits]);

  /**
   * ============================
   * 4. CÂN BẰNG CUỘC SỐNG (THEO CATEGORY)
   * ============================
   */
  const lifeBalance = useMemo(() => {
    const stats: Record<string, number> = {};

    state.activities.forEach(a => {
      stats[a.category] = (stats[a.category] || 0) + 1;
    });

    const total = state.activities.length || 1;

    return Object.entries(stats).map(([category, count]) => ({
      category,
      percent: Math.round((count / total) * 100)
    }));
  }, [state.activities]);

  /**
   * ============================
   * 5. TIẾN ĐỘ MỤC TIÊU
   * ============================
   */
const goalProgress = state.goals.map(goal =>
  goal.completed ? 100 : 0
);


  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-2xl font-black text-orange-900 dark:text-orange-50">
        Báo cáo hiệu suất
      </h2>

      {/* ===== SUMMARY CARDS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-orange-100 dark:border-border-dark shadow-sm">
          <p className="text-xs font-black text-orange-400 uppercase mb-2">
            Hoạt động tuần này
          </p>
          <p className="text-3xl font-black text-primary">
            {activitiesThisWeek.length}
          </p>
        </div>

        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-orange-100 dark:border-border-dark shadow-sm">
          <p className="text-xs font-black text-orange-400 uppercase mb-2">
            Thói quen đang duy trì
          </p>
          <p className="text-3xl font-black text-amber-500">
            {state.habits.length}
          </p>
        </div>

        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-orange-100 dark:border-border-dark shadow-sm">
          <p className="text-xs font-black text-orange-400 uppercase mb-2">
            Chuỗi dài nhất
          </p>
          <p className="text-3xl font-black text-yellow-500">
            {longestStreak} ngày
          </p>
        </div>

        <div className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-orange-100 dark:border-border-dark shadow-sm">
          <p className="text-xs font-black text-orange-400 uppercase mb-2">
            Điểm tập trung
          </p>
          <p className="text-3xl font-black text-orange-600">
            {focusScore}/10
          </p>
        </div>
      </div>

      {/* ===== DETAIL SECTIONS ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LIFE BALANCE */}
        <div className="bg-white dark:bg-card-dark p-8 rounded-3xl border border-orange-100 dark:border-border-dark">
          <h3 className="text-lg font-black text-orange-900 dark:text-orange-50 mb-6">
            Cân bằng cuộc sống
          </h3>

          <div className="flex flex-col gap-4">
            {lifeBalance.length === 0 && (
              <p className="text-sm text-orange-400 italic">
                Chưa có dữ liệu hoạt động
              </p>
            )}

            {lifeBalance.map(item => (
              <div key={item.category}>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-orange-800 dark:text-orange-200">
                    {item.category}
                  </span>
                  <span className="text-primary">
                    {item.percent}%
                  </span>
                </div>

                <div className="h-2 w-full bg-orange-50 dark:bg-border-dark rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      
{/* ===== GOAL PROGRESS ===== */}
<div className="bg-white dark:bg-card-dark p-8 rounded-3xl border border-orange-100 dark:border-border-dark">
  <h3 className="text-lg font-black text-orange-900 dark:text-orange-50 mb-6">
    Mức độ hoàn thành mục tiêu
  </h3>

  {state.goals.length === 0 && (
    <p className="text-sm text-orange-400 italic">
      Chưa có mục tiêu nào
    </p>
  )}

  <div className="flex flex-col gap-4">
    {state.goals.map((goal, i) => {
      const progress = goalProgress[i] ?? 0;

      return (
        <div
          key={goal.id}
          className="p-4 rounded-2xl border border-orange-100 dark:border-border-dark 
                     bg-orange-50/60 dark:bg-border-dark transition hover:shadow-sm"
        >
          {/* HEADER */}
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-black text-orange-900 dark:text-orange-50">
              {goal.title || `Mục tiêu ${i + 1}`}
            </span>
            <span className="text-xs font-black text-primary">
              {progress}%
            </span>
          </div>

          {/* PROGRESS BAR */}
          <div className="h-2 w-full bg-orange-100 dark:bg-card-dark rounded-full overflow-hidden">
            <div
              className="h-full gold-gradient transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      );
    })}
  </div>
</div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
