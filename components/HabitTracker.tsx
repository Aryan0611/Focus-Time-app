import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Habit } from '../types';
import { Plus, Droplets, Trophy, Flame } from 'lucide-react';

interface HabitTrackerProps {
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
}

const HabitTracker: React.FC<HabitTrackerProps> = ({ habits, setHabits }) => {
  const [waterGlasses, setWaterGlasses] = useState(3);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const toggleDay = (habitId: string, dayIndex: number) => {
    setHabits(habits.map(h => {
      if (h.id === habitId) {
        const newCompleted = [...h.completedDays];
        newCompleted[dayIndex] = !newCompleted[dayIndex];
        return { ...h, completedDays: newCompleted };
      }
      return h;
    }));
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-pastel-text">Habit Tracker ✨</h2>
        <p className="text-gray-500 mt-2">Build your dream routine, one day at a time.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Habits Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-pastel-pink p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-700">Weekly Habits</h3>
            <button className="text-pastel-rose text-sm font-bold hover:underline">+ Add Habit</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left py-4 text-gray-400 font-medium min-w-[150px]">Habit</th>
                  {days.map(d => (
                    <th key={d} className="text-center py-4 text-gray-400 font-medium w-12">{d}</th>
                  ))}
                  <th className="text-center py-4 text-gray-400 font-medium">Streak</th>
                </tr>
              </thead>
              <tbody>
                {habits.map((habit, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={habit.id} 
                    className="border-t border-gray-50 hover:bg-pastel-cream/30 transition-colors"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{habit.emoji}</span>
                        <span className="font-semibold text-gray-700">{habit.name}</span>
                      </div>
                    </td>
                    {habit.completedDays.map((isDone, i) => (
                      <td key={i} className="py-4 text-center">
                        <button 
                          onClick={() => toggleDay(habit.id, i)}
                          className={`w-8 h-8 rounded-lg transition-all duration-300 transform hover:scale-110 flex items-center justify-center
                            ${isDone ? 'bg-pastel-rose text-white shadow-md' : 'bg-gray-100 text-gray-300'}
                          `}
                        >
                          {isDone ? '✓' : ''}
                        </button>
                      </td>
                    ))}
                    <td className="py-4 text-center">
                      <div className="flex items-center justify-center gap-1 text-orange-400 font-bold">
                        <Flame size={16} fill="currentColor" />
                        {habit.streak}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Widgets */}
        <div className="space-y-6">
          
          {/* Water Tracker */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-blue-50 rounded-3xl p-6 border border-blue-100 relative overflow-hidden"
          >
            <div className="flex justify-between items-start z-10 relative">
              <div>
                <h3 className="text-blue-800 font-bold text-lg">Hydration</h3>
                <p className="text-blue-500 text-xs mb-4">Goal: 8 glasses</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-blue-600">{waterGlasses}</span>
                  <span className="text-blue-400">/ 8</span>
                </div>
              </div>
              <div className="bg-white p-3 rounded-full shadow-sm text-blue-400">
                <Droplets size={24} />
              </div>
            </div>
            
            <div className="mt-6 flex gap-2 z-10 relative">
               <button 
                 onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                 className="flex-1 py-2 bg-white text-blue-500 rounded-xl font-bold hover:bg-blue-100 transition-colors"
               >
                 -
               </button>
               <button 
                 onClick={() => setWaterGlasses(Math.min(8, waterGlasses + 1))}
                 className="flex-1 py-2 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 shadow-md transition-colors"
               >
                 + Drink
               </button>
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-blue-200 rounded-full opacity-50 blur-xl"></div>
          </motion.div>

          {/* Achievement Badge */}
          <div className="bg-yellow-50 rounded-3xl p-6 border border-yellow-100 flex items-center gap-4">
             <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-500">
                <Trophy size={32} />
             </div>
             <div>
                <h4 className="font-bold text-gray-800">Consistency King!</h4>
                <p className="text-xs text-gray-500 mt-1">You completed 80% of your habits this week.</p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HabitTracker;