import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TaskBoard from './components/TaskBoard';
import HabitTracker from './components/HabitTracker';
import CalendarView from './components/CalendarView';
import FocusTimer from './components/FocusTimer';
import Garden from './components/Garden';
import Journal from './components/Journal';
import BlossomBuddy from './components/BlossomBuddy';
import { View, Task, Habit, Theme, UserStats, JournalEntry } from './types';
import { INITIAL_TASKS, INITIAL_HABITS } from './constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [loading, setLoading] = useState(true);
  
  // New Global State
  const [theme, setTheme] = useState<Theme>('sakura');
  const [stats, setStats] = useState<UserStats>({ xp: 150, totalFocusMinutes: 45, tasksCompleted: 12 });
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);

  // Apply Theme Class
  useEffect(() => {
    document.body.className = `theme-${theme}`;
  }, [theme]);

  // Simulate initial loading for a smooth entrance
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-pink-50 text-pastel-text">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        >
          <div className="w-16 h-16 border-4 border-pastel-rose border-t-transparent rounded-full"></div>
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 font-bold text-xl tracking-widest"
        >
          BLOSSOM
        </motion.h2>
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen bg-pastel-cream theme-${theme}`}>
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 md:ml-64 p-2 md:p-4 overflow-hidden relative">
        {/* Theme Switcher */}
        <div className="absolute top-4 right-4 z-40 flex gap-2">
            <div className="bg-white/80 backdrop-blur rounded-full p-2 flex gap-2 shadow-sm border border-pastel-pink">
                <Palette size={16} className="text-gray-400 ml-2 mt-1" />
                {(['sakura', 'mint', 'lavender', 'gold'] as Theme[]).map(t => (
                    <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={`w-6 h-6 rounded-full border-2 ${theme === t ? 'border-gray-600 scale-110' : 'border-white'}`}
                        style={{ backgroundColor: t === 'sakura' ? '#fda4af' : t === 'mint' ? '#6ee7b7' : t === 'lavender' ? '#d8b4fe' : '#fcd34d' }}
                        title={t}
                    />
                ))}
            </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-7xl mx-auto pt-10 md:pt-0"
          >
            {currentView === 'dashboard' && <Dashboard tasks={tasks} stats={stats} />}
            {currentView === 'tasks' && <TaskBoard tasks={tasks} setTasks={setTasks} />}
            {currentView === 'habits' && <HabitTracker habits={habits} setHabits={setHabits} />}
            {currentView === 'calendar' && <CalendarView tasks={tasks} />}
            {currentView === 'focus' && <FocusTimer stats={stats} setStats={setStats} />}
            {currentView === 'garden' && <Garden stats={stats} />}
            {currentView === 'journal' && <Journal entries={journalEntries} setEntries={setJournalEntries} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <BlossomBuddy />
    </div>
  );
};

export default App;