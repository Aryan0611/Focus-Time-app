import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JournalEntry } from '../types';
import { Save, Smile, Meh, Frown, Sparkles, Coffee } from 'lucide-react';

interface JournalProps {
  entries: JournalEntry[];
  setEntries: React.Dispatch<React.SetStateAction<JournalEntry[]>>;
}

const Journal: React.FC<JournalProps> = ({ entries, setEntries }) => {
  const [text, setText] = useState('');
  const [selectedMood, setSelectedMood] = useState<JournalEntry['mood']>('happy');

  const saveEntry = () => {
    if (!text.trim()) return;
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      mood: selectedMood,
      text: text,
    };
    setEntries([newEntry, ...entries]);
    setText('');
  };

  const moods = [
      { id: 'happy', icon: Smile, color: 'text-green-500', bg: 'bg-green-50' },
      { id: 'excited', icon: Sparkles, color: 'text-yellow-500', bg: 'bg-yellow-50' },
      { id: 'neutral', icon: Meh, color: 'text-gray-500', bg: 'bg-gray-50' },
      { id: 'tired', icon: Coffee, color: 'text-blue-500', bg: 'bg-blue-50' },
      { id: 'sad', icon: Frown, color: 'text-blue-300', bg: 'bg-blue-50' },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 min-h-[80vh]">
      
      {/* Write Area */}
      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-pastel-pink p-8 flex flex-col">
        <h2 className="text-2xl font-bold text-pastel-text mb-6">Dear Diary... 🌸</h2>
        
        <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
            {moods.map(m => (
                <button
                    key={m.id}
                    onClick={() => setSelectedMood(m.id as any)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all min-w-[80px]
                        ${selectedMood === m.id ? `border-pastel-rose ${m.bg}` : 'border-transparent hover:bg-gray-50'}
                    `}
                >
                    <m.icon size={32} className={m.color} />
                    <span className="text-xs font-bold text-gray-500 capitalize">{m.id}</span>
                </button>
            ))}
        </div>

        <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What made you smile today? Or just vent here, I'm listening..."
            className="flex-1 w-full bg-pastel-cream/30 p-6 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-pastel-pink text-gray-700 leading-relaxed mb-6"
        />

        <div className="flex justify-end">
            <button 
                onClick={saveEntry}
                className="bg-pastel-rose text-white px-8 py-3 rounded-xl font-bold shadow-md hover:bg-rose-500 transition-colors flex items-center gap-2"
            >
                <Save size={20} />
                Save Entry
            </button>
        </div>
      </div>

      {/* Past Entries */}
      <div className="w-full lg:w-96 space-y-4">
          <h3 className="text-xl font-bold text-gray-700 mb-4">Memories</h3>
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence>
                {entries.map((entry) => (
                    <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white p-5 rounded-2xl shadow-sm border border-pastel-cream hover:border-pastel-pink transition-colors cursor-default"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">{entry.date}</span>
                            <div className={`p-1 rounded-full bg-gray-50`}>
                                {moods.find(m => m.id === entry.mood)?.icon({ size: 16, className: moods.find(m => m.id === entry.mood)?.color }) as any}
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm line-clamp-3 italic">"{entry.text}"</p>
                    </motion.div>
                ))}
            </AnimatePresence>
            {entries.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                    <p>No memories yet.</p>
                </div>
            )}
          </div>
      </div>
    </div>
  );
};

export default Journal;