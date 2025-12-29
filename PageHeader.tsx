
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { View } from './types';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  currentView: View;
  navigate: (view: View) => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, currentView, navigate }) => (
  <div className="bg-slate-900 py-12 lg:py-24 text-white relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 pointer-events-none">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 blur-[100px] rounded-full"></div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <nav className="flex items-center space-x-2 text-sm text-blue-400 mb-4">
        <button onClick={() => navigate('home')} className="hover:text-white transition-colors">Home</button>
        <ChevronRight size={14} />
        <span className="text-slate-400 capitalize">{currentView}</span>
      </nav>
      <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{title}</h1>
      <p className="text-lg md:text-xl text-slate-400 max-w-2xl">{subtitle}</p>
    </div>
  </div>
);

export default PageHeader;
