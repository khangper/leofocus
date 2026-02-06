
// import React, { useState, useEffect } from 'react';
// import { Category, Activity, Habit, Goal, GoalTerm } from '../types';

// interface ModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   title: string;
//   children: React.ReactNode;
// }

// const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
//       <div className="bg-white dark:bg-card-dark w-full max-w-md rounded-3xl shadow-2xl border border-orange-100 dark:border-border-dark overflow-hidden">
//         <div className="p-6 border-b border-orange-50 dark:border-border-dark flex justify-between items-center">
//           <h3 className="text-xl font-black text-orange-900 dark:text-orange-50">{title}</h3>
//           <button onClick={onClose} className="text-orange-400 hover:text-primary transition-colors">
//             <span className="material-symbols-outlined font-bold">close</span>
//           </button>
//         </div>
//         <div className="p-6">{children}</div>
//       </div>
//     </div>
//   );
// };

// export const ActivityForm: React.FC<{ 
//   initialData?: Activity, 
//   onSubmit: (data: Partial<Activity>) => void,
//   onDelete?: (id: string) => void
// }> = ({ initialData, onSubmit, onDelete }) => {
//   const [formData, setFormData] = useState<Partial<Activity>>(initialData || {
//     title: '',
//     category: Category.WORK,
//     startTime: '08:00',
//     endTime: '09:00',
//     date: new Date().toISOString().split('T')[0],
//     priority: 2
//   });

//   return (
//     <div className="flex flex-col gap-4">
//       <input 
//         className="form-input w-full bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" 
//         placeholder="Tên hoạt động"
//         value={formData.title}
//         onChange={e => setFormData({...formData, title: e.target.value})}
//       />
//       <div className="grid grid-cols-2 gap-3">
//         <select 
//           className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
//           value={formData.category}
//           onChange={e => setFormData({...formData, category: e.target.value as Category})}
//         >
//           {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
//         </select>
//         <select 
//           className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
//           value={formData.priority}
//           onChange={e => setFormData({...formData, priority: Number(e.target.value) as any})}
//         >
//           <option value={1}>Ưu tiên thấp</option>
//           <option value={2}>Ưu tiên vừa</option>
//           <option value={3}>Ưu tiên cao</option>
//         </select>
//       </div>
//       <div className="grid grid-cols-2 gap-3">
//         <input type="time" className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})}/>
//         <input type="time" className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})}/>
//       </div>
//       <input type="date" className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})}/>
      
//       <div className="flex gap-2 mt-4">
//         {onDelete && initialData && (
//           <button onClick={() => onDelete(initialData.id)} className="flex-1 py-3 rounded-xl border border-red-200 text-red-500 font-bold hover:bg-red-50 transition-colors">Xóa</button>
//         )}
//         <button onClick={() => onSubmit(formData)} className="flex-[2] py-3 gold-gradient text-white rounded-xl font-bold shadow-lg">Lưu thay đổi</button>
//       </div>
//     </div>
//   );
// };

// export const HabitForm: React.FC<{ 
//   initialData?: Habit, 
//   onSubmit: (data: Partial<Habit>) => void,
//   onDelete?: (id: string) => void
// }> = ({ initialData, onSubmit, onDelete }) => {
//   const [formData, setFormData] = useState<Partial<Habit>>(initialData || {
//     title: '',
//     category: Category.HEALTH,
//     targetDays: 7
//   });

//   return (
//     <div className="flex flex-col gap-4">
//       <input className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" placeholder="Tên thói quen" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}/>
//       <select className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Category})}>
//         {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
//       </select>
//       <div>
//         <label className="text-xs font-bold text-orange-400 mb-1 block">Mục tiêu (ngày/tuần)</label>
//         <input type="range" min="1" max="7" className="w-full accent-primary" value={formData.targetDays} onChange={e => setFormData({...formData, targetDays: Number(e.target.value)})}/>
//         <div className="flex justify-between text-[10px] font-bold text-orange-800 dark:text-orange-200"><span>1 ngày</span><span>{formData.targetDays} ngày</span><span>7 ngày</span></div>
//       </div>
//       <div className="flex gap-2 mt-4">
//         {onDelete && initialData && <button onClick={() => onDelete(initialData.id)} className="flex-1 py-3 border border-red-200 text-red-500 font-bold rounded-xl">Xóa</button>}
//         <button onClick={() => onSubmit(formData)} className="flex-[2] py-3 gold-gradient text-white rounded-xl font-bold">Lưu thói quen</button>
//       </div>
//     </div>
//   );
// };

