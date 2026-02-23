import React, { useState } from 'react';
import { Activity } from '../types';
import { COLORS, DAYS_VN } from '../constants';

/* ===== Priority style ===== */
const PRIORITY_STYLE: Record<1 | 2 | 3, { dot: string; border: string }> = {
  1: { dot: 'bg-green-500', border: 'border-green-400' },
  2: { dot: 'bg-yellow-500', border: 'border-yellow-400' },
  3: { dot: 'bg-red-500', border: 'border-red-500' },
};

/* ===== Helper ===== */
const toDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;

const getWeekStart = (date: Date) => {
  const d = new Date(date);
  const day = d.getDay() === 0 ? 7 : d.getDay();
  d.setDate(d.getDate() - day + 1);
  d.setHours(0, 0, 0, 0);
  return d;
};

const getWeekStartMonday = (date: Date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day; 
  // Nếu CN → lùi 6 ngày
  // Nếu Thứ 2 → diff = 0
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
};
const addMinutes = (time: string, minutes: number) => {
  const [h, m] = time.split(':').map(Number);
  const total = h * 60 + m + minutes;
  const nh = Math.floor(total / 60);
  const nm = total % 60;
  return `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
};

const diffMinutes = (start: string, end: string) => {
  const [h1, m1] = start.split(':').map(Number);
  const [h2, m2] = end.split(':').map(Number);
  return h2 * 60 + m2 - (h1 * 60 + m1);
};

interface ScheduleViewProps {
  activities: Activity[];
  currentWeekDate: Date;
  onChangeWeek: (date: Date) => void;
  onEditActivity: (activity: Activity) => void;
  onAddAtTime: (date: string, time: string) => void;
  onDeleteActivity: (id: string) => void;
}

const ScheduleView: React.FC<ScheduleViewProps> = ({
  activities,
  currentWeekDate,
  onEditActivity,
  onAddAtTime,
  onDeleteActivity,
}) => {
  const hours = [
    '06:00','07:00','08:00','09:00','10:00','11:00',
    '12:00','13:00','14:00','15:00','16:00','17:00',
    '18:00','19:00','20:00','21:00','22:00','23:00',
  ];

  const [isDragging, setIsDragging] = useState(false);
  const [pendingActivity, setPendingActivity] = useState<Activity | null>(null);
  const [dropTarget, setDropTarget] = useState<{ date: string; time: string } | null>(null);

  /* ===== Helpers ===== */
  const getTop = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return (h - 6) * 80 + (m / 60) * 80;
  };

  const getHeight = (start: string, end: string) => {
    const [h1, m1] = start.split(':').map(Number);
    const [h2, m2] = end.split(':').map(Number);
    return Math.max(((h2 - h1) * 60 + (m2 - m1)) * (80 / 60), 40);
  };

  /* ===== Drag handlers ===== */
  const handleDragStart = (e: React.DragEvent, activity: Activity) => {
    e.dataTransfer.setData('activityId', activity.id);
    setPendingActivity(activity);
    setIsDragging(true);
  };
const handleDragEnd = () => {
  setIsDragging(false);
};
const handleDropTrash = (e: React.DragEvent) => {
  e.preventDefault();
  const id = e.dataTransfer.getData('activityId');
  if (id) onDeleteActivity(id);

  setIsDragging(false);
  setPendingActivity(null);
  setDropTarget(null);
};

  /* ===== Confirm Move/Copy ===== */
  const handleConfirm = (mode: 'move' | 'copy') => {
    if (!pendingActivity || !dropTarget) return;

    const duration = diffMinutes(pendingActivity.startTime, pendingActivity.endTime);
    const newStart = dropTarget.time;
    const newEnd = addMinutes(dropTarget.time, duration);

    if (mode === 'move') {
      onEditActivity({
        ...pendingActivity,
        date: dropTarget.date,
        startTime: newStart,
        endTime: newEnd,
      });
    } else if (mode === 'copy') {
      onEditActivity({
        ...pendingActivity,
        id: crypto.randomUUID(),
        date: dropTarget.date,
        startTime: newStart,
        endTime: newEnd,
        completed: false,
      });
    }

    setIsDragging(false);
setPendingActivity(null);
setDropTarget(null);
  };

  return (
    <div className="relative flex flex-col flex-1 min-h-[800px]">
      <div className="flex flex-1 bg-white dark:bg-card-dark rounded-3xl shadow-xl border border-orange-100 dark:border-border-dark overflow-hidden relative">

        {/* ===== Timeline ===== */}
        <div className="w-20 border-r border-orange-50 dark:border-border-dark flex flex-col pt-20 bg-orange-50/20 dark:bg-transparent sticky left-0 z-10">
          {hours.map((h) => (
            <div key={h} className="h-20 flex items-start justify-center text-[10px] text-orange-400 font-black pt-1">
              {h}
            </div>
          ))}
        </div>

        {/* ===== Days Grid ===== */}
        <div className="flex-1 grid grid-cols-7 relative overflow-x-auto min-w-[800px]">
          {DAYS_VN.map((day, dayIndex) => {
const weekStart = getWeekStartMonday(currentWeekDate);

const targetDate = new Date(weekStart);
targetDate.setDate(weekStart.getDate() + dayIndex);
            const dateStr = toDateKey(targetDate);

            const today = new Date();
            const isToday =
              targetDate.getDate() === today.getDate() &&
              targetDate.getMonth() === today.getMonth() &&
              targetDate.getFullYear() === today.getFullYear();

            return (
              <div
                key={day}
                className={`border-r border-orange-50 dark:border-border-dark flex flex-col pt-4 relative transition-all ${
                  isToday
                    ? 'bg-orange-50/30 dark:bg-orange-900/10 ring-2 ring-primary/70'
                    : ''
                }`}
              >
                {/* Header day */}
                <div className="text-center mb-6">
                  <span
                    className={`text-[10px] font-black block uppercase ${
                      isToday ? 'text-primary' : 'text-orange-400'
                    }`}
                  >
                    {isToday ? 'Hôm nay' : day}
                  </span>
                  <span
                    className={`text-lg font-black ${
                      isToday
                        ? 'text-primary drop-shadow-sm'
                        : 'text-orange-900 dark:text-orange-50'
                    }`}
                  >
                    {targetDate.getDate()}
                  </span>
                </div>

                <div className="flex-1 relative">
                  {hours.map((h) => (
                    <div
                      key={h}
                      className="h-20 border-b border-orange-50/50 dark:border-border-dark/30 cursor-crosshair hover:bg-orange-50/40 dark:hover:bg-primary/5 transition-all"
                      onClick={() => onAddAtTime(dateStr, h)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (!pendingActivity) return;
                        setDropTarget({ date: dateStr, time: h });
                      }}
                    />
                  ))}

                  {/* Activities */}
                  {activities
                    .filter((a) => a.date === dateStr)
                    .map((activity) => (
                      <div
                        key={activity.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, activity)}
                        onDragEnd={handleDragEnd}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditActivity(activity);
                        }}
                        style={{
                          top: getTop(activity.startTime),
                          height: getHeight(activity.startTime, activity.endTime),
                        }}
                        className={`absolute left-1 right-1 border-l-4 rounded-xl p-2 cursor-grab shadow-sm transition-all hover:scale-[1.02] hover:z-20 ${COLORS[activity.category]} ${PRIORITY_STYLE[activity.priority as 1 | 2 | 3].border} ${
                          activity.completed ? 'opacity-50 grayscale' : ''
                        }`}
                      >
                        <div className="flex justify-between h-full">
                          <div className="flex items-start gap-2 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full mt-1 ${
                                PRIORITY_STYLE[activity.priority as 1 | 2 | 3].dot
                              }`}
                              title={`Priority ${activity.priority}`}
                            />
                            <div className="flex flex-col min-w-0">
                              <span className="text-[8px] font-black uppercase opacity-70 truncate">
                                {activity.category}
                              </span>
                              <span
                                className={`text-[11px] font-black truncate ${
                                  activity.completed ? 'line-through opacity-60' : ''
                                }`}
                              >
                                {activity.title}
                              </span>
                              <span className="text-[8px] opacity-60">
                                {activity.startTime} - {activity.endTime}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`material-symbols-outlined text-[14px] ${
                              activity.completed ? 'text-green-600' : 'text-gray-400'
                            }`}
                          >
                            {activity.completed ? 'check_circle' : 'radio_button_unchecked'}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===== Confirm Modal ===== */}
      {pendingActivity && dropTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-80 shadow-2xl">
            <h3 className="font-black text-center mb-4">
              Bạn muốn làm gì với lịch này?
            </h3>
            <button
              className="w-full mb-3 py-2 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600"
              onClick={() => handleConfirm('move')}
            >
              🔁 Di chuyển
            </button>
            <button
              className="w-full py-2 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600"
              onClick={() => handleConfirm('copy')}
            >
              ➕ Sao chép
            </button>
          </div>
        </div>
      )}

      {/* ===== Trash Bin ===== */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropTrash}
        className={`fixed bottom-8 right-8 z-[60] size-20 rounded-full flex flex-col items-center justify-center transition-all ${
          isDragging ? 'scale-110 opacity-100' : 'scale-50 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-red-500 text-white size-16 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
          <span className="material-symbols-outlined text-3xl">delete_sweep</span>
        </div>
        <span className="text-[10px] font-black text-red-500 mt-2">Kéo vào để xóa</span>
      </div>
    </div>
  );
};

export default ScheduleView;