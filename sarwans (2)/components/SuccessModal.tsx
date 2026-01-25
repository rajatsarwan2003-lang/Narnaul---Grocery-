
import React from 'react';
import { OWNER_CREDIT } from '../constants';

interface SuccessModalProps {
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ onClose }) => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919991633635', '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[200] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl text-center space-y-8 relative overflow-hidden border-4 border-green-400/20">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-5xl mx-auto shadow-inner border border-green-200">
          ✅
        </div>
        
        <div className="space-y-4">
          <h2 className="text-3xl font-black text-slate-800 leading-tight tracking-tight">Payment Successful!</h2>
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 italic text-slate-600 leading-relaxed font-medium">
            "Thank you! {OWNER_CREDIT} will contact you shortly to set up your featured spot. You can also directly WhatsApp him at 9991633635 with your details."
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={handleWhatsApp}
            className="w-full bg-green-600 text-white font-black py-5 rounded-2xl hover:bg-green-700 shadow-xl transition-all flex items-center justify-center gap-3 text-lg"
          >
            <span>💬</span> Message on WhatsApp
          </button>
          <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-slate-800 transition-all"
          >
            Return to App
          </button>
        </div>

        {/* Decorative branding */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
      </div>
    </div>
  );
};

export default SuccessModal;
