import React from 'react';
import { motion } from 'framer-motion';
import { GardenItem, UserStats } from '../types';
import { GARDEN_ITEMS } from '../constants';
import { Lock } from 'lucide-react';

interface GardenProps {
  stats: UserStats;
}

const Garden: React.FC<GardenProps> = ({ stats }) => {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
            <h2 className="text-3xl font-bold text-pastel-text">My Growth Garden 🌳</h2>
            <p className="text-gray-500 mt-2">Earn XP by completing tasks and focusing to unlock plants!</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-pastel-pink flex items-center gap-3">
            <span className="text-2xl">✨</span>
            <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Current XP</p>
                <p className="text-xl font-bold text-pastel-text">{stats.xp}</p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {GARDEN_ITEMS.map((item) => {
          const isUnlocked = stats.xp >= item.cost;
          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -5 }}
              className={`aspect-square rounded-3xl p-6 flex flex-col items-center justify-center relative overflow-hidden transition-all
                ${isUnlocked ? 'bg-white border-2 border-pastel-mint shadow-md' : 'bg-gray-100 border-2 border-dashed border-gray-300 opacity-70'}
              `}
            >
              <div className="text-6xl mb-4 transition-transform hover:scale-110 cursor-pointer">
                  {isUnlocked ? item.emoji : <Lock className="text-gray-300 w-16 h-16" />}
              </div>
              <h3 className={`font-bold ${isUnlocked ? 'text-gray-700' : 'text-gray-400'}`}>
                {item.name}
              </h3>
              {!isUnlocked && (
                  <div className="mt-2 bg-gray-200 px-3 py-1 rounded-full text-xs font-bold text-gray-500">
                      {item.cost} XP
                  </div>
              )}
              {isUnlocked && (
                   <div className="absolute top-0 right-0 bg-pastel-mint text-teal-700 text-[10px] font-bold px-2 py-1 rounded-bl-xl">
                       OWNED
                   </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Garden;