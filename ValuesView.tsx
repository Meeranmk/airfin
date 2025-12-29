
import React from 'react';
import { Target, ShieldCheck, Globe, Clock, Settings } from 'lucide-react';
import PageHeader from './PageHeader';
import { View } from './types';

interface ValuesViewProps {
  navigate: (view: View) => void;
}

const ValuesView: React.FC<ValuesViewProps> = ({ navigate }) => (
  <div className="animate-in fade-in duration-500">
    <PageHeader 
      title="Corporate Values" 
      subtitle="Our commitment to quality, trust, and global responsibility defines every component we supply."
      currentView="values"
      navigate={navigate}
    />
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 mb-24">
          <div className="p-10 bg-blue-900 text-white rounded-[2.5rem] shadow-2xl">
            <Target className="mb-8 text-blue-400" size={48} />
            <h3 className="text-3xl font-bold mb-6">Mission Statement</h3>
            <p className="text-lg md:text-xl text-blue-100 leading-relaxed italic">
              "To ensure the supply of cost-effective ACHE spares and services to clients all over the world within the shortest possible timeframe, all while adhering to the AVL and maintaining unwavering quality."
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {[
              { icon: <ShieldCheck size={24} />, title: 'Quality First', desc: 'Strict compliance with engineering drawings.' },
              { icon: <Clock size={24} />, title: 'Efficiency', desc: 'Rapid logistics to minimize industrial downtime.' }
            ].map((v, i) => (
              <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 flex items-center space-x-6">
                <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 shrink-0">
                  {v.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{v.title}</h4>
                  <p className="text-slate-500 text-sm">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default ValuesView;
