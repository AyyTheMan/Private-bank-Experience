import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, User, RefreshCw } from 'lucide-react';
import { Card, Button } from '../components/UiKit';
import { ChatMessage } from '../types';
import { createMuseChat, sendMessageToMuse } from '../services/geminiService';
import { Chat } from "@google/genai";

const Muse: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: 'init', 
      role: 'model', 
      text: "Greetings. I am The Muse. How may I assist in balancing your artistic vision with financial reality today?", 
      timestamp: Date.now() 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
        chatSessionRef.current = createMuseChat();
    } catch (e) {
        console.error("Failed to init chat", e);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || !chatSessionRef.current) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    const responseText = await sendMessageToMuse(chatSessionRef.current, userMsg.text);

    const museMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, museMsg]);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
       <div className="mb-6 text-center">
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-16 h-16 bg-gradient-to-tr from-stone-200 to-stone-100 rounded-full mx-auto flex items-center justify-center mb-4 shadow-lg border border-white"
            >
                <Sparkles className="text-stone-600" size={32} />
            </motion.div>
            <h2 className="text-3xl font-serif text-stone-900">The Financial Muse</h2>
            <p className="text-stone-500">A dialogue on wealth and creation.</p>
       </div>

       <Card className="flex-1 flex flex-col overflow-hidden border-stone-200 shadow-2xl bg-white/80 backdrop-blur-sm">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-stone-900 text-stone-50' : 'bg-stone-100 border border-stone-200 text-stone-600'}`}>
                            {msg.role === 'user' ? <User size={14} /> : <Sparkles size={14} />}
                        </div>
                        <div 
                            className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                                msg.role === 'user' 
                                ? 'bg-stone-900 text-stone-50 rounded-tr-none' 
                                : 'bg-white border border-stone-100 text-stone-700 rounded-tl-none font-serif'
                            }`}
                        >
                            {msg.text.split('\n').map((line, i) => <p key={i} className="mb-1 last:mb-0">{line}</p>)}
                        </div>
                    </motion.div>
                ))}
                
                {isLoading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
                         <div className="w-8 h-8 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center">
                            <Sparkles size={14} className="text-stone-500" />
                        </div>
                        <div className="bg-white border border-stone-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                            <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}/>
                            <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}/>
                            <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}/>
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-stone-50 border-t border-stone-200">
                <form onSubmit={handleSend} className="relative flex items-center gap-3">
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Ask about grant applications, savings, or investment..."
                        className="flex-1 bg-white border border-stone-200 rounded-full px-6 py-4 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 text-stone-900 placeholder-stone-400 shadow-sm transition-all"
                        disabled={isLoading}
                    />
                    <Button 
                        type="submit" 
                        disabled={isLoading || !inputText.trim()}
                        className="rounded-full w-14 h-14 !p-0 flex items-center justify-center shrink-0 bg-stone-900 text-stone-50 hover:bg-black"
                    >
                       {isLoading ? <RefreshCw className="animate-spin" size={20} /> : <Send size={20} />}
                    </Button>
                </form>
            </div>
       </Card>
    </div>
  );
};

export default Muse;