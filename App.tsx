import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Muse from './pages/Muse';
import Transactions from './pages/Transactions';
import Portfolio from './pages/Portfolio';
import Settings from './pages/Settings';
import SendFunds from './pages/SendFunds';
import AddAsset from './pages/AddAsset';
import Services from './pages/Services';
import CardControl from './pages/CardControl';
import Documents from './pages/Documents';
import Concierge from './pages/Concierge';
import { AnimatePresence, motion } from 'framer-motion';

// Wrapper to apply layout only to authorized pages and handle transitions
const RouteHandler = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/';

  if (isLoginPage) {
    return (
      <AnimatePresence mode='wait'>
         <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Login />} />
         </Routes>
      </AnimatePresence>
    );
  }

  return (
    <Layout>
      <AnimatePresence mode='wait'>
        <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="h-full"
        >
          <Routes location={location}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/muse" element={<Muse />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/send-funds" element={<SendFunds />} />
            <Route path="/add-asset" element={<AddAsset />} />
            <Route path="/services" element={<Services />} />
            <Route path="/card-control" element={<CardControl />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/concierge" element={<Concierge />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <RouteHandler />
    </Router>
  );
};

export default App;