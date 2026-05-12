import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Lock, Eye, Wifi, Globe, ShieldAlert } from 'lucide-react';
import { Card, Button } from '../components/UiKit';

const CardControl: React.FC = () => {
  const [isFrozen, setIsFrozen] = useState(false);
  const [onlinePayments, setOnlinePayments] = useState(true);
  const [atmWithdrawals, setAtmWithdrawals] = useState(true);
  const [limit, setLimit] = useState(5000);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col gap-1">
          <h2 className="text-stone-500 font-medium uppercase tracking-wide text-sm">Security & Limits</h2>
          <h1 className="text-4xl font-serif text-stone-900">Card Control</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card Visual */}
        <div className="space-y-6">
            <motion.div 
                className="relative w-full aspect-[1.586/1] rounded-2xl overflow-hidden shadow-2xl"
                animate={{ grayscale: isFrozen ? 1 : 0, opacity: isFrozen ? 0.8 : 1 }}
            >
                {/* Dark Metallic Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-stone-800 via-stone-900 to-black"></div>
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-between text-stone-50">
                    <div className="flex justify-between items-start">
                        <span className="font-serif italic font-bold text-lg">L'Atelier Black</span>
                        <Wifi className="opacity-80" size={24} />
                    </div>
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                             <div className="w-10 h-6 bg-stone-300 rounded overflow-hidden opacity-80" />
                             <Wifi className="rotate-90 opacity-0" size={20} />
                        </div>
                        <p className="font-mono text-xl tracking-widest opacity-90 drop-shadow-md">**** **** **** 4921</p>
                    </div>
                    <div className="flex justify-between items-end text-sm opacity-90">
                        <div>
                             <p className="text-[10px] uppercase font-bold text-stone-400">Card Holder</p>
                             <p>Elena V.</p>
                        </div>
                        <span className="font-bold italic text-xl">VISA</span>
                    </div>
                </div>
            </motion.div>

            <Card className="bg-red-50 border-red-100">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-red-700">
                        <ShieldAlert size={20} />
                        <span className="font-medium">Report Lost or Stolen</span>
                    </div>
                    <Button variant="outline" className="text-xs h-8 px-3 border-red-200 text-red-600 hover:bg-red-100 hover:border-red-300">Report</Button>
                </div>
            </Card>
        </div>

        {/* Controls */}
        <div className="space-y-6">
            <Card>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-xl text-stone-900">Quick Actions</h3>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-stone-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isFrozen ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500'}`}>
                                <Lock size={18} />
                            </div>
                            <div>
                                <p className="font-medium text-stone-900">Freeze Card</p>
                                <p className="text-xs text-stone-500">Temporarily block all transactions</p>
                            </div>
                        </div>
                        <div 
                            onClick={() => setIsFrozen(!isFrozen)}
                            className={`w-12 h-7 rounded-full relative cursor-pointer transition-colors ${isFrozen ? 'bg-stone-900' : 'bg-stone-200'}`}
                        >
                             <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${isFrozen ? 'left-6' : 'left-1'}`} />
                        </div>
                    </div>

                     <div className="flex items-center justify-between p-3 rounded-xl hover:bg-stone-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-stone-100 text-stone-500 flex items-center justify-center">
                                <Eye size={18} />
                            </div>
                            <div>
                                <p className="font-medium text-stone-900">View PIN</p>
                                <p className="text-xs text-stone-500">Reveal your 4-digit code</p>
                            </div>
                        </div>
                        <Button variant="ghost" className="text-xs">Reveal</Button>
                    </div>
                </div>
            </Card>

            <Card>
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-xl text-stone-900">Permissions</h3>
                </div>
                <div className="space-y-4">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-stone-700">
                            <Globe size={18} />
                            <span>Online Payments</span>
                        </div>
                        <div 
                            onClick={() => setOnlinePayments(!onlinePayments)}
                            className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${onlinePayments ? 'bg-emerald-500' : 'bg-stone-200'}`}
                        >
                             <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${onlinePayments ? 'left-5' : 'left-1'}`} />
                        </div>
                    </div>
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-stone-700">
                            <CreditCard size={18} />
                            <span>ATM Withdrawals</span>
                        </div>
                        <div 
                            onClick={() => setAtmWithdrawals(!atmWithdrawals)}
                            className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${atmWithdrawals ? 'bg-emerald-500' : 'bg-stone-200'}`}
                        >
                             <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${atmWithdrawals ? 'left-5' : 'left-1'}`} />
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-stone-100">
                    <div className="flex justify-between mb-2">
                        <span className="font-medium text-stone-900">Monthly Spending Limit</span>
                        <span className="font-serif">€ {limit.toLocaleString()}</span>
                    </div>
                    <input 
                        type="range" 
                        min="1000" 
                        max="50000" 
                        step="1000"
                        value={limit}
                        onChange={(e) => setLimit(parseInt(e.target.value))}
                        className="w-full h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-stone-900"
                    />
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default CardControl;