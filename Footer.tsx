
import React from 'react';
import { View } from './types';

interface FooterProps {
  navigate: (view: View) => void;
  openForm: () => void;
}

const Footer: React.FC<FooterProps> = ({ navigate, openForm }) => (
  <footer className="bg-slate-950 text-white py-16 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
      <div className="grid md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-bold text-white tracking-tight mb-4">Air-Fin <span className="text-blue-500">Technical</span></div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
            Maximizing industrial uptime through specialized ACHE engineering and global technical services.
          </p>
        </div>
        <div>
          <h5 className="font-bold text-blue-500 mb-6 uppercase tracking-widest text-[10px]">Navigate</h5>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li><button onClick={() => navigate('home')} className="hover:text-white transition-colors">Home</button></li>
            <li><button onClick={() => navigate('about')} className="hover:text-white transition-colors">About Us</button></li>
            <li><button onClick={() => navigate('services')} className="hover:text-white transition-colors">Services</button></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold text-blue-500 mb-6 uppercase tracking-widest text-[10px]">Contact</h5>
          <p className="text-slate-400 text-sm mb-4">Air-Fin Technical Services Pvt Ltd</p>
          <button onClick={() => openForm()} className="text-blue-400 font-bold hover:underline">Quick Enquiry</button>
        </div>
      </div>
      <div className="mt-8 text-slate-500 text-[10px]">
        © 2024 Air-Fin Technical Services Pvt Ltd. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
