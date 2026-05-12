import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
    CreditCard, 
    FileText, 
    Shield, 
    Globe, 
    Key, 
    Smartphone, 
    Briefcase,
    Calendar,
    ArrowRight
} from 'lucide-react';
import { Card } from '../components/UiKit';

const SERVICES = [
    { icon: CreditCard, title: 'Card Control', desc: 'Manage limits, freeze cards, and view PINs.', link: '/card-control' },
    { icon: FileText, title: 'Documents', desc: 'Download monthly statements and tax reports.', link: '/documents' },
    { icon: Key, title: 'Concierge', desc: 'Access exclusive events and travel arrangements.', link: '/concierge' },
    { icon: Shield, title: 'Insurance', desc: 'Art restoration and studio insurance policies.', link: '/concierge' }, // Fallback to Concierge for now
    { icon: Globe, title: 'Foreign Exchange', desc: 'Real-time currency exchange for international sales.', link: '/dashboard' },
    { icon: Briefcase, title: 'Business Tools', desc: 'Invoicing and expense categorization.', link: '/dashboard' },
    { icon: Calendar, title: 'Appointments', desc: 'Schedule a meeting with your financial advisor.', link: '/concierge' },
    { icon: Smartphone, title: 'Device Pairing', desc: 'Manage trusted devices for 2FA.', link: '/settings' },
];

const Services: React.FC = () => {
    return (
         <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-stone-500 font-medium uppercase tracking-wide text-sm">Account Services</h2>
                <h1 className="text-4xl font-serif text-stone-900">All Services</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.map((s, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <Link to={s.link}>
                            <Card hover className="h-full flex flex-col justify-between cursor-pointer group">
                                <div>
                                    <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center text-stone-900 mb-4 group-hover:bg-stone-900 group-hover:text-stone-50 transition-colors">
                                        <s.icon size={24} />
                                    </div>
                                    <h3 className="font-serif text-xl text-stone-900 mb-2">{s.title}</h3>
                                    <p className="text-sm text-stone-500 leading-relaxed">{s.desc}</p>
                                </div>
                                <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-widest text-stone-400 group-hover:text-stone-900 transition-colors">
                                    Access <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Services;