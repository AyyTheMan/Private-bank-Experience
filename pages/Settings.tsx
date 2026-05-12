import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Input } from '../components/UiKit';
import { User, Bell, Wallet, LogOut } from 'lucide-react';

const Settings: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="max-w-3xl mx-auto space-y-8">
             <div>
                <h2 className="text-stone-500 font-medium mb-1 uppercase tracking-wide text-sm">Configuration</h2>
                <h1 className="text-4xl font-serif text-stone-900">Settings</h1>
            </div>

            <Card>
                <div className="flex items-center gap-6 mb-8 border-b border-stone-100 pb-8">
                    <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center text-4xl font-serif italic text-stone-400 border-4 border-white shadow-lg">
                        EV
                    </div>
                    <div>
                        <h3 className="text-2xl font-serif text-stone-900">Elena Voscova</h3>
                        <p className="text-stone-500">Professional Artist Account</p>
                        <Button variant="ghost" className="px-0 py-0 h-auto mt-2 text-stone-900 hover:bg-transparent hover:underline">Change Avatar</Button>
                    </div>
                </div>

                <div className="space-y-8">
                    <section>
                        <h4 className="flex items-center gap-2 font-medium text-stone-900 mb-4">
                            <User size={18} /> Personal Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Full Name" defaultValue="Elena Voscova" />
                            <Input label="Artistic Alias" defaultValue="Elena V." />
                            <Input label="Email Address" defaultValue="elena@atelier.art" />
                            <Input label="Phone" defaultValue="+33 6 12 34 56 78" />
                        </div>
                    </section>

                    <section>
                        <h4 className="flex items-center gap-2 font-medium text-stone-900 mb-4">
                            <Wallet size={18} /> Financial Preferences
                        </h4>
                        <div className="flex items-center justify-between p-4 bg-stone-50 rounded-lg mb-2 border border-stone-100">
                            <div>
                                <p className="font-medium text-stone-900">Primary Currency</p>
                                <p className="text-xs text-stone-500">Used for all valuations</p>
                            </div>
                            <span className="font-serif text-lg bg-white px-3 py-1 rounded shadow-sm border border-stone-200">EUR (€)</span>
                        </div>
                         <div className="flex items-center justify-between p-4 bg-stone-50 rounded-lg border border-stone-100">
                            <div>
                                <p className="font-medium text-stone-900">Tax Residence</p>
                            </div>
                            <span className="font-medium bg-white px-3 py-1 rounded shadow-sm border border-stone-200 text-sm">France 🇫🇷</span>
                        </div>
                    </section>

                     <section>
                        <h4 className="flex items-center gap-2 font-medium text-stone-900 mb-4">
                            <Bell size={18} /> Notifications
                        </h4>
                        <div className="space-y-2">
                             {['Large Deposit Alerts', 'Grant Deadlines', 'Weekly Muse Digest'].map(item => (
                                 <div key={item} className="flex items-center justify-between p-3 hover:bg-stone-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-stone-100">
                                     <span className="text-stone-700">{item}</span>
                                     <div className="w-10 h-6 bg-stone-900 rounded-full relative cursor-pointer">
                                         <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                     </div>
                                 </div>
                             ))}
                        </div>
                    </section>

                     <div className="pt-6 border-t border-stone-100 flex justify-end gap-4">
                        <Button 
                            variant="outline" 
                            className="border-red-200 text-red-500 hover:border-red-500 hover:text-red-600 hover:bg-red-50"
                            onClick={() => navigate('/')}
                        >
                            <LogOut size={16} className="mr-2"/> Log Out
                        </Button>
                        <Button>Save Changes</Button>
                     </div>
                </div>
            </Card>
        </div>
    )
};

export default Settings;