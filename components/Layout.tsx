import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CreditCard, 
  Palette, 
  Sparkles, 
  Settings, 
  LogOut, 
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

interface SidebarItemProps {
  to: string;
  icon: any;
  label: string;
  active: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon: Icon, label, active }) => (
  <Link to={to} className="block mb-2">
    <motion.div 
      className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors duration-300 ${active ? 'bg-stone-900 text-stone-50 shadow-lg' : 'text-stone-500 hover:bg-stone-200 hover:text-stone-900'}`}
      whileHover={{ x: 4 }}
    >
      <Icon size={20} strokeWidth={active ? 2.5 : 2} />
      <span className="font-medium">{label}</span>
    </motion.div>
  </Link>
);

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Gallery View', icon: LayoutDashboard },
    { path: '/transactions', label: 'Ledger', icon: CreditCard },
    { path: '/portfolio', label: 'Collection', icon: Palette },
    { path: '/muse', label: 'The Muse', icon: Sparkles },
  ];

  return (
    <div className="flex h-screen bg-[#fafaf9] overflow-hidden text-stone-900">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-stone-200 p-6 h-full z-20 shadow-xl">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center text-stone-50 font-serif italic font-bold text-xl">L</div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">L'Atelier</h1>
        </div>

        <nav className="flex-1">
          {navItems.map((item) => (
            <SidebarItem 
              key={item.path} 
              to={item.path} 
              icon={item.icon} 
              label={item.label} 
              active={location.pathname === item.path} 
            />
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-stone-100">
          <SidebarItem to="/settings" icon={Settings} label="Settings" active={location.pathname === '/settings'} />
          <Link to="/" className="block mt-2">
            <div className="flex items-center gap-4 px-4 py-3 rounded-xl text-stone-500 hover:text-red-500 hover:bg-red-50 transition-colors">
              <LogOut size={20} />
              <span className="font-medium">Sign Out</span>
            </div>
          </Link>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-stone-200 flex items-center justify-between px-4 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center text-stone-50 font-serif italic font-bold">L</div>
          <span className="font-bold text-xl font-serif text-stone-900">L'Atelier</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-stone-600">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 top-16 bg-white z-20 p-6 border-t border-stone-200"
          >
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <div key={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                  <SidebarItem 
                    to={item.path} 
                    icon={item.icon} 
                    label={item.label} 
                    active={location.pathname === item.path} 
                  />
                </div>
              ))}
              <hr className="my-4 border-stone-100"/>
               <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-500">
                    <LogOut size={20} />
                    <span className="font-medium">Sign Out</span>
                  </div>
                </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-full pt-16 md:pt-0 relative scroll-smooth bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-12">
          {children}
        </div>
      </main>
    </div>
  );
};