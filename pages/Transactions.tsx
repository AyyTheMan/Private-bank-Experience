import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, ArrowUpRight, ArrowDownLeft, Check } from 'lucide-react';
import { Card, Button } from '../components/UiKit';

const MOCK_TRANSACTIONS = [
  { id: 1, title: 'Art Supply Co.', category: 'Materials', amount: -450.00, date: 'Oct 24, 2024', status: 'Completed', type: 'debit' },
  { id: 2, title: 'Gallery Commission', category: 'Sales', amount: 3200.00, date: 'Oct 23, 2024', status: 'Completed', type: 'credit' },
  { id: 3, title: 'Studio Rent', category: 'Lifestyle', amount: -1200.00, date: 'Oct 01, 2024', status: 'Completed', type: 'debit' },
  { id: 4, title: 'Arts Council Grant', category: 'Grants', amount: 5000.00, date: 'Sep 28, 2024', status: 'Completed', type: 'credit' },
  { id: 5, title: 'Canvas Wholesaler', category: 'Materials', amount: -890.50, date: 'Sep 25, 2024', status: 'Completed', type: 'debit' },
  { id: 6, title: 'Private Collector', category: 'Sales', amount: 12500.00, date: 'Sep 20, 2024', status: 'Completed', type: 'credit' },
  { id: 7, title: 'Exhibition Fee', category: 'Sales', amount: -200.00, date: 'Sep 15, 2024', status: 'Pending', type: 'debit' },
  { id: 8, title: 'Coffee & Meetings', category: 'Lifestyle', amount: -45.00, date: 'Sep 12, 2024', status: 'Completed', type: 'debit' },
  { id: 9, title: 'Restoration Services', category: 'Sales', amount: 850.00, date: 'Sep 10, 2024', status: 'Completed', type: 'credit' },
  { id: 10, title: 'Software Subscription', category: 'Materials', amount: -29.00, date: 'Sep 01, 2024', status: 'Completed', type: 'debit' },
];

const Transactions: React.FC = () => {
    const [filter, setFilter] = useState('All');
    const [downloading, setDownloading] = useState(false);

    const filteredTransactions = filter === 'All' 
        ? MOCK_TRANSACTIONS 
        : MOCK_TRANSACTIONS.filter(t => t.category === filter);

    const handleExport = () => {
        setDownloading(true);
        setTimeout(() => setDownloading(false), 2000);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h2 className="text-stone-500 font-medium mb-1 uppercase tracking-wide text-sm">Financial History</h2>
                    <h1 className="text-4xl font-serif text-stone-900">The Ledger</h1>
                </div>
                <div className="flex gap-2">
                    <Button 
                        variant="outline" 
                        icon={downloading ? <Check size={18} /> : <Download size={18}/>}
                        onClick={handleExport}
                        className={downloading ? 'border-emerald-500 text-emerald-600 bg-emerald-50' : ''}
                    >
                        {downloading ? 'Exported' : 'Export CSV'}
                    </Button>
                </div>
            </div>

            <Card className="min-h-[600px]">
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search transactions..." 
                            className="w-full pl-12 pr-4 py-3 bg-stone-50 border-b border-stone-200 focus:outline-none focus:border-stone-400 transition-colors rounded-t-lg"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                        {['All', 'Sales', 'Materials', 'Grants', 'Lifestyle'].map(f => (
                            <button 
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${filter === f ? 'bg-stone-900 text-stone-50 shadow-lg' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* List */}
                <div className="space-y-2">
                    {filteredTransactions.map((tx, i) => (
                        <motion.div 
                            key={tx.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-center justify-between p-4 hover:bg-stone-50 rounded-xl transition-colors group border-b border-stone-100 last:border-0 cursor-pointer"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors ${tx.type === 'credit' ? 'bg-emerald-50 border-emerald-100 text-emerald-600 group-hover:bg-emerald-100' : 'bg-stone-50 border-stone-200 text-stone-500 group-hover:bg-stone-100'}`}>
                                    {tx.type === 'credit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                </div>
                                <div>
                                    <h4 className="font-medium text-stone-900 group-hover:translate-x-1 transition-transform duration-300">{tx.title}</h4>
                                    <p className="text-xs text-stone-500">{tx.category} • {tx.date}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-medium ${tx.type === 'credit' ? 'text-emerald-600' : 'text-stone-900'}`}>
                                    {tx.type === 'credit' ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                                </p>
                                <p className={`text-xs ${tx.status === 'Pending' ? 'text-orange-400' : 'text-stone-400'}`}>{tx.status}</p>
                            </div>
                        </motion.div>
                    ))}
                    
                    {filteredTransactions.length === 0 && (
                        <div className="text-center py-20 text-stone-400">
                            No transactions found for this category.
                        </div>
                    )}
                </div>
            </Card>
        </div>
    )
};

export default Transactions;