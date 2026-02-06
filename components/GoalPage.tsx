import React from 'react';
import { Goal } from '../types';

interface GoalPageProps {
  goals: Goal[];
  onAdd: () => void;
  onEdit: (goal: Goal) => void;
}

const GoalPage: React.FC<GoalPageProps> = ({ goals, onAdd, onEdit }) => {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-orange-900 dark:text-orange-50">
            Tầm nhìn chiến lược
          </h2>
          <p className="text-sm text-orange-400 font-medium">
            Xây dựng tương lai từng bước một
          </p>
        </div>

        <button
          onClick={onAdd}
          className="gold-gradient text-white px-6 py-2.5 rounded-xl font-bold shadow-lg flex items-center gap-2"
        >
          <span className="material-symbols-outlined">rocket_launch</span>
          Thiết lập mục tiêu
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6">
        {goals.length === 0 && (
          <div className="bg-white dark:bg-card-dark rounded-3xl p-12 text-center border-2 border-dashed border-orange-100 dark:border-border-dark">
            <span className="material-symbols-outlined text-6xl text-orange-100 mb-4">
              emoji_events
            </span>
            <p className="text-orange-800 dark:text-orange-200 font-bold italic">
              "Kẻ không có mục tiêu giống như con tàu không có la bàn."
            </p>
            <p className="text-orange-400 text-sm mt-2">
              Bắt đầu bằng cách tạo mục tiêu đầu tiên của bạn!
            </p>
          </div>
        )}

        {goals.map(goal => {
          const completedMilestones = goal.milestones.filter(m => m.completed).length;
          const totalMilestones = goal.milestones.length;
          const progress =
            totalMilestones > 0
              ? Math.round((completedMilestones / totalMilestones) * 100)
              : 0;

          return (
            <div
              key={goal.id}
              onClick={() => onEdit(goal)}
              className={`bg-white dark:bg-card-dark rounded-3xl border overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer
                ${goal.completed
                  ? 'border-primary/40 ring-1 ring-primary/20'
                  : 'border-orange-100 dark:border-border-dark'}
              `}
            >
              <div className="flex flex-col md:flex-row">
                {/* Left */}
                <div className="w-full md:w-1/3 bg-orange-50/50 dark:bg-border-dark/30 p-8 flex flex-col justify-center border-b md:border-b-0 md:border-r border-orange-100 dark:border-border-dark">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-black bg-primary/10 text-primary px-3 py-1 rounded-full">
                      {goal.term}
                    </span>

                    {goal.completed && (
                      <span className="text-[10px] font-black bg-green-100 text-green-700 px-2 py-1 rounded-full">
                        HOÀN THÀNH
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-xl font-black mb-2 ${
                      goal.completed
                        ? 'line-through text-orange-400'
                        : 'text-orange-900 dark:text-orange-50'
                    }`}
                  >
                    {goal.title}
                  </h3>

                  <p className="text-xs text-orange-400 line-clamp-2">
                    {goal.description || 'Không có mô tả cho mục tiêu này.'}
                  </p>
                </div>

                {/* Right */}
                <div className="flex-1 p-8">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <h4 className="text-xs font-black text-orange-400 uppercase tracking-widest mb-1">
                        Cột mốc quan trọng
                      </h4>
                      <p className="text-sm font-bold text-orange-800 dark:text-orange-200">
                        {completedMilestones} / {totalMilestones} hoàn thành
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-2xl font-black text-primary">
                        {progress}%
                      </span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="h-3 w-full bg-orange-50 dark:bg-border-dark rounded-full overflow-hidden mb-8">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Milestones */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {goal.milestones.slice(0, 4).map(ms => (
                      <div
                        key={ms.id}
                        className={`p-3 rounded-2xl border flex items-center gap-2
                          ${
                            ms.completed
                              ? 'bg-orange-50 border-primary/20 text-primary'
                              : 'bg-transparent border-orange-50 text-orange-400'
                          }
                        `}
                      >
                        <span className="material-symbols-outlined text-sm font-bold">
                          {ms.completed ? 'check_circle' : 'circle'}
                        </span>
                        <span className="text-[10px] font-bold truncate">
                          {ms.title}
                        </span>
                      </div>
                    ))}

                    {goal.milestones.length === 0 && (
                      <p className="col-span-4 text-xs italic text-orange-300">
                        Chưa có cột mốc nào được thêm.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GoalPage;
