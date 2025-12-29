
import React from 'react';
import { HardHat } from 'lucide-react';
import PageHeader from './PageHeader';
import { View } from './types';

interface AboutViewProps {
  navigate: (view: View) => void;
}

const AboutView: React.FC<AboutViewProps> = ({ navigate }) => (
  <div className="animate-in fade-in duration-500">
    <PageHeader 
      title="Engineering Excellence" 
      subtitle="Air-Fin Technical Services was established to bridge the gap between complex engineering needs and rapid industrial supply."
      currentView="about"
      navigate={navigate}
    />
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Foundation</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Founded by a cohesive group of professionals, each bringing over twenty years of experience within the Heat Transfer Industry, Air-Fin Technical Services (AFTS) stands as a beacon of reliability.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-blue-600 font-bold text-3xl mb-1">20+</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Years Experience</div>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-blue-600 font-bold text-3xl mb-1">Global</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Service reach</div>
              </div>
            </div>
          </div>
          <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative">
            <HardHat className="text-blue-500/10 absolute bottom-10 right-10" size={120} />
            <h3 className="text-2xl font-bold mb-8">Our Leadership Expertise</h3>
            <ul className="space-y-6">
              {[
                { title: 'Project Management', desc: 'Expert handling of large-scale industrial heat transfer projects.' },
                { title: 'Planning & Strategy', desc: 'Optimizing turnaround times for critical maintenance.' },
                { title: 'Procurement Specialists', desc: 'Global sourcing of high-grade ACHE components.' }
              ].map((item, i) => (
                <li key={i} className="flex space-x-4">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <div>
                    <h4 className="font-bold text-blue-400">{item.title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default AboutView;
