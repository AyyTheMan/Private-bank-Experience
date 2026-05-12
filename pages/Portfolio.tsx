import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, Button } from '../components/UiKit';
import { Plus, ExternalLink, MoreVertical } from 'lucide-react';

const ASSETS = [
    { id: 1, title: 'The Silent Void', type: 'Physical Art', value: 12000, image: 'https://picsum.photos/seed/art1/400/300' },
    { id: 2, title: 'Neon Genesis', type: 'Digital NFT', value: 4500, image: 'https://picsum.photos/seed/art2/400/400' },
    { id: 3, title: 'Study in Scarlet', type: 'Physical Art', value: 800, image: 'https://picsum.photos/seed/art3/300/500' },
    { id: 4, title: 'AAPL Stock', type: 'Investment', value: 2400, image: null }, 
    { id: 5, title: 'Urban Decay', type: 'Physical Art', value: 15000, image: 'https://picsum.photos/seed/art4/400/300' },
    { id: 6, title: 'The Golden Ratio', type: 'Physical Art', value: 3200, image: 'https://picsum.photos/seed/art5/400/350' },
];

const Portfolio: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-stone-500 font-medium mb-1 uppercase tracking-wide text-sm">Asset Collection</h2>
                    <h1 className="text-4xl font-serif text-stone-900">Portfolio</h1>
                </div>
                <Link to="/add-asset">
                    <Button icon={<Plus size={18} />}>Add Asset</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Net Worth Summary Card */}
                <Card className="md:col-span-2 lg:col-span-1 bg-stone-900 text-stone-50 flex flex-col justify-center min-h-[200px] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-10 translate-x-10"></div>
                    <div className="relative z-10">
                        <h3 className="text-stone-400 uppercase tracking-widest text-xs font-semibold mb-3">Total Valuation</h3>
                        <div className="text-5xl font-serif mb-6">€ 37,900.00</div>
                        <div className="flex gap-6 text-sm text-stone-400 border-t border-white/10 pt-4">
                            <div className="flex flex-col">
                                <span className="text-xs uppercase tracking-wider mb-1">Physical</span>
                                <span className="text-stone-200">65%</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs uppercase tracking-wider mb-1">Digital</span>
                                <span className="text-stone-200">15%</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs uppercase tracking-wider mb-1">Liquid</span>
                                <span className="text-stone-200">20%</span>
                            </div>
                        </div>
                    </div>
                </Card>

                {ASSETS.map((asset, i) => (
                    <motion.div
                        key={asset.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="p-0 overflow-hidden h-full flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group border-stone-200">
                            {asset.image ? (
                                <div className="relative h-48 overflow-hidden">
                                    <img src={asset.image} alt={asset.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm">
                                        {asset.type}
                                    </div>
                                </div>
                            ) : (
                                <div className="h-48 bg-stone-100 flex items-center justify-center relative">
                                    <span className="font-serif text-stone-400 italic text-2xl">Liquid</span>
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm">
                                        {asset.type}
                                    </div>
                                </div>
                            )}
                            <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                                <div>
                                    <div className="flex justify-between items-start mb-1">
                                         <h3 className="font-serif text-xl text-stone-900 group-hover:text-stone-600 transition-colors">{asset.title}</h3>
                                        <MoreVertical size={16} className="text-stone-400 cursor-pointer hover:text-stone-900" />
                                    </div>
                                </div>
                                <div className="mt-6 flex justify-between items-end">
                                    <span className="text-lg font-medium">€ {asset.value.toLocaleString()}</span>
                                    <button className="p-2 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-900 transition-colors">
                                        <ExternalLink size={18} />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    )
};

export default Portfolio;