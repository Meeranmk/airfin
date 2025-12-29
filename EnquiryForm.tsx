
import React, { useState } from 'react';
import { X, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

interface EnquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const EnquiryForm: React.FC<EnquiryFormProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    messages: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      /**
       * INTEGRATION STEP:
       * Replace 'https://formspree.io/f/your-id' with your actual endpoint.
       * 1. Go to Formspree.io and create a free account.
       * 2. Create a "New Form" and copy the unique ID provided.
       * 3. Paste it here to receive all enquiry details directly in your email.
       */
      const response = await fetch('https://formspree.io/f/your-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setTimeout(() => {
          setStatus('idle');
          onClose();
          setFormData({ name: '', email: '', phone: '', subject: '', messages: '' });
        }, 3000);
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      // Revert to idle after 4 seconds to allow retry
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="w-full max-w-3xl max-h-[95vh] flex flex-col bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 relative">
        
        {/* Header Section */}
        <div className="bg-[#FF6B35] pt-10 pb-12 px-8 md:px-12 relative shrink-0">
          <h2 className="text-white text-3xl md:text-5xl font-bold tracking-tight">Quick Enquiry</h2>
          <div className="absolute top-0 right-0 h-16 w-16 md:h-20 md:w-20 bg-white rounded-bl-[2.5rem] hidden sm:block"></div>
          
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 md:top-5 md:right-5 p-2 text-slate-800 hover:bg-slate-100 rounded-full transition-colors z-20"
            disabled={status === 'sending'}
          >
            <X size={24} />
          </button>
        </div>

        {/* Success Message Overlay */}
        {status === 'success' && (
          <div className="absolute inset-0 z-50 bg-white/95 flex flex-col items-center justify-center text-center p-10 animate-in fade-in">
            <CheckCircle2 size={64} className="text-green-500 mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Inquiry Received</h3>
            <p className="text-slate-500">Your details have been sent successfully. Our team will contact you shortly.</p>
          </div>
        )}

        {/* Scrollable Form Body */}
        <div className="p-6 md:p-12 overflow-y-auto custom-scrollbar">
          <p className="text-slate-400 text-sm md:text-lg mb-8 md:mb-12 leading-relaxed">
            Please send us your inquiry, our team will get in touch with you
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 md:gap-y-8">
              <div className="space-y-2">
                <label className="block text-slate-700 font-bold text-base md:text-lg">Name <span className="text-red-500">*</span></label>
                <input 
                  required
                  disabled={status === 'sending'}
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#FF6B35]/20 focus:border-[#FF6B35] transition-all text-slate-800 disabled:bg-slate-50 disabled:text-slate-400"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-slate-700 font-bold text-base md:text-lg">Email <span className="text-red-500">*</span></label>
                <input 
                  required
                  disabled={status === 'sending'}
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#FF6B35]/20 focus:border-[#FF6B35] transition-all text-slate-800 disabled:bg-slate-50 disabled:text-slate-400"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-slate-700 font-bold text-base md:text-lg">Phone <span className="text-red-500">*</span></label>
                <input 
                  required
                  disabled={status === 'sending'}
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#FF6B35]/20 focus:border-[#FF6B35] transition-all text-slate-800 disabled:bg-slate-50 disabled:text-slate-400"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-slate-700 font-bold text-base md:text-lg">Subject</label>
                <input 
                  disabled={status === 'sending'}
                  type="text" 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#FF6B35]/20 focus:border-[#FF6B35] transition-all text-slate-800 disabled:bg-slate-50 disabled:text-slate-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-slate-700 font-bold text-base md:text-lg">Messages</label>
              <textarea 
                rows={3}
                disabled={status === 'sending'}
                value={formData.messages}
                onChange={(e) => setFormData({...formData, messages: e.target.value})}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#FF6B35]/20 focus:border-[#FF6B35] transition-all resize-none text-slate-800 disabled:bg-slate-50 disabled:text-slate-400"
              ></textarea>
            </div>

            {/* Error Message */}
            {status === 'error' && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-xl animate-in slide-in-from-top-2">
                <AlertCircle size={20} />
                <span className="text-sm font-semibold">Unable to send message. Please try again.</span>
              </div>
            )}

            <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-6 pt-4">
              <button 
                type="submit"
                disabled={status === 'sending'}
                className="w-full sm:w-auto px-12 md:px-16 py-3.5 md:py-4 bg-[#EF233C] text-white text-lg md:text-xl font-bold rounded-full hover:bg-red-600 transition-all active:scale-95 shadow-xl flex items-center justify-center space-x-3 disabled:bg-slate-400 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    <span>SENDING...</span>
                  </>
                ) : (
                  <span>SUBMIT</span>
                )}
              </button>
              <div className="text-slate-400 text-sm md:text-lg font-medium">
                <span className="text-red-500">*</span> Mandatory fields
              </div>
            </div>
          </form>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}</style>
    </div>
  );
};

export default EnquiryForm;
