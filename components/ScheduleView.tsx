// import React, { useState } from 'react';
// import { Activity } from '../types';
// import { COLORS, DAYS_VN } from '../constants';

// interface ScheduleViewProps {
//   activities: Activity[];
//   currentWeekDate: Date;
//   onChangeWeek: (date: Date) => void; // để sẵn, nếu sau này muốn dùng
//   onEditActivity: (activity: Activity) => void;
//   onAddAtTime: (date: string, time: string) => void;
//   onDeleteActivity: (id: string) => void;
// }

// const ScheduleView: React.FC<ScheduleViewProps> = ({
//   activities,
//   currentWeekDate,
//   onEditActivity,
//   onAddAtTime,
//   onDeleteActivity
// }) => {
//   // Timeline từ 6h → 23h
//   const hours = [
//     '06:00','07:00','08:00','09:00','10:00','11:00',
//     '12:00','13:00','14:00','15:00','16:00','17:00',
//     '18:00','19:00','20:00','21:00','22:00','23:00'
//   ];

//   const [isDragging, setIsDragging] = useState(false);
//   const [draggedId, setDraggedId] = useState<string | null>(null);

//   const getTop = (time: string) => {
//     const [h, m] = time.split(':').map(Number);
//     const startHour = 6;
//     return (h - startHour) * 80 + (m / 60) * 80;
//   };

//   const getHeight = (start: string, end: string) => {
//     const [h1, m1] = start.split(':').map(Number);
//     const [h2, m2] = end.split(':').map(Number);
//     return Math.max(((h2 - h1) * 60 + (m2 - m1)) * (80 / 60), 40);
//   };

//   const handleDragStart = (e: React.DragEvent, id: string) => {
//     e.dataTransfer.setData('activityId', id);
//     setDraggedId(id);
//     setIsDragging(true);
//   };

//   const handleDragEnd = () => {
//     setIsDragging(false);
//     setDraggedId(null);
//   };

//   const handleDropTrash = (e: React.DragEvent) => {
//     e.preventDefault();
//     const id = e.dataTransfer.getData('activityId');
//     if (id) onDeleteActivity(id);
//     setIsDragging(false);
//   };

//   return (
//     <div className="relative flex flex-col flex-1 min-h-[800px]">
//       <div className="flex flex-1 bg-white dark:bg-card-dark rounded-3xl shadow-xl border border-orange-100 dark:border-border-dark overflow-hidden relative">

//         {/* Timeline */}
//         <div className="w-20 border-r border-orange-50 dark:border-border-dark flex flex-col pt-20 bg-orange-50/20 dark:bg-transparent sticky left-0 z-10">
//           {hours.map(h => (
//             <div key={h} className="h-20 flex items-start justify-center text-[10px] text-orange-400 font-black pt-1">
//               {h}
//             </div>
//           ))}
//         </div>

//         {/* Days */}
//         <div className="flex-1 grid grid-cols-7 relative overflow-x-auto min-w-[800px]">
//           {DAYS_VN.map((day, dayIndex) => {
//             const base = new Date(currentWeekDate);
//             const weekday = base.getDay() === 0 ? 7 : base.getDay();
//             const diff = dayIndex + 1 - weekday;

//             const targetDate = new Date(base);
//             targetDate.setDate(base.getDate() + diff);

//             const dateStr = targetDate.toLocaleDateString('en-CA');

//             const isToday = diff === 0;

//             return (
//               <div
//                 key={day}
//                 className={`border-r border-orange-50 dark:border-border-dark flex flex-col pt-4 relative ${
//                   isToday ? 'bg-orange-50/10 dark:bg-orange-900/5' : ''
//                 }`}
//               >
//                 <div className="text-center mb-6">
//                   <span className={`text-[10px] font-black block uppercase ${isToday ? 'text-primary' : 'text-orange-400'}`}>
//                     {day}
//                   </span>
//                   <span className={`text-lg font-black ${isToday ? 'text-primary' : 'text-orange-900 dark:text-orange-50'}`}>
//                     {targetDate.getDate()}
//                   </span>
//                 </div>

//                 <div className="flex-1 relative">
//                   {hours.map(h => (
//                     <div
//                       key={h}
//                       className="h-20 border-b border-orange-50/50 dark:border-border-dark/30 cursor-crosshair hover:bg-orange-50/30 dark:hover:bg-primary/5"
//                       onClick={() => onAddAtTime(dateStr, h)}
//                     />
//                   ))}

