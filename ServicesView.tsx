
import React from 'react';
import { Wrench, ChevronRight, Cpu } from 'lucide-react';
import PageHeader from './PageHeader';
import { View } from './types';

interface ServicesViewProps {
  navigate: (view: View) => void;
}

const ServicesView: React.FC<ServicesViewProps> = ({ navigate }) => (
  <div className="animate-in fade-in duration-500">
    <PageHeader 
      title="ACHE Spares & Services" 
      subtitle="Specialized maintenance and rapid component supply to maximize your equipment's operational life."
      currentView="services"
      navigate={navigate}
    />
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="w-16 h-16 bg-blue-900 text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl">
              <Wrench size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Finned Tube Replacement (Re-tubing)</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Re-tubing is a critical maintenance procedure that restores the heat transfer efficiency of your ACHE without the cost of complete unit replacement.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Condition Assessment', desc: 'Non-destructive testing to evaluate tube wall integrity.' },
                { title: 'Tube-to-Sheet Joints', desc: 'Specialized expansion and welding techniques adhering to ASME standards.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="mt-1 p-1 bg-blue-100 text-blue-600 rounded">
                    <ChevronRight size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-[2.5rem]">
            <h3 className="text-xl font-bold mb-6 flex items-center"><Cpu className="mr-2 text-blue-600" /> Technical Capabilities</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Tube Sizes', val: 'Standard & Custom' },
                { label: 'Fin Types', val: 'Extruded, G, L' },
                { label: 'Metallurgy', val: 'CS, SS, Duplex' },
                { label: 'Method', val: 'Expansion/Welding' }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                  <span className="text-blue-600 font-bold block mb-1">{item.label}</span>
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default ServicesView;
