import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task, Priority, Status } from '../types';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Star, Repeat } from 'lucide-react';

interface CalendarViewProps {
  tasks: Task[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ tasks }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case Priority.HIGH: return 'bg-red-400';
      case Priority.MEDIUM: return 'bg-orange-400';
      case Priority.LOW: return 'bg-green-400';
      default: return 'bg-gray-400';
    }
  };

  const isTaskVisibleOnDate = (task: Task, targetDate: Date) => {
    const taskDateStr = task.dueDate;
    const targetDateStr = targetDate.toISOString().split('T')[0];

    // Standard check
    if (taskDateStr === targetDateStr) return true;

    // Recurring check: if recurring, it shows up on any date >= due date
    if (task.isRecurring) {
        // Create dates at midnight for comparison
        const taskDateObj = new Date(taskDateStr);
        const targetDateObj = new Date(targetDateStr);
        // Fix timezone offset issues for comparison by ensuring we compare simple YYYY-MM-DD logic
        // or just timestamps if created correctly. 
        // Simpler: Compare string ISOs if formats match
        return targetDateStr >= taskDateStr;
    }
    return false;
  };

  // Generate calendar grid
  const renderCalendarDays = () => {
    const totalDays = daysInMonth(currentDate);
    const startDay = firstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for previous month
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 md:h-32 bg-gray-50/50 border border-gray-100/50 rounded-xl" />);
    }

    // Days of the month
    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const isToday = new Date().toDateString() === date.toDateString();
      const isSelected = selectedDate.toDateString() === date.toDateString();

      const dayTasks = tasks.filter(task => isTaskVisibleOnDate(task, date));

      days.push(
        <motion.div
          key={day}
          whileHover={{ scale: 0.98 }}
          onClick={() => setSelectedDate(date)}
          className={`h-24 md:h-32 p-2 rounded-2xl border transition-all cursor-pointer relative overflow-hidden
            ${isSelected 
              ? 'bg-pastel-pink border-pastel-rose ring-2 ring-pastel-rose/20 shadow-md' 
              : 'bg-white border-pastel-cream hover:border-pastel-darkPink'
            }
            ${isToday ? 'bg-blue-50' : ''}
          `}
        >
          <div className="flex justify-between items-start">
            <span className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full
              ${isToday ? 'bg-blue-500 text-white' : isSelected ? 'bg-pastel-rose text-white' : 'text-gray-500'}
            `}>
              {day}
            </span>
            {dayTasks.length > 0 && (
               <span className="text-[10px] font-bold bg-white/80 px-1.5 py-0.5 rounded-md text-gray-500 shadow-sm">
                 {dayTasks.length}
               </span>
            )}
          </div>
          
          <div className="mt-2 space-y-1">
            {dayTasks.slice(0, 3).map((task, idx) => (
              <div key={idx} className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                <span className="text-[10px] text-gray-500 truncate hidden md:block">{task.title}</span>
                {task.isRecurring && <div className="w-1 h-1 bg-blue-400 rounded-full ml-auto md:hidden" />}
              </div>
            ))}
             {dayTasks.length > 3 && (
                 <div className="text-[10px] text-gray-400 pl-3">+ {dayTasks.length - 3} more</div>
             )}
          </div>
        </motion.div>
      );
    }
    return days;
  };

  // Get tasks for selected date panel
  const selectedTasks = tasks.filter(t => isTaskVisibleOnDate(t, selectedDate));

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-[calc(100vh-2rem)] flex flex-col md:flex-row gap-6">
      {/* Calendar Section */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 flex flex-col h-full"
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-pastel-text">Calendar 📅</h2>
            <p className="text-gray-500 mt-1">Plan your month ahead.</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-pastel-pink">
            <button onClick={prevMonth} className="p-2 hover:bg-pastel-cream rounded-xl text-gray-600 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <span className="font-bold text-gray-700 w-32 text-center select-none">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <button onClick={nextMonth} className="p-2 hover:bg-pastel-cream rounded-xl text-gray-600 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-3xl shadow-sm border border-pastel-pink flex-1 flex flex-col overflow-hidden">
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 mb-4">
            {dayNames.map(d => (
                <div key={d} className="text-center text-xs font-bold text-gray-400 uppercase tracking-wider">
                {d}
                </div>
            ))}
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2 overflow-y-auto pr-1 custom-scrollbar">
                {renderCalendarDays()}
            </div>
        </div>
      </motion.div>

      {/* Side Panel: Selected Day */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full md:w-80 bg-white rounded-3xl shadow-lg border border-pastel-pink p-6 flex flex-col"
      >
        <div className="mb-6 pb-6 border-b border-gray-100">
           <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wide mb-1">Selected Date</h3>
           <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-pastel-text">{selectedDate.getDate()}</span>
                <span className="text-xl text-gray-600 font-medium">
                    {monthNames[selectedDate.getMonth()]}
                </span>
           </div>
           <p className="text-gray-400 text-sm mt-1">{selectedDate.toLocaleString('default', { weekday: 'long' })}</p>
        </div>

        <div className="flex-1 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-gray-700">Tasks ({selectedTasks.length})</h4>
            </div>

            <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                {selectedTasks.length > 0 ? (
                    selectedTasks.map(task => (
                    <motion.div 
                        key={task.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-pastel-cream p-4 rounded-2xl border border-pastel-pink/50 group hover:bg-pastel-pink transition-colors"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className={`text-xs px-2 py-1 rounded-md font-bold text-white ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                            </span>
                            {task.status === Status.COMPLETED && <Star size={14} className="text-yellow-400 fill-yellow-400" />}
                            {task.isRecurring && <Repeat size={14} className="text-blue-400" />}
                        </div>
                        <h5 className={`font-semibold text-gray-800 mb-1 ${task.status === Status.COMPLETED ? 'line-through text-gray-400' : ''}`}>
                            {task.title}
                        </h5>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                             <Clock size={12} />
                             <span>
                                 {task.isRecurring ? 'Repeats Daily' : 'Due today'}
                             </span>
                        </div>
                    </motion.div>
                    ))
                ) : (
                    <div className="text-center py-10 opacity-60">
                         <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">
                             🍃
                         </div>
                         <p className="text-gray-500 font-medium">No tasks for this day.</p>
                         <p className="text-xs text-gray-400 mt-1">Enjoy your free time!</p>
                    </div>
                )}
                </AnimatePresence>
            </div>
        </div>

        {/* Mini Motivation in Panel */}
        <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="bg-gradient-to-r from-pastel-lavender to-pastel-cream p-4 rounded-2xl">
                <p className="text-xs font-bold text-purple-600 mb-1">Daily Thought 💭</p>
                <p className="text-xs text-gray-600 italic">"Every day is a fresh start. Take a deep breath and begin again."</p>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CalendarView;