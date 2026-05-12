import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/UiKit';
import FluidBackground from '../components/FluidBackground';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden font-sans bg-[#fafaf9]">
      <FluidBackground />

      {/* Login Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[440px] px-6"
      >
        <div className="bg-white/70 backdrop-blur-2xl border border-white/50 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-10 md:p-14 relative overflow-hidden">
          
          <div className="relative z-10">
            <div className="text-center mb-12">
              <motion.div 
                initial={{ rotate: -10, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-14 h-14 bg-stone-900 text-stone-50 rounded-xl flex items-center justify-center text-2xl font-serif italic font-bold mx-auto mb-6 shadow-xl"
              >
                L
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-serif text-stone-900 mb-2 tracking-tight"
              >
                L'Atelier
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xs text-stone-500 font-medium tracking-[0.2em] uppercase"
              >
                Private Banking
              </motion.p>
            </div>

            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-6">
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                    <div className="relative group">
                      <input 
                        type="email" 
                        required
                        className="peer w-full bg-transparent border-b border-stone-300 py-3 text-stone-900 placeholder-transparent focus:outline-none focus:border-stone-900 transition-all duration-300"
                        placeholder="Identity"
                      />
                      <label className="absolute left-0 -top-3.5 text-xs font-semibold text-stone-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-stone-800 peer-focus:text-xs uppercase tracking-wider">
                        Identity
                      </label>
                    </div>
                </motion.div>

                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                    <div className="relative group">
                      <input 
                        type="password" 
                        required
                        className="peer w-full bg-transparent border-b border-stone-300 py-3 text-stone-900 placeholder-transparent focus:outline-none focus:border-stone-900 transition-all duration-300"
                        placeholder="Passphrase"
                      />
                      <label className="absolute left-0 -top-3.5 text-xs font-semibold text-stone-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-stone-800 peer-focus:text-xs uppercase tracking-wider">
                        Key Code
                      </label>
                    </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <Button 
                  type="submit" 
                  className="w-full h-14 bg-stone-900 text-stone-50 hover:bg-black rounded-xl text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-xl" 
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 bg-stone-50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-1.5 w-1.5 bg-stone-50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-1.5 w-1.5 bg-stone-50 rounded-full animate-bounce"></span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Access Vault <ArrowRight size={16} />
                    </span>
                  )}
                </Button>
              </motion.div>
            </form>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8 flex justify-between text-[10px] text-stone-400 uppercase tracking-widest font-medium px-4"
        >
          <span>Est. 2024</span>
          <span className="cursor-pointer hover:text-stone-600 transition-colors">Assistance</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;