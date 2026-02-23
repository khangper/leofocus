
// import React from 'react';
// import { Habit, Category } from '../types';

// interface HabitPageProps {
//   habits: Habit[];
//   onToggle: (id: string) => void;
//   onEdit: (habit: Habit) => void;
//   onAdd: () => void;
// }



// const HabitPage: React.FC<HabitPageProps> = ({ habits, onToggle, onEdit, onAdd }) => {
//   return (
//     <div className="flex flex-col gap-8">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-black text-orange-900 dark:text-orange-50">Kỷ luật tự thân</h2>
//         <button onClick={onAdd} className="gold-gradient text-white px-6 py-2.5 rounded-xl font-bold shadow-lg flex items-center gap-2">
//           <span className="material-symbols-outlined">add</span> Thêm thói quen mới
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {habits.map(habit => (
//           <div key={habit.id} className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-orange-100 dark:border-border-dark shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
//             <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
//                <button onClick={() => onEdit(habit)} className="p-2 bg-orange-50 dark:bg-border-dark rounded-lg text-primary hover:bg-orange-100">
//                 <span className="material-symbols-outlined text-sm">edit</span>
//                </button>
//             </div>
            
//             <div className="flex justify-between items-start mb-4">
//               <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
//                 <span className="material-symbols-outlined font-bold">
//                   {habit.category === Category.HEALTH ? 'fitness_center' : habit.category === Category.STUDY ? 'menu_book' : 'bolt'}
//                 </span>
//               </div>
//               <div className="text-right">
//                 <span className="text-[10px] font-black uppercase tracking-widest text-orange-400">{habit.category}</span>
//                 <p className="text-2xl font-black text-primary leading-none mt-1">{habit.streak}</p>
//                 <p className="text-[9px] font-bold text-orange-400">NGÀY LIÊN TIẾP</p>
//               </div>
//             </div>

//             <h4 className="text-lg font-black text-orange-900 dark:text-orange-50 mb-4">{habit.title}</h4>
            
//             <div className="flex items-center gap-4">
//               <button 
//                 onClick={() => onToggle(habit.id)}
//                 className={`flex-1 py-3 rounded-2xl font-black text-xs transition-all ${habit.completedToday ? 'bg-orange-100 dark:bg-border-dark text-orange-400' : 'gold-gradient text-white shadow-lg'}`}
//               >
//                 {habit.completedToday ? 'ĐÃ HOÀN THÀNH' : 'HOÀN THÀNH NGAY'}
//               </button>
//             </div>
            
//             <div className="mt-6">
//               <div className="flex justify-between text-[10px] font-bold text-orange-400 mb-2 uppercase tracking-tighter">
//                 <span>Tiến độ tuần này</span>
//                 <span>{Math.round((habit.streak % 7 / 7) * 100)}%</span>
//               </div>
//               <div className="h-1.5 w-full bg-orange-50 dark:bg-border-dark rounded-full overflow-hidden">
//                 <div className="h-full bg-primary" style={{ width: `${(habit.streak % 7 / 7) * 100}%` }}></div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default HabitPage;
import React from 'react';
import { Habit, Category } from '../types';

interface HabitPageProps {
  habits: Habit[];
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onAdd: () => void;
}

const HabitPage: React.FC<HabitPageProps> = ({
  habits,
  onToggle,
  onEdit,
  onAdd
}) => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-orange-900 dark:text-orange-50">
          Kỷ luật tự thân
        </h2>
        <button
          onClick={onAdd}
          className="gold-gradient text-white px-6 py-2.5 rounded-xl font-bold shadow-lg flex items-center gap-2"
        >
          <span className="material-symbols-outlined">add</span>
          Thêm thói quen mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.map(habit => (
          <div
            key={habit.id}
            className="bg-white dark:bg-card-dark p-6 rounded-3xl border border-orange-100 dark:border-border-dark shadow-sm hover:shadow-md transition-shadow relative group"
          >
            {/* Edit */}
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEdit(habit)}
                className="p-2 bg-orange-50 dark:bg-border-dark rounded-lg text-primary"
              >
                <span className="material-symbols-outlined text-sm">
                  edit
                </span>
              </button>
            </div>

            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined font-bold">
                  {habit.category === Category.HEALTH
                    ? 'fitness_center'
                    : habit.category === Category.STUDY
                    ? 'menu_book'
                    : 'bolt'}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-400">
                  {habit.category}
                </span>
                <p className="text-2xl font-black text-primary leading-none mt-1">
                  {habit.streak}
                </p>
                <p className="text-[9px] font-bold text-orange-400">
                  NGÀY LIÊN TIẾP
                </p>
              </div>
            </div>

            {/* Title */}
            <h4 className="text-lg font-black text-orange-900 dark:text-orange-50 mb-4">
              {habit.title}
            </h4>

            {/* Action */}
            <button
              onClick={() => onToggle(habit.id)}
              disabled={habit.completedToday}
              className={`w-full py-3 rounded-2xl font-black text-xs transition-all
                ${
                  habit.completedToday
                    ? 'bg-orange-100 dark:bg-border-dark text-orange-400'
                    : 'gold-gradient text-white shadow-lg'
                }`}
            >
              {habit.completedToday ? 'ĐÃ HOÀN THÀNH' : 'HOÀN THÀNH NGAY'}
            </button>

            {/* Progress */}
            <div className="mt-6">
              <div className="flex justify-between text-[10px] font-bold text-orange-400 mb-2 uppercase">
                <span>Tiến độ tuần này</span>
                <span>{Math.round(((habit.streak % 7) / 7) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full bg-orange-50 dark:bg-border-dark rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary"
                  style={{
                    width: `${((habit.streak % 7) / 7) * 100}%`
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HabitPage;