//                   {activities
//                     .filter(a => a.date === dateStr)
//                     .map(activity => (
//                       <div
//                         key={activity.id}
//                         draggable
//                         onDragStart={(e) => handleDragStart(e, activity.id)}
//                         onDragEnd={handleDragEnd}
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           onEditActivity(activity);
//                         }}
//                         style={{
//                           top: `${getTop(activity.startTime)}px`,
//                           height: `${getHeight(activity.startTime, activity.endTime)}px`,
//                         }}
//                         className={`absolute left-1 right-1 border-l-4 rounded-xl p-2 cursor-grab shadow-sm transition-all hover:scale-[1.02] hover:z-20 ${COLORS[activity.category]} ${activity.completed ? 'opacity-50 grayscale' : ''}`}
//                       >
//                         <div className="flex justify-between h-full">
//                           <div className="flex flex-col min-w-0">
//                             <span className="text-[8px] font-black uppercase opacity-70 truncate">
//                               {activity.category}
//                             </span>
//                             <span className={`text-[11px] font-black truncate ${activity.completed ? 'line-through opacity-60' : ''}`}>
//                               {activity.title}
//                             </span>
//                             <span className="text-[8px] opacity-60">
//                               {activity.startTime} - {activity.endTime}
//                             </span>
//                           </div>

//                           <span className={`material-symbols-outlined text-[14px] ${activity.completed ? 'text-green-600' : 'text-gray-400'}`}>
//                             {activity.completed ? 'check_circle' : 'radio_button_unchecked'}
//                           </span>
//                         </div>
//                       </div>
//                     ))}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Trash */}
//       <div
//         onDragOver={(e) => e.preventDefault()}
//         onDrop={handleDropTrash}
//         className={`fixed bottom-8 right-8 z-[60] size-20 rounded-full flex flex-col items-center justify-center transition-all ${
//           isDragging ? 'scale-110 opacity-100' : 'scale-50 opacity-0 pointer-events-none'
//         }`}
//       >
//         <div className="bg-red-500 text-white size-16 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
//           <span className="material-symbols-outlined text-3xl">delete_sweep</span>
//         </div>
//         <span className="text-[10px] font-black text-red-500 mt-2">Kéo vào để xóa</span>
//       </div>
//     </div>
//   );
// };

// export default ScheduleView;

import React, { useState } from 'react';
import { Activity } from '../types';
import { COLORS, DAYS_VN } from '../constants';

interface ScheduleViewProps {
  activities: Activity[];
  currentWeekDate: Date;
  onChangeWeek: (date: Date) => void;
  onEditActivity: (activity: Activity) => void;
  onAddAtTime: (date: string, time: string) => void;
  onDeleteActivity: (id: string) => void;
}

/* ===== Priority style ===== */
const PRIORITY_STYLE: Record<
  1 | 2 | 3,
  { dot: string; border: string }
> = {
  1: { dot: 'bg-green-500', border: 'border-green-400' },
  2: { dot: 'bg-yellow-500', border: 'border-yellow-400' },
  3: { dot: 'bg-red-500', border: 'border-red-500' },
};

/* ===== Helper format date local ===== */
const toDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;

