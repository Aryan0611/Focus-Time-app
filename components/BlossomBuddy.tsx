import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../types';
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const BlossomBuddy: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'bot', text: "Hi bestie! 🌸 I'm Blossom. How can I help you be productive today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    
    const userMsg: ChatMessage = { id: Date.now().toString(), sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // We use the flash model for quick, chatty responses
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: [
                { 
                    role: 'user', 
                    parts: [{ 
                        text: inputValue 
                    }] 
                }
            ],
            config: {
                systemInstruction: "You are Blossom, a super cheerful, supportive, and cute productivity AI companion. You use lots of emojis (🌸, ✨, 💪, 🍵). You help the user break down tasks, offer emotional support, and celebrate their wins. Keep responses concise (under 60 words) unless asked for a detailed list. If the user says they are tired, suggest a break. If they are motivated, hype them up!",
            }
        });

        const botText = response.text || "I'm sending you good vibes! ✨ (I couldn't think of words right now)";
        const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'bot', text: botText };
        setMessages(prev => [...prev, botMsg]);
    } catch (error) {
        console.error("AI Error:", error);
        const errorMsg: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'bot', text: "Oops! My brain connection is a bit fuzzy. Try again? 🌺" };
        setMessages(prev => [...prev, errorMsg]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <>
        {/* Floating Button */}
        <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-tr from-pastel-rose to-pastel-pink rounded-full shadow-lg z-50 flex items-center justify-center text-white"
        >
            <MessageCircle size={32} />
        </motion.button>

        {/* Chat Window */}
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.9 }}
                    className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-pastel-pink z-50 flex flex-col overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-pastel-pink to-white p-4 flex justify-between items-center border-b border-gray-100">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-pastel-rose rounded-full flex items-center justify-center text-white">
                                <Sparkles size={16} />
                            </div>
                            <span className="font-bold text-gray-700">Blossom Buddy</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 custom-scrollbar">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                                    msg.sender === 'user' 
                                    ? 'bg-pastel-rose text-white rounded-br-none' 
                                    : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none shadow-sm'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2 text-gray-400 text-xs">
                                    <Loader2 size={14} className="animate-spin" />
                                    Blossom is thinking...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
                        <input 
                            type="text" 
                            value={inputValue}
                            onChange={e => setInputValue(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && !isLoading && handleSend()}
                            placeholder={isLoading ? "Please wait..." : "Type a message..."}
                            disabled={isLoading}
                            className="flex-1 bg-gray-100 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pastel-pink disabled:opacity-50"
                        />
                        <button 
                            onClick={handleSend}
                            disabled={isLoading}
                            className="p-2 bg-pastel-rose text-white rounded-xl hover:bg-rose-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </>
  );
};

export default BlossomBuddy;