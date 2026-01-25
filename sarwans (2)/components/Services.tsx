
import React, { useState } from 'react';
import { MOCK_SERVICES, PRICING, APP_NAME, OWNER_CREDIT } from '../constants';
import { paymentService } from '../services/paymentService';
import SuccessModal from './SuccessModal';

const Services: React.FC = () => {
  const [showListingForm, setShowListingForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [services, setServices] = useState(MOCK_SERVICES);

  const handleListService = () => {
    paymentService.initiatePayment(PRICING.SERVICE_LISTING, () => {
      setShowListingForm(true);
      setShowSuccess(true);
    });
  };

  const handleFeatureIndividual = (serviceId: string) => {
    paymentService.initiatePayment(PRICING.SERVICE_LISTING, () => {
      // Logic to feature an existing service
      alert("This service has been queued for featuring!");
      setShowSuccess(true);
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl gap-8 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Expert Directory</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">{OWNER_CREDIT}</p>
        </div>
        <div className="relative z-10 flex flex-col items-center md:items-end gap-3">
          <button 
            onClick={handleListService}
            className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl hover:-translate-y-1"
          >
            List Your Service (₹{PRICING.SERVICE_LISTING.price})
          </button>
          <p className="text-sm text-slate-400 italic">Trusted by Narnaul's top professionals</p>
        </div>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(service => (
          <div key={service.id} className="bg-white p-8 rounded-[2rem] border border-slate-200 hover:border-indigo-400 transition-all hover:shadow-2xl group flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
                {service.category === 'Plumbing' ? '🔧' : service.category === 'Electrical' ? '⚡' : '📚'}
              </div>
              <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-black">
                ⭐ {service.rating}
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">{service.name}</h3>
            <span className="text-sm font-bold text-indigo-600 uppercase tracking-widest mt-1">{service.category}</span>
            
            <p className="text-slate-600 mt-4 leading-relaxed flex-1">
              {service.description}
            </p>
            
            <div className="mt-8 space-y-3">
              <a 
                href={`tel:${service.contact}`}
                className="w-full bg-slate-900 text-white font-black py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-lg active:scale-95"
              >
                <span>📞</span> CALL NOW
              </a>
              <button 
                onClick={() => handleFeatureIndividual(service.id)}
                className="w-full bg-yellow-50 text-yellow-700 border-2 border-yellow-200 font-bold py-3 rounded-xl text-sm hover:bg-yellow-100 transition-all"
              >
                Feature This Pro (₹200)
              </button>
            </div>
          </div>
        ))}
      </div>

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}

      {showListingForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-10 max-w-xl w-full shadow-2xl space-y-6">
             <h3 className="text-3xl font-black text-slate-800">Submit Expert Listing</h3>
             <div className="space-y-4">
                <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-medium" placeholder="Business Name" />
                <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-medium" placeholder="Phone Number" />
                <textarea className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-medium h-32" placeholder="Tell Narnaul about your expertise..."></textarea>
             </div>
             <button 
              onClick={() => setShowListingForm(false)}
              className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 shadow-xl"
             >
              Confirm Submission
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
