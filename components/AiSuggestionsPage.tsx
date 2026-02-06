
import React, { useState, useEffect, useRef } from 'react';
import { gemini } from '../services/geminiService';
import { Activity, Goal, Category } from '../types';
import { COLORS } from '../constants';

interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
  suggestedActivities?: Partial<Activity>[];
}

interface AiSuggestionsPageProps {
  currentActivities: Activity[];
  goals: Goal[];
  onApply: (activity: Partial<Activity>) => void;
}

const AiSuggestionsPage: React.FC<AiSuggestionsPageProps> = ({ currentActivities, goals, onApply }) => {
  const [suggestions, setSuggestions] = useState<Partial<Activity>[]>([]);
  const [loading, setLoading] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const fetchSuggestions = async () => {
    setLoading(true);
    const result = await gemini.getStructuredSuggestions(currentActivities, goals);
    setSuggestions(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await gemini.chatAndExtract(userMsg, { activities: currentActivities, goals });
    
    const newAiMessage: ChatMessage = {
      role: 'ai',
      text: response.text,
      suggestedActivities: response.activities
    };

    setChatHistory(prev => [...prev, newAiMessage]);
    
    // Tự động cập nhật danh sách đề xuất bên trái nếu AI có gợi ý mới
    if (response.activities && response.activities.length > 0) {
      setSuggestions(prev => {
        // Lọc trùng theo title để tránh lặp lại quá nhiều
        const titles = new Set(prev.map(p => p.title));
        const newOnes = response.activities.filter(a => !titles.has(a.title));
        return [...newOnes, ...prev].slice(0, 10); // Giữ tối đa 10 gợi ý
      });
    }

    setIsTyping(false);
  };

  return (
    <div className="flex flex-col gap-8 h-full max-w-6xl mx-auto pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-orange-900 dark:text-orange-50 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-4xl">auto_awesome</span>
            Trợ lý AI LeoFocus
          </h2>
          <p className="text-sm text-orange-400 mt-1 font-medium italic">Tối ưu hóa lịch trình bằng trí tuệ nhân tạo</p>
        </div>
        <button 
          onClick={fetchSuggestions}
          disabled={loading}
          className="gold-gradient text-white px-6 py-3 rounded-2xl font-bold shadow-xl hover:scale-105 transition-all disabled:opacity-50 flex items-center gap-2"
        >
          <span className={`material-symbols-outlined ${loading ? 'animate-spin' : ''}`}>sync</span>
          {loading ? 'Đang phân tích...' : 'Làm mới đề xuất'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
        {/* Suggestions Section */}
        <div className="lg:col-span-1 flex flex-col gap-6 overflow-y-auto pr-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-widest text-orange-400">Danh sách đề xuất</h3>
            <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-black">{suggestions.length}</span>
          </div>
          
          {loading && suggestions.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-white dark:bg-card-dark rounded-3xl border border-orange-100 dark:border-border-dark p-8">
               <div className="animate-bounce size-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-primary text-2xl">psychology</span>
               </div>
               <p className="text-xs font-bold text-orange-400 text-center">AI đang tổng hợp ý kiến...</p>
            </div>
          ) : (
            // <div className="flex flex-col gap-3">
            //   {suggestions.length === 0 && !loading && (
            //     <div className="text-center p-8 bg-white/50 dark:bg-card-dark/50 rounded-3xl border border-dashed border-orange-100 dark:border-border-dark">
            //       <p className="text-xs text-orange-300 font-bold">Hãy hỏi ChatBot để nhận đề xuất mới!</p>
            //     </div>
            //   )}
            //   {suggestions.map((s, idx) => (
            //     <div key={idx} className="bg-white dark:bg-card-dark rounded-2xl p-4 border border-orange-100 dark:border-border-dark shadow-sm hover:shadow-md transition-all group">
            //       <div className="flex justify-between items-start mb-2">
            //         <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full border ${COLORS[s.category as Category]}`}>{s.category}</span>
            //         <span className="text-[9px] font-bold text-orange-400">{s.startTime} - {s.endTime}</span>
            //       </div>
            //       <h4 className="text-sm font-black text-orange-900 dark:text-orange-50 mb-1">{s.title}</h4>
            //       <p className="text-[10px] text-orange-400/80 mb-4 line-clamp-2 italic">"{s.notes}"</p>
            //       <button 
            //         onClick={() => onApply(s)}
            //         className="w-full py-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl font-bold text-[10px] transition-all flex items-center justify-center gap-1"
            //       >
            //         <span className="material-symbols-outlined text-sm">add_task</span> Áp dụng
            //       </button>
            //     </div>
            //   ))}
            // </div>
            <div className="flex flex-col gap-3">
  {suggestions.map((s, idx) => (
    <div key={idx} className="bg-white dark:bg-card-dark rounded-2xl p-4 border border-orange-100 dark:border-border-dark shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full border ${COLORS[s.category as Category]}`}>{s.category}</span>
        <span className="text-[9px] font-bold text-orange-400">{s.startTime} - {s.endTime}</span>
      </div>
      <h4 className="text-sm font-black text-orange-900 dark:text-orange-50 mb-1">{s.title}</h4>
      <p className="text-[10px] text-orange-400/80 mb-4 line-clamp-2 italic">"{s.notes}"</p>
      
      {/* Thêm phần chọn ngày */}
      <input
        type="date"
        value={s.date}
        onChange={(e) => {
          const updatedSuggestions = [...suggestions];
          updatedSuggestions[idx].date = e.target.value;
          setSuggestions(updatedSuggestions);
        }}
        className="w-full py-2 bg-primary/10 rounded-xl font-bold text-[10px] transition-all"
      />
      
      <button 
        onClick={() => onApply(s)}
        className="w-full py-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl font-bold text-[10px] transition-all flex items-center justify-center gap-1"
      >
        <span className="material-symbols-outlined text-sm">add_task</span> Áp dụng
      </button>
    </div>
  ))}
</div>

          )}
        </div>

        {/* ChatBot Section */}
        <div className="lg:col-span-2 bg-white dark:bg-card-dark rounded-3xl border border-orange-100 dark:border-border-dark flex flex-col shadow-xl overflow-hidden h-[650px]">
          <div className="p-4 bg-orange-50 dark:bg-border-dark flex items-center justify-between border-b dark:border-border-dark">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-primary/10">
                <span className="material-symbols-outlined text-sm font-bold">smart_toy</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black text-orange-900 dark:text-orange-50">Tư vấn viên LeoFocus</span>
                <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">Đang trực tuyến</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setChatHistory([])} className="size-8 rounded-lg bg-white dark:bg-background-dark border dark:border-border-dark text-orange-400 hover:text-primary transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 bg-slate-50/50 dark:bg-background-dark/30">
            {chatHistory.length === 0 && (
              <div className="text-center mt-12 p-8 max-w-sm mx-auto">
                <div className="size-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-primary/20">
                  <span className="material-symbols-outlined text-4xl text-primary/40">forum</span>
                </div>
                <h3 className="text-sm font-black text-orange-900 dark:text-orange-50 mb-2">Bắt đầu trò chuyện</h3>
                <p className="text-xs text-orange-400 leading-relaxed">Bạn có thể yêu cầu: "Lập lịch tập gym 1 tiếng chiều nay" hoặc "Gợi ý cho tôi kế hoạch học tiếng Anh hiệu quả".</p>
              </div>
            )}
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-xs font-medium leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white dark:bg-card-dark text-orange-900 dark:text-orange-100 rounded-tl-none border dark:border-border-dark'}`}>
                  {msg.text}
                  
                  {/* Actionable activities inside chat */}
                  {msg.suggestedActivities && msg.suggestedActivities.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-orange-100 dark:border-border-dark flex flex-col gap-2">
                      <p className="text-[9px] font-black uppercase text-primary mb-1">Cập nhật lịch trình từ AI:</p>
                      {msg.suggestedActivities.map((sa, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-orange-50/50 dark:bg-background-dark/50 border border-orange-100 dark:border-border-dark gap-3">
                          <div className="flex flex-col min-w-0">
                            <span className="font-bold text-[10px] truncate">{sa.title}</span>
                            <span className="text-[9px] opacity-60">{sa.startTime} - {sa.endTime}</span>
                          </div>
                          <button 
                            onClick={() => onApply(sa)}
                            className="shrink-0 bg-primary text-white p-1.5 rounded-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
                            title="Áp dụng vào lịch trình"
                          >
                            <span className="material-symbols-outlined text-xs">add</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-[8px] font-bold text-orange-300 mt-1 px-2 uppercase tracking-tighter">
                  {msg.role === 'user' ? 'Bạn' : 'LeoFocus AI'}
                </span>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-card-dark p-4 rounded-3xl rounded-tl-none border dark:border-border-dark flex gap-1.5 items-center">
                  <div className="size-1.5 bg-primary rounded-full animate-bounce"></div>
                  <div className="size-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="size-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 bg-white dark:bg-card-dark border-t dark:border-border-dark">
            <div className="flex gap-2 max-w-4xl mx-auto">
              <input 
                className="flex-1 bg-orange-50 dark:bg-background-dark border-orange-100 dark:border-border-dark rounded-2xl px-5 py-4 text-xs focus:ring-2 focus:ring-primary/50 text-orange-900 dark:text-orange-50 shadow-inner"
                placeholder="Hỏi AI bất kỳ điều gì về lịch trình của bạn..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
              />
              <button 
                onClick={handleSendMessage}
                disabled={isTyping}
                className="gold-gradient text-white size-12 rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-xl">send</span>
              </button>
            </div>
            <div className="mt-2 flex justify-center gap-4">
              <button 
                onClick={() => { setChatInput("Gợi ý lịch trình chiều nay"); }} 
                className="text-[9px] font-bold text-orange-400 hover:text-primary transition-colors border-b border-orange-100 dark:border-border-dark"
              >
                "Lên lịch chiều nay"
              </button>
              <button 
                onClick={() => { setChatInput("Tối ưu hóa mục tiêu học tập"); }} 
                className="text-[9px] font-bold text-orange-400 hover:text-primary transition-colors border-b border-orange-100 dark:border-border-dark"
              >
                "Tối ưu mục tiêu"
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiSuggestionsPage;