// export const GoalForm: React.FC<{ 
//   initialData?: Goal, 
//   onSubmit: (data: Partial<Goal>) => void,
//   onDelete?: (id: string) => void
// }> = ({ initialData, onSubmit, onDelete }) => {
//   const [formData, setFormData] = useState<Partial<Goal>>(initialData || {
//     title: '',
//     term: GoalTerm.SHORT,
//     milestones: [],
//     description: ''
//   });

//   return (
//     <div className="flex flex-col gap-4">
//       <input className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" placeholder="Tên mục tiêu lớn" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}/>
//       <select className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" value={formData.term} onChange={e => setFormData({...formData, term: e.target.value as GoalTerm})}>
//         {Object.values(GoalTerm).map(t => <option key={t} value={t}>{t}</option>)}
//       </select>
//       <textarea className="form-textarea bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl" placeholder="Mô tả chi tiết..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}/>
      
//       <div className="flex gap-2 mt-4">
//         {onDelete && initialData && <button onClick={() => onDelete(initialData.id)} className="flex-1 py-3 border border-red-200 text-red-500 font-bold rounded-xl">Xóa</button>}
//         <button onClick={() => onSubmit(formData)} className="flex-[2] py-3 gold-gradient text-white rounded-xl font-bold">Khởi tạo mục tiêu</button>
//       </div>
//     </div>
//   );
// };