const ScheduleView: React.FC<ScheduleViewProps> = ({
  activities,
  currentWeekDate,
  onEditActivity,
  onAddAtTime,
  onDeleteActivity,
}) => {
  const hours = [
    '06:00',
    '07:00',
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
    '23:00',
  ];

  const [isDragging, setIsDragging] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const getTop = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return (h - 6) * 80 + (m / 60) * 80;
  };

  const getHeight = (start: string, end: string) => {
    const [h1, m1] = start.split(':').map(Number);
    const [h2, m2] = end.split(':').map(Number);
    return Math.max(((h2 - h1) * 60 + (m2 - m1)) * (80 / 60), 40);
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('activityId', id);
    setDraggedId(id);
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setDraggedId(null);
  };

  const handleDropTrash = (e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('activityId');
    if (id) onDeleteActivity(id);
    setIsDragging(false);
  };

  return (
    <div className="relative flex flex-col flex-1 min-h-[800px]">
      <div className="flex flex-1 bg-white dark:bg-card-dark rounded-3xl shadow-xl border border-orange-100 dark:border-border-dark overflow-hidden relative">

        {/* ===== Timeline ===== */}
        <div className="w-20 border-r border-orange-50 dark:border-border-dark flex flex-col pt-20 bg-orange-50/20 dark:bg-transparent sticky left-0 z-10">
          {hours.map((h) => (
            <div
              key={h}
              className="h-20 flex items-start justify-center text-[10px] text-orange-400 font-black pt-1"
            >
              {h}
            </div>
          ))}
        </div>

        {/* ===== Days Grid ===== */}
        <div className="flex-1 grid grid-cols-7 relative overflow-x-auto min-w-[800px]">
          {DAYS_VN.map((day, dayIndex) => {
            const base = new Date(currentWeekDate);
            const weekday = base.getDay() === 0 ? 7 : base.getDay();
            const diff = dayIndex + 1 - weekday;

            const targetDate = new Date(base);
            targetDate.setDate(base.getDate() + diff);

            const dateStr = toDateKey(targetDate);
            const isToday = diff === 0;

            return (
              <div
                key={day}
                className={`border-r border-orange-50 dark:border-border-dark flex flex-col pt-4 relative ${
                  isToday ? 'bg-orange-50/10 dark:bg-orange-900/5' : ''
                }`}
              >
                {/* Header day */}
                <div className="text-center mb-6">
                  <span
                    className={`text-[10px] font-black block uppercase ${
                      isToday ? 'text-primary' : 'text-orange-400'
                    }`}
                  >
                    {day}
                  </span>

                  <span
                    className={`text-lg font-black ${
                      isToday
                        ? 'text-primary'
                        : 'text-orange-900 dark:text-orange-50'
                    }`}
                  >
                    {targetDate.getDate()}
                  </span>
                </div>

                <div className="flex-1 relative">
                  {/* Click slots */}
                  {hours.map((h) => (
                    <div
                      key={h}
                      className="h-20 border-b border-orange-50/50 dark:border-border-dark/30 cursor-crosshair hover:bg-orange-50/30 dark:hover:bg-primary/5"
                      onClick={() => onAddAtTime(dateStr, h)}
                    />
                  ))}

                  {/* Activities */}
                  {activities
                    .filter((a) => a.date === dateStr)
                    .map((activity) => (
                      <div
                        key={activity.id}
                        draggable
                        onDragStart={(e) =>
                          handleDragStart(e, activity.id)
                        }
                        onDragEnd={handleDragEnd}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditActivity(activity);
                        }}
                        style={{
                          top: `${getTop(activity.startTime)}px`,
                          height: `${getHeight(
                            activity.startTime,
                            activity.endTime
                          )}px`,
                        }}
                        className={`
                          absolute left-1 right-1 border-l-4 rounded-xl p-2
                          cursor-grab shadow-sm transition-all
                          hover:scale-[1.02] hover:z-20
                          ${COLORS[activity.category]}
                          ${PRIORITY_STYLE[
                            activity.priority as 1 | 2 | 3
                          ].border}
                          ${
                            activity.completed
                              ? 'opacity-50 grayscale'
                              : ''
                          }
                        `}
                      >
                        <div className="flex justify-between h-full">
                          {/* LEFT CONTENT */}
                          <div className="flex items-start gap-2 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full mt-1 ${
                                PRIORITY_STYLE[
                                  activity.priority as 1 | 2 | 3
                                ].dot
                              }`}
                              title={`Priority ${activity.priority}`}
                            />

                            <div className="flex flex-col min-w-0">
                              <span className="text-[8px] font-black uppercase opacity-70 truncate">
                                {activity.category}
                              </span>

                              <span
                                className={`text-[11px] font-black truncate ${
                                  activity.completed
                                    ? 'line-through opacity-60'
                                    : ''
                                }`}
                              >
                                {activity.title}
                              </span>

                              <span className="text-[8px] opacity-60">
                                {activity.startTime} -{' '}
                                {activity.endTime}
                              </span>
                            </div>
                          </div>

                          {/* STATUS ICON */}
                          <span
                            className={`material-symbols-outlined text-[14px] ${
                              activity.completed
                                ? 'text-green-600'
                                : 'text-gray-400'
                            }`}
                          >
                            {activity.completed
                              ? 'check_circle'
                              : 'radio_button_unchecked'}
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

      {/* ===== Trash Bin ===== */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropTrash}
        className={`fixed bottom-8 right-8 z-[60] size-20 rounded-full flex flex-col items-center justify-center transition-all ${
          isDragging
            ? 'scale-110 opacity-100'
            : 'scale-50 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-red-500 text-white size-16 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
          <span className="material-symbols-outlined text-3xl">
            delete_sweep
          </span>
        </div>

        <span className="text-[10px] font-black text-red-500 mt-2">
          Kéo vào để xóa
        </span>
      </div>
    </div>
  );
};

export default ScheduleView;
