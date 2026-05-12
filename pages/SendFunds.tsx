import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, User, Building, CreditCard, ChevronDown, Check } from 'lucide-react';
import { Card, Button, Input } from '../components/UiKit';

const RECIPIENTS = [
    { name: 'Art Supply Co.', iban: 'FR76 3000 ... 1234', type: 'business' },
    { name: 'Gallery Perrotin', iban: 'FR76 3000 ... 9876', type: 'business' },
    { name: 'Marco Rossi', iban: 'IT60 2000 ... 5555', type: 'personal' },
];

const SendFunds: React.FC = () => {
    const navigate = useNavigate();
    const [selectedRecipient, setSelectedRecipient] = useState<number | null>(null);
    const [amount, setAmount] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleConfirm = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-stone-500 font-medium uppercase tracking-wide text-sm">Transfers</h2>
                <h1 className="text-4xl font-serif text-stone-900">Send Funds</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Col: Form */}
                <div className="md:col-span-2 space-y-6">
                    {/* From Account */}
                    <Card className="relative overflow-hidden group cursor-pointer border-stone-200">
                         <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">From Account</span>
                            <ChevronDown size={16} className="text-stone-400" />
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-8 bg-stone-900 rounded flex items-center justify-center text-white text-xs font-serif italic">L</div>
                            <div>
                                <p className="font-medium text-stone-900">L'Atelier Black</p>
                                <p className="text-sm text-stone-500">**** 4921 • € 24,592.00 Available</p>
                            </div>
                        </div>
                    </Card>

                    {/* Recipient Selection */}
                    <Card>
                         <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Recipient</span>
                            <span className="text-xs text-stone-900 font-medium cursor-pointer hover:underline">+ New Beneficiary</span>
                        </div>
                        <div className="space-y-2">
                            {RECIPIENTS.map((r, i) => (
                                <div 
                                    key={i}
                                    onClick={() => setSelectedRecipient(i)}
                                    className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition-all ${selectedRecipient === i ? 'border-stone-900 bg-stone-50' : 'border-transparent hover:bg-stone-50 hover:border-stone-100'}`}
                                >
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedRecipient === i ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500'}`}>
                                        {r.type === 'business' ? <Building size={16} /> : <User size={16} />}
                                    </div>
                                    <div>
                                        <p className="font-medium text-stone-900 text-sm">{r.name}</p>
                                        <p className="text-xs text-stone-500">{r.iban}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Details */}
                    <Card>
                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2 block">Amount</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-serif text-stone-400">€</span>
                                    <input 
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full pl-10 pr-4 py-4 text-3xl font-serif bg-stone-50 rounded-xl border-b-2 border-stone-200 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>
                            <Input label="Reference (Optional)" placeholder="e.g. Invoice #2024-001" />
                        </div>
                    </Card>

                     <Button 
                        onClick={handleConfirm}
                        disabled={isSubmitting || !amount}
                        className="w-full py-4 text-lg"
                     >
                        {isSubmitting ? 'Processing...' : (
                            <span className="flex items-center gap-2">Confirm Transfer <ArrowRight size={20} /></span>
                        )}
                    </Button>
                </div>

                {/* Right Col: Summary */}
                <div className="md:col-span-1">
                    <Card className="sticky top-6 bg-stone-900 text-stone-50">
                        <h3 className="font-serif text-xl mb-6">Summary</h3>
                        <div className="space-y-4 text-sm text-stone-400">
                            <div className="flex justify-between">
                                <span>Transfer</span>
                                <span className="text-stone-200 font-medium">
                                    € {amount ? parseFloat(amount).toFixed(2) : '0.00'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span>Fees</span>
                                <span className="text-stone-200 font-medium">€ 0.00</span>
                            </div>
                             <div className="flex justify-between">
                                <span>Date</span>
                                <span className="text-stone-200 font-medium">Immediate</span>
                            </div>
                            <div className="h-px bg-stone-800 my-4"></div>
                            <div className="flex justify-between text-base">
                                <span className="text-stone-200">Total Debit</span>
                                <span className="font-serif font-bold text-white">
                                    € {amount ? parseFloat(amount).toFixed(2) : '0.00'}
                                </span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SendFunds;