import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, Button } from '../components/UiKit';

// Mock Data
const financialData = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Feb', income: 3000, expense: 1398 },
  { name: 'Mar', income: 2000, expense: 9800 }, // Big purchase (materials)
  { name: 'Apr', income: 2780, expense: 3908 },
  { name: 'May', income: 1890, expense: 4800 },
  { name: 'Jun', income: 2390, expense: 3800 },
  { name: 'Jul', income: 3490, expense: 4300 },
  { name: 'Aug', income: 8000, expense: 2400 }, // Sold a big piece
];

const transactions = [
  { id: 1, title: 'Art Supply Co.', category: 'Materials', amount: -450.00, date: 'Today', icon: '🎨' },
  { id: 2, title: 'Gallery Commission', category: 'Sales', amount: 3200.00, date: 'Yesterday', icon: '🏛️' },
  { id: 3, title: 'Studio Rent', category: 'Lifestyle', amount: -1200.00, date: 'Oct 24', icon: '🏙️' },
  { id: 4, title: 'Grant Payment', category: 'Grants', amount: 5000.00, date: 'Oct 20', icon: '📜' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
      >
        <div>
          <h2 className="text-stone-500 font-medium mb-1 uppercase tracking-wide text-sm">Total Patronage</h2>
          <h1 className="text-5xl font-serif text-stone-900">€ 24,592.00</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/send-funds">
            <Button variant="outline" icon={<ArrowUpRight size={18} />}>Send Funds</Button>
          </Link>
          <Link to="/services">
            <Button icon={<MoreHorizontal size={18} />}>More</Button>
          </Link>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Chart Section - Takes up 2 columns */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif text-xl text-stone-800">Income Flow</h3>
              <div className="flex gap-2 text-sm">
                <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-md"><TrendingUp size={14} /> +12%</span>
                <span className="text-stone-500">vs last month</span>
              </div>
            </div>
            <div className="flex-1 w-full -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={financialData}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1c1917" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#1c1917" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#1c1917', color: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="income" stroke="#1c1917" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                  <Area type="monotone" dataKey="expense" stroke="#a8a29e" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card hover>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-stone-500 text-sm font-medium uppercase tracking-wider">Materials Budget</p>
                  <h4 className="text-2xl font-serif mt-2 text-stone-900">€ 1,240.50</h4>
                  <p className="text-xs text-stone-500 mt-2">Remaining of € 2,000</p>
                </div>
                <div className="bg-orange-50 border border-orange-100 p-3 rounded-full text-orange-600">
                    <TrendingDown size={20}/>
                </div>
              </div>
              <div className="w-full bg-stone-100 h-1.5 rounded-full mt-4 overflow-hidden">
                <div className="bg-stone-900 h-full rounded-full" style={{ width: '62%' }}></div>
              </div>
            </Card>

             <Card hover>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-stone-500 text-sm font-medium uppercase tracking-wider">Upcoming Grants</p>
                  <h4 className="text-2xl font-serif mt-2 text-stone-900">€ 10,000</h4>
                  <p className="text-xs text-stone-500 mt-2">Arts Council • Due Nov 1</p>
                </div>
                <div className="bg-blue-50 border border-blue-100 p-3 rounded-full text-blue-600">
                    <TrendingUp size={20}/>
                </div>
              </div>
              <div className="flex -space-x-2 mt-4">
                  {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-stone-100 flex items-center justify-center text-xs overflow-hidden">
                          <img src={`https://picsum.photos/seed/${i+50}/100`} className="w-full h-full object-cover grayscale opacity-70 hover:opacity-100 transition-opacity" />
                      </div>
                  ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Sidebar Column - Transactions & Cards */}
        <div className="space-y-8">
            <Card className="bg-stone-900 text-stone-50 relative overflow-hidden min-h-[220px]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-stone-800/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex justify-between items-start">
                        <span className="font-serif italic font-bold">L'Atelier Black</span>
                        <span className="text-stone-400 font-medium">Visa Infinite</span>
                    </div>
                    <div className="mt-8">
                        <span className="font-mono text-xl tracking-widest opacity-90">**** **** **** 4921</span>
                    </div>
                    <div className="flex justify-between mt-8 text-sm opacity-80">
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase font-bold text-stone-400">Card Holder</span>
                            <span className="font-medium">Elena V.</span>
                        </div>
                         <div className="flex flex-col items-end">
                            <span className="text-[10px] uppercase font-bold text-stone-400">Expires</span>
                            <span className="font-medium">09/28</span>
                        </div>
                    </div>
                </div>
            </Card>

            <Card>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-serif text-lg text-stone-800">Recent Ledger</h3>
                    <Link to="/transactions">
                        <Button variant="ghost" className="text-xs px-2 py-1 h-auto text-stone-400 hover:text-stone-900">View All</Button>
                    </Link>
                </div>
                <div className="space-y-6">
                    {transactions.map((tx, idx) => (
                        <motion.div 
                            key={tx.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center justify-between group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-stone-50 rounded-full flex items-center justify-center text-lg group-hover:bg-stone-100 transition-colors border border-stone-100">
                                    {tx.icon}
                                </div>
                                <div>
                                    <p className="font-medium text-stone-900">{tx.title}</p>
                                    <p className="text-xs text-stone-500">{tx.category} • {tx.date}</p>
                                </div>
                            </div>
                            <span className={`font-medium ${tx.amount > 0 ? 'text-emerald-600' : 'text-stone-900'}`}>
                                {tx.amount > 0 ? '+' : ''}€ {Math.abs(tx.amount).toFixed(2)}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </Card>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;