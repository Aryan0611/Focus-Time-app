import React from 'react';
import { LayoutDashboard, CheckSquare, Heart, Settings, Sparkles, CalendarDays, Flower, BookHeart, Timer } from 'lucide-react';
import { View } from '../types';
import { motion } from 'framer-motion';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'focus', label: 'Focus Zone', icon: Timer },
    { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
    { id: 'habits', label: 'Habit Tracker', icon: Heart },
    { id: 'calendar', label: 'Calendar', icon: CalendarDays },
    { id: 'garden', label: 'My Garden', icon: Flower },
    { id: 'journal', label: 'Journal', icon: BookHeart },
  ];

  return (
    <motion.div 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-20 md:w-64 bg-white/80 backdrop-blur-md h-screen fixed md:sticky top-0 left-0 border-r border-pastel-pink flex flex-col shadow-sm z-50"
    >
      <div className="p-6 flex items-center gap-3">
        <div className="bg-pastel-darkPink p-2 rounded-xl text-white">
          <Sparkles size={24} />
        </div>
        <h1 className="text-xl font-bold text-pastel-text hidden md:block">Blossom</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
                ${isActive 
                  ? 'bg-pastel-pink text-pastel-text shadow-sm' 
                  : 'text-gray-500 hover:bg-pastel-cream hover:text-pastel-rose'
                }`}
            >
              <item.icon 
                size={20} 
                className={`transition-colors ${isActive ? 'text-pastel-rose' : 'text-gray-400 group-hover:text-pastel-rose'}`} 
              />
              <span className="font-medium hidden md:block">{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeIndicator"
                  className="absolute left-0 w-1 h-8 bg-pastel-rose rounded-r-full"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-pastel-pink">
        <div className="bg-gradient-to-br from-pastel-pink to-white p-4 rounded-2xl shadow-inner hidden md:block">
          <p className="text-xs text-pastel-text font-semibold mb-1">Daily Reminder</p>
          <p className="text-[10px] text-gray-500 italic">"Small steps every day."</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;