// export default Modal;
import React, { useState } from 'react';
import { Category, Activity, Habit, Goal, GoalTerm } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-card-dark w-full max-w-md rounded-3xl shadow-2xl border border-orange-100 dark:border-border-dark overflow-hidden">
        <div className="p-6 border-b border-orange-50 dark:border-border-dark flex justify-between items-center">
          <h3 className="text-xl font-black text-orange-900 dark:text-orange-50">
            {title}
          </h3>
          <button onClick={onClose} className="text-orange-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined font-bold">close</span>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export const ActivityForm: React.FC<{ 
  initialData?: Activity;
  onSubmit: (data: Partial<Activity>) => void;
  onDelete?: (id: string) => void;
}> = ({ initialData, onSubmit, onDelete }) => {
  const [formData, setFormData] = useState<Partial<Activity>>(initialData || {
    title: '',
    category: Category.WORK,
    startTime: '08:00',
    endTime: '09:00',
    date: new Date().toISOString().split('T')[0],
    priority: 2,
    completed: false
  });

  return (
    <div className="flex flex-col gap-4">
      <input
        className="form-input w-full bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
        placeholder="Tên hoạt động"
        value={formData.title}
        onChange={e => setFormData({ ...formData, title: e.target.value })}
      />

      <div className="grid grid-cols-2 gap-3">
        <select
          className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
          value={formData.category}
          onChange={e => setFormData({ ...formData, category: e.target.value as Category })}
        >
          {Object.values(Category).map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
          value={formData.priority}
          onChange={e =>
            setFormData({ ...formData, priority: Number(e.target.value) as any })
          }
        >
          <option value={1}>Ưu tiên thấp</option>
          <option value={2}>Ưu tiên vừa</option>
          <option value={3}>Ưu tiên cao</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <input
          type="time"
          className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
          value={formData.startTime}
          onChange={e => setFormData({ ...formData, startTime: e.target.value })}
        />
        <input
          type="time"
          className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
          value={formData.endTime}
          onChange={e => setFormData({ ...formData, endTime: e.target.value })}
        />
      </div>

      <input
        type="date"
        className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
        value={formData.date}
        onChange={e => setFormData({ ...formData, date: e.target.value })}
      />

      {/* ✅ CHECK HOÀN THÀNH */}
      <label className="flex items-center gap-3 p-3 rounded-xl bg-orange-50 dark:bg-background-dark border border-orange-100 dark:border-border-dark cursor-pointer">
        <input
          type="checkbox"
          checked={!!formData.completed}
          onChange={e =>
            setFormData({ ...formData, completed: e.target.checked })
          }
          className="size-5 accent-primary"
        />
        <span className="font-bold text-orange-900 dark:text-orange-100">
          Đã hoàn thành hoạt động
        </span>
      </label>

      <div className="flex gap-2 mt-4">
        {onDelete && initialData && (
          <button
            onClick={() => onDelete(initialData.id)}
            className="flex-1 py-3 rounded-xl border border-red-200 text-red-500 font-bold hover:bg-red-50 transition-colors"
          >
            Xóa
          </button>
        )}
        <button
          onClick={() => onSubmit(formData)}
          className="flex-[2] py-3 gold-gradient text-white rounded-xl font-bold shadow-lg"
        >
          Lưu thay đổi
        </button>
      </div>
    </div>
  );
};

export const HabitForm: React.FC<{ 
  initialData?: Habit;
  onSubmit: (data: Partial<Habit>) => void;
  onDelete?: (id: string) => void;
}> = ({ initialData, onSubmit, onDelete }) => {
  const [formData, setFormData] = useState<Partial<Habit>>(initialData || {
    title: '',
    category: Category.HEALTH,
    targetDays: 7
  });

  return (
    <div className="flex flex-col gap-4">
      <input
        className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
        placeholder="Tên thói quen"
        value={formData.title}
        onChange={e => setFormData({ ...formData, title: e.target.value })}
      />

      <select
        className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
        value={formData.category}
        onChange={e => setFormData({ ...formData, category: e.target.value as Category })}
      >
        {Object.values(Category).map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <div>
        <label className="text-xs font-bold text-orange-400 mb-1 block">
          Mục tiêu (ngày/tuần)
        </label>
        <input
          type="range"
          min="1"
          max="7"
          className="w-full accent-primary"
          value={formData.targetDays}
          onChange={e => setFormData({ ...formData, targetDays: Number(e.target.value) })}
        />
        <div className="flex justify-between text-[10px] font-bold text-orange-800 dark:text-orange-200">
          <span>1 ngày</span>
          <span>{formData.targetDays} ngày</span>
          <span>7 ngày</span>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        {onDelete && initialData && (
          <button
            onClick={() => onDelete(initialData.id)}
            className="flex-1 py-3 border border-red-200 text-red-500 font-bold rounded-xl"
          >
            Xóa
          </button>
        )}
        <button
          onClick={() => onSubmit(formData)}
          className="flex-[2] py-3 gold-gradient text-white rounded-xl font-bold"
        >
          Lưu thói quen
        </button>
      </div>
    </div>
  );
};

export const GoalForm: React.FC<{ 
  initialData?: Goal;
  onSubmit: (data: Partial<Goal>) => void;
  onDelete?: (id: string) => void;
}> = ({ initialData, onSubmit, onDelete }) => {
  const [formData, setFormData] = useState<Partial<Goal>>(initialData || {
    title: '',
    term: GoalTerm.SHORT,
    milestones: [],
    description: '',
    completed: false as any
  });

  return (
    <div className="flex flex-col gap-4">
      <input
        className="form-input bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
        placeholder="Tên mục tiêu lớn"
        value={formData.title}
        onChange={e => setFormData({ ...formData, title: e.target.value })}
      />

      <select
        className="form-select bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
        value={formData.term}
        onChange={e => setFormData({ ...formData, term: e.target.value as GoalTerm })}
      >
        {Object.values(GoalTerm).map(t => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      <textarea
        className="form-textarea bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-xl"
        placeholder="Mô tả chi tiết..."
        value={formData.description}
        onChange={e => setFormData({ ...formData, description: e.target.value })}
      />

      {/* ✅ CHECK HOÀN THÀNH MỤC TIÊU */}
      <label className="flex items-center gap-3 p-3 rounded-xl bg-orange-50 dark:bg-background-dark border border-orange-100 dark:border-border-dark cursor-pointer">
        <input
          type="checkbox"
          checked={!!(formData as any).completed}
          onChange={e =>
            setFormData({ ...formData, completed: e.target.checked } as any)
          }
          className="size-5 accent-primary"
        />
        <span className="font-bold text-orange-900 dark:text-orange-100">
          Đã hoàn thành mục tiêu
        </span>
      </label>

      <div className="flex gap-2 mt-4">
        {onDelete && initialData && (
          <button
            onClick={() => onDelete(initialData.id)}
            className="flex-1 py-3 border border-red-200 text-red-500 font-bold rounded-xl"
          >
            Xóa
          </button>
        )}
        <button
          onClick={() => onSubmit(formData)}
          className="flex-[2] py-3 gold-gradient text-white rounded-xl font-bold"
        >
          Lưu mục tiêu
        </button>
      </div>
    </div>
  );
};

export default Modal;
