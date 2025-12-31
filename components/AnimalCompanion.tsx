import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Heart } from 'lucide-react';
import { getRandomImage, getRandomQuote, QUOTES } from '../constants';

const AnimalCompanion: React.FC = () => {
  const [image, setImage] = useState(getRandomImage());
  const [quote, setQuote] = useState(getRandomQuote());
  const [likes, setLikes] = useState(0);

  const refresh = () => {
    setImage(getRandomImage());
    setQuote(getRandomQuote());
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl shadow-lg overflow-hidden border-2 border-white relative group"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={image} 
          alt="Cute companion" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <button 
            onClick={refresh}
            className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-pastel-text hover:bg-white transition-colors"
          >
            <RefreshCw size={16} />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/50 to-transparent p-4">
            <h3 className="text-white font-bold text-lg drop-shadow-md">Daily Companion</h3>
        </div>
      </div>
      
      <div className="p-6 bg-gradient-to-b from-white to-pastel-cream">
        <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-pastel-pink text-pastel-text text-xs rounded-full font-bold mb-2">
                MOTIVATION
            </span>
            <p className="text-gray-700 italic font-medium leading-relaxed">
            "{quote.text}"
            </p>
            <p className="text-gray-400 text-xs mt-2 text-right">— {quote.author}</p>
        </div>

        <div className="flex items-center justify-between border-t border-pastel-pink pt-4">
            <div className="text-xs text-gray-500">
                Feeling down? Look at this!
            </div>
            <button 
                onClick={() => setLikes(p => p + 1)}
                className="flex items-center gap-1 text-pastel-rose hover:scale-110 transition-transform"
            >
                <Heart size={18} fill={likes > 0 ? "#fb7185" : "none"} />
                <span className="font-bold">{likes}</span>
            </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AnimalCompanion;