
import React from 'react';
import { X, Menu } from 'lucide-react';
import { View } from './types';

interface HeaderProps {
  currentView: View;
  navigate: (view: View) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  openForm: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, navigate, isMenuOpen, setIsMenuOpen, openForm }) => (
  <>
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center">
          <button onClick={() => navigate('home')} className="flex flex-col text-left group">
            <span className="text-2xl font-bold text-blue-900 tracking-tight leading-none brand-font group-hover:text-blue-600 transition-colors">Air-Fin</span>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">Technical Services</span>
          </button>
          
          <div className="hidden md:flex space-x-8 items-center">
            {['about', 'services', 'values'].map((v) => (
              <button 
                key={v}
                onClick={() => navigate(v as View)}
                className={`text-sm font-bold transition-all uppercase tracking-wider ${
                  currentView === v ? 'text-blue-900' : 'text-slate-500 hover:text-blue-900'
                }`}
              >
                {v}
              </button>
            ))}
            <button 
              onClick={() => openForm()}
              className="bg-[#EF233C] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-red-600 transition-all shadow-lg active:scale-95 text-sm"
            >
              Get Expert Advice
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
    </nav>

    {isMenuOpen && (
      <div className="md:hidden fixed top-20 left-0 right-0 z-40 bg-white border-b border-slate-200 p-6 space-y-6 animate-in slide-in-from-top duration-300 shadow-xl">
        {['about', 'services', 'values'].map((v) => (
          <button 
            key={v}
            onClick={() => navigate(v as View)} 
            className={`block w-full text-left text-xl font-bold capitalize ${currentView === v ? 'text-blue-600' : 'text-slate-700'}`}
          >
            {v}
          </button>
        ))}
        <button 
          onClick={() => { openForm(); setIsMenuOpen(false); }}
          className="w-full py-4 bg-[#EF233C] text-white rounded-xl font-bold shadow-lg"
        >
          Consult an Expert
        </button>
      </div>
    )}
  </>
);

export default Header;
