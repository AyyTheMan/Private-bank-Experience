import React from 'react';
import { Star, MessageSquare, Calendar, Gift, Plane } from 'lucide-react';
import { Card, Button } from '../components/UiKit';

const OFFERS = [
    { title: 'Art Basel VIP Access', desc: 'Exclusive preview passes for the upcoming fair in Miami.', image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800', type: 'Event' },
    { title: 'Private Studio Tours', desc: 'Visit the private ateliers of emerging Parisian sculptors.', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800', type: 'Experience' },
    { title: 'Kyoto Art Retreat', desc: 'A curated 7-day journey through Japan’s ancient art districts.', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800', type: 'Travel' },
];

const Concierge: React.FC = () => {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-stone-500 font-medium uppercase tracking-wide text-sm">Lifestyle Services</h2>
                <h1 className="text-4xl font-serif text-stone-900">L'Atelier Concierge</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Offerings */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="font-serif text-2xl text-stone-900">Curated For You</h3>
                    <div className="grid grid-cols-1 gap-6">
                        {OFFERS.map((offer, i) => (
                             <div key={i} className="group relative overflow-hidden rounded-2xl h-64 cursor-pointer">
                                <img src={offer.image} alt={offer.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-8 text-white">
                                    <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-wider mb-2">{offer.type}</span>
                                    <h4 className="font-serif text-2xl mb-1">{offer.title}</h4>
                                    <p className="text-stone-300 text-sm max-w-md">{offer.desc}</p>
                                </div>
                             </div>
                        ))}
                    </div>
                </div>

                {/* Contact / Chat */}
                <div className="space-y-6">
                    <Card className="bg-stone-900 text-stone-50 h-auto">
                        <Star className="text-yellow-400 mb-4" fill="currentColor" />
                        <h3 className="font-serif text-xl mb-2">Dedicated Liaison</h3>
                        <p className="text-stone-400 text-sm mb-6">Your personal manager, Jean-Luc, is available to arrange logistics, acquisitions, and travel.</p>
                        <Button className="w-full bg-white text-stone-900 hover:bg-stone-200">
                            <MessageSquare size={16} /> Chat with Jean-Luc
                        </Button>
                    </Card>

                    <Card>
                        <h3 className="font-serif text-lg text-stone-900 mb-4">Quick Requests</h3>
                        <div className="space-y-3">
                            <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-stone-100 hover:bg-stone-50 hover:border-stone-200 transition-all text-left">
                                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                                    <Plane size={14} />
                                </div>
                                <span className="text-sm font-medium text-stone-700">Book Flights</span>
                            </button>
                            <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-stone-100 hover:bg-stone-50 hover:border-stone-200 transition-all text-left">
                                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                                    <Calendar size={14} />
                                </div>
                                <span className="text-sm font-medium text-stone-700">Restaurant Reservation</span>
                            </button>
                             <button className="w-full flex items-center gap-3 p-3 rounded-lg border border-stone-100 hover:bg-stone-50 hover:border-stone-200 transition-all text-left">
                                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                                    <Gift size={14} />
                                </div>
                                <span className="text-sm font-medium text-stone-700">Send a Gift</span>
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Concierge;