
import React from 'react';
import { Habit, Category } from '../types';
import { exportBackup, importBackup } from '../src/assets/utils/backup';
interface SidebarProps {
  habits: Habit[];
  onAddActivity: (title: string, category: Category) => void;
  onToggleHabit: (id: string) => void;
  activeTab: string;
  onTabChange: (tab: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ habits, onAddActivity, onToggleHabit, activeTab, onTabChange }) => {
  const [newTitle, setNewTitle] = React.useState('');
  const [category, setCategory] = React.useState<Category>(Category.WORK);
const fileInputRef = React.useRef<HTMLInputElement>(null);

  const navItems = [
    { id: 'schedule', icon: 'calendar_month', label: 'Lịch trình' },
    { id: 'habits', icon: 'rebase_edit', label: 'Thói quen' },
    { id: 'goals', icon: 'ads_click', label: 'Mục tiêu' },
    { id: 'analytics', icon: 'bar_chart_4_bars', label: 'Phân tích' },
        { id: 'ai-suggestions', icon: 'auto_awesome', label: 'Trợ lý AI', badge: 'Vip' },
  ];

  return (
    <aside className="w-80 border-r border-orange-100 dark:border-border-dark bg-white dark:bg-background-dark flex flex-col p-6 gap-8 overflow-y-auto hidden lg:flex">
      <div>
        <h3 className="text-[10px] font-black uppercase tracking-widest text-orange-400 mb-6">Menu Chính</h3>
        <nav className="flex flex-col gap-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center justify-between p-3 rounded-2xl font-bold transition-all group ${activeTab === item.id ? 'gold-gradient text-white shadow-lg' : 'text-slate-500 dark:text-orange-200/50 hover:bg-orange-50 dark:hover:bg-card-dark hover:text-primary'}`}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-black ${activeTab === item.id ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

              <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-orange-400">Thói quen</h3>
        </div>
        <div className="flex flex-col gap-3">
          {habits.slice(0, 3).map(habit => (
            <label key={habit.id} className={`flex items-center gap-3 p-3 rounded-xl border border-orange-100 dark:border-border-dark cursor-pointer transition-all ${habit.completedToday ? 'bg-orange-50/50 dark:bg-card-dark/50 opacity-60' : 'bg-white dark:bg-card-dark hover:border-primary/50'}`}>
              <input 
                type="checkbox" 
                checked={habit.completedToday} 
                onChange={() => onToggleHabit(habit.id)}
                className="rounded border-orange-300 dark:border-orange-700 text-primary focus:ring-primary bg-transparent"
              />
              <span className={`text-xs font-bold ${habit.completedToday ? 'line-through' : ''} truncate`}>{habit.title}</span>
            </label>
          ))}
        </div>
<div className="mt-auto pt-6 border-t border-orange-100 dark:border-border-dark flex flex-col gap-3">
  <h3 className="text-[10px] font-black uppercase tracking-widest text-orange-400">
    Sao lưu dữ liệu
  </h3>

  <button
    onClick={exportBackup}
    className="flex items-center gap-2 p-3 rounded-xl bg-orange-50 dark:bg-card-dark hover:bg-orange-100 dark:hover:bg-card-dark/80 transition-all text-xs font-bold"
  >
    <span className="material-symbols-outlined text-base">download</span>
    Xuất dữ liệu (Backup)
  </button>

  <button
    onClick={() => fileInputRef.current?.click()}
    className="flex items-center gap-2 p-3 rounded-xl bg-orange-50 dark:bg-card-dark hover:bg-orange-100 dark:hover:bg-card-dark/80 transition-all text-xs font-bold"
  >
    <span className="material-symbols-outlined text-base">upload</span>
    Nhập dữ liệu (Restore)
  </button>

  <input
    ref={fileInputRef}
    type="file"
    accept="application/json"
    hidden
    onChange={async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!confirm('Import sẽ ghi đè toàn bộ dữ liệu hiện tại. Bạn chắc chắn?')) return;

      try {
        await importBackup(file);
        alert('Khôi phục dữ liệu thành công!');
        window.location.reload();
      } catch (err) {
        alert('File backup không hợp lệ!');
      }
    }}
  />
</div>

      <div>
        {/* <h3 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-4">Thêm nhanh</h3>
        <div className="flex flex-col gap-3">
          <input 
            className="w-full bg-orange-50 dark:bg-card-dark border-orange-100 dark:border-border-dark rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/50 text-orange-900 dark:text-orange-50" 
            placeholder="Tôi muốn làm..." 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <div className="flex gap-2">
            <select 
              className="flex-1 bg-orange-50 dark:bg-card-dark border-orange-100 dark:border-border-dark rounded-xl p-2 text-xs font-semibold text-orange-800 dark:text-orange-200"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <button 
              onClick={() => { if(newTitle) { onAddActivity(newTitle, category); setNewTitle(''); } }}
              className="gold-gradient text-white p-2 rounded-xl px-5 text-sm font-bold shadow-md hover:brightness-110 transition-all"
            >
              Thêm
            </button>
          </div>
        </div> */}
      </div>
    </aside>
  );
};

export default Sidebar;
