import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Plus, Coffee, Brain } from 'lucide-react';
import { UserStats } from '../types';

interface FocusTimerProps {
  stats: UserStats;
  setStats: React.Dispatch<React.SetStateAction<UserStats>>;
}

const FocusTimer: React.FC<FocusTimerProps> = ({ stats, setStats }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [initialTime, setInitialTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  
  // Real Audio Beep
  const playSound = () => {
     try {
         const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
         if (!AudioContext) return;
         
         const ctx = new AudioContext();
         const oscillator = ctx.createOscillator();
         const gainNode = ctx.createGain();
         
         oscillator.connect(gainNode);
         gainNode.connect(ctx.destination);
         
         oscillator.type = 'sine';
         oscillator.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
         oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.5); // Slide down
         
         gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
         gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
         
         oscillator.start();
         oscillator.stop(ctx.currentTime + 0.5);
     } catch (e) {
         console.error("Audio play failed", e);
     }
  };

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
        // Add XP every minute
        if (mode === 'focus' && timeLeft % 60 === 0 && timeLeft !== initialTime) {
            setStats(prev => ({ 
                ...prev, 
                totalFocusMinutes: prev.totalFocusMinutes + 1,
                xp: prev.xp + 5 
            }));
        }
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      playSound();
      // Auto switch modes logic could go here
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, setStats, initialTime]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(initialTime);
  };

  const addTime = (minutes: number) => {
    setTimeLeft(timeLeft + minutes * 60);
    setInitialTime(initialTime + minutes * 60);
  };

  const setModeTimer = (newMode: 'focus' | 'break') => {
    setMode(newMode);
    setIsActive(false);
    const time = newMode === 'focus' ? 25 * 60 : 5 * 60;
    setInitialTime(time);
    setTimeLeft(time);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = initialTime > 0 ? (1 - timeLeft / initialTime) : 0;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-white rounded-[40px] shadow-xl border-4 border-pastel-pink p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
           <motion.div 
             className="h-full bg-pastel-rose"
             initial={{ width: 0 }}
             animate={{ width: `${progress * 100}%` }}
           />
        </div>

        {/* Mode Toggles */}
        <div className="flex justify-center gap-4 mb-8">
            <button 
                onClick={() => setModeTimer('focus')}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-colors ${mode === 'focus' ? 'bg-pastel-rose text-white' : 'bg-gray-100 text-gray-500'}`}
            >
                <Brain size={18} /> Focus
            </button>
            <button 
                onClick={() => setModeTimer('break')}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-colors ${mode === 'break' ? 'bg-pastel-mint text-teal-700' : 'bg-gray-100 text-gray-500'}`}
            >
                <Coffee size={18} /> Break
            </button>
        </div>

        {/* Blooming Animation */}
        <div className="relative w-64 h-64 mx-auto mb-8 flex items-center justify-center">
            {/* Background Circle */}
            <div className="absolute inset-0 rounded-full border-4 border-pastel-cream"></div>
            
            {/* Flower Growing SVG */}
            <motion.div 
                animate={{ 
                    scale: 0.5 + (progress * 0.5), 
                    rotate: isActive ? 360 : 0 
                }}
                transition={{ 
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 0.5 } 
                }}
                className="text-9xl relative z-10 drop-shadow-lg select-none"
            >
                {mode === 'focus' ? '🌸' : '🍵'}
            </motion.div>
            
            {/* Ripples when active */}
            {isActive && (
                 <>
                    <motion.div 
                        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 rounded-full bg-pastel-pink z-0"
                    />
                 </>
            )}
        </div>

        {/* Timer Display */}
        <div className="text-center mb-8">
            <h1 className="text-6xl font-bold text-gray-700 font-mono tracking-wider">{formatTime(timeLeft)}</h1>
            <p className="text-gray-400 mt-2">{isActive ? 'Keep growing!' : 'Ready to start?'}</p>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4">
            <button 
                onClick={toggleTimer}
                className="w-16 h-16 rounded-full bg-pastel-text text-white flex items-center justify-center hover:bg-pastel-rose transition-colors shadow-lg"
            >
                {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
            </button>
            
            <button 
                onClick={resetTimer}
                className="w-16 h-16 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
                <RotateCcw size={24} />
            </button>

             <button 
                onClick={() => addTime(5)}
                className="w-16 h-16 rounded-full bg-pastel-blue text-blue-500 flex items-center justify-center hover:bg-blue-200 transition-colors"
            >
                <Plus size={24} />
                <span className="text-xs font-bold absolute mt-8">+5</span>
            </button>
        </div>
      </motion.div>

      {/* Stats Mini View */}
      <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-md">
           <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
               <p className="text-gray-400 text-xs uppercase font-bold">Time Focused</p>
               <p className="text-2xl font-bold text-pastel-text">{stats.totalFocusMinutes}m</p>
           </div>
           <div className="bg-white p-4 rounded-2xl shadow-sm text-center">
               <p className="text-gray-400 text-xs uppercase font-bold">Efficiency</p>
               <p className="text-2xl font-bold text-pastel-text">
                   {stats.totalFocusMinutes > 0 ? '98%' : '-'}
               </p>
           </div>
      </div>
    </div>
  );
};

export default FocusTimer;