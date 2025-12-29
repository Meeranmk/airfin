
import React from 'react';
import { Wrench, ArrowRight, Globe, Settings, ShieldCheck, ChevronRight } from 'lucide-react';
import { View } from './types';

interface HomeViewProps {
  navigate: (view: View) => void;
  openForm: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ navigate, openForm }) => (
  <>
    <section className="relative py-20 lg:py-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-sm font-bold tracking-widest uppercase mb-6">
              Established 2024
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Specialized Solutions for <span className="text-blue-400">ACHE</span> Systems.
            </h1>
            <p className="text-lg text-slate-300 mb-10 max-w-xl leading-relaxed">
              Precision engineering, rapid spares supply, and global technical services for Air-Cooled Heat Exchangers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => navigate('services')} className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center justify-center">
                Our Services <ArrowRight className="ml-2" size={20} />
              </button>
              <button onClick={() => openForm()} className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-all backdrop-blur-sm">
                Quick Enquiry
              </button>
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="relative w-full max-w-md aspect-square bg-gradient-to-br from-blue-900/40 to-slate-900/40 border border-white/10 rounded-[3rem] p-12 flex flex-col justify-center items-center text-center">
              <Wrench size={120} className="text-blue-500 mb-8 animate-pulse" />
              <div className="text-4xl font-bold text-white mb-2">20+ Years</div>
              <div className="text-blue-400 font-semibold uppercase tracking-widest text-xs">Technical Expertise</div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {[
          { id: 'about', icon: <Globe size={24} />, title: 'Global Expertise', desc: 'Industry veterans with deep roots in global heat transfer supply chains.', color: 'bg-blue-600' },
          { id: 'services', icon: <Settings size={24} />, title: 'Technical Precision', desc: 'From finned tube replacement to full erection, we maximize uptime.', color: 'bg-slate-900' },
          { id: 'values', icon: <ShieldCheck size={24} />, title: 'Trusted Quality', desc: 'Strict adherence to AVL standards and Quality First principles.', color: 'bg-blue-100 text-blue-600' }
        ].map((item) => (
          <div key={item.id} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 group hover:border-blue-200 transition-all cursor-pointer" onClick={() => navigate(item.id as View)}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg ${item.color} ${!item.color.includes('text') ? 'text-white shadow-blue-600/20' : ''}`}>
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
            <p className="text-slate-500 mb-4 text-sm leading-relaxed">{item.desc}</p>
            <span className="text-blue-600 font-bold text-sm flex items-center">Learn More <ChevronRight size={16} /></span>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default HomeView;
