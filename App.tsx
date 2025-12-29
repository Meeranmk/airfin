
import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import HomeView from './HomeView';
import AboutView from './AboutView';
import ServicesView from './ServicesView';
import ValuesView from './ValuesView';
import EnquiryForm from './EnquiryForm';
import { View } from './types';
import { Mail } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      <Header 
        currentView={currentView} 
        navigate={setCurrentView} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen}
        openForm={() => setIsFormOpen(true)}
      />

      <main className="flex-grow">
        {currentView === 'home' && <HomeView navigate={setCurrentView} openForm={() => setIsFormOpen(true)} />}
        {currentView === 'about' && <AboutView navigate={setCurrentView} />}
        {currentView === 'services' && <ServicesView navigate={setCurrentView} />}
        {currentView === 'values' && <ValuesView navigate={setCurrentView} />}
      </main>

      <Footer navigate={setCurrentView} openForm={() => setIsFormOpen(true)} />

      {!isFormOpen && (
        <button 
          onClick={() => setIsFormOpen(true)}
          className="fixed bottom-6 right-6 p-4 bg-[#FF6B35] text-white rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all z-40 group flex items-center space-x-3"
        >
          <Mail size={20} />
          <span className="font-bold text-xs tracking-wide">Quick Enquiry</span>
        </button>
      )}

      <EnquiryForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
};

export default App;
