
import React, { useState } from 'react';
import { MOCK_JOBS, PRICING, APP_NAME, OWNER_CREDIT } from '../constants';
import { Job } from '../types';
import { paymentService } from '../services/paymentService';
import SuccessModal from './SuccessModal';

const Jobs: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [isPosting, setIsPosting] = useState(false);
  const [isFeaturing, setIsFeaturing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({ title: '', company: '', location: '', salary: '', type: 'Full-time' });

  const handlePostJob = () => {
    if (isFeaturing) {
      paymentService.initiatePayment(PRICING.JOB_FEATURING, () => {
        finalizePost(true);
        setShowSuccess(true);
      });
    } else {
      finalizePost(false);
    }
  };

  const handleFeatureIndividual = (jobId: string) => {
    paymentService.initiatePayment(PRICING.JOB_FEATURING, () => {
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, isFeatured: true } : j));
      setShowSuccess(true);
    });
  };

  const finalizePost = (featured: boolean) => {
    const newJob: Job = {
      id: Date.now().toString(),
      ...formData,
      isFeatured: featured,
    };
    setJobs([newJob, ...jobs]);
    setIsPosting(false);
    setIsFeaturing(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Opportunity Board</h2>
          <p className="text-slate-500 font-medium text-sm">{OWNER_CREDIT}</p>
        </div>
        <button 
          onClick={() => setIsPosting(true)}
          className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
        >
          Post a Free Job
        </button>
      </div>

      <div className="grid gap-6">
        {jobs.map(job => (
          <div key={job.id} className={`p-8 rounded-[2rem] border transition-all ${
            job.isFeatured 
              ? 'bg-gradient-to-r from-yellow-50/50 to-white border-yellow-300 shadow-xl ring-4 ring-yellow-400/10 scale-[1.02] relative' 
              : 'bg-white border-slate-200 hover:border-indigo-300'
          }`}>
            {job.isFeatured && (
              <span className="absolute -top-3 left-8 bg-yellow-400 text-yellow-900 text-[10px] uppercase font-black px-4 py-1.5 rounded-full shadow-sm">
                ⭐ Premium Featured
              </span>
            )}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-black text-slate-800">{job.title}</h3>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-lg">🏢 {job.company}</span>
                  <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-lg">📍 {job.location}</span>
                  <span className="flex items-center gap-1.5 bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg font-bold">💰 {job.salary}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {!job.isFeatured && (
                  <button 
                    onClick={() => handleFeatureIndividual(job.id)}
                    className="bg-yellow-400 text-yellow-900 px-4 py-3 rounded-xl font-black text-xs hover:bg-yellow-500 transition-all shadow-md flex items-center gap-2"
                  >
                    <span>⭐</span> Feature This
                  </button>
                )}
                <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-black hover:bg-indigo-700 transition-all border-2 border-indigo-100 shadow-sm active:scale-95">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}

      {isPosting && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2.5rem] max-w-xl w-full p-10 shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-3xl font-black text-slate-800">Post New Job</h3>
              <button onClick={() => setIsPosting(false)} className="text-slate-300 hover:text-red-500 text-3xl font-light transition-colors">✕</button>
            </div>
            
            <div className="space-y-4">
              <input 
                className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-indigo-500 outline-none font-medium transition-all" 
                placeholder="Position Title"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
              <input 
                className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-indigo-500 outline-none font-medium transition-all" 
                placeholder="Company Name"
                value={formData.company}
                onChange={e => setFormData({...formData, company: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  className="bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-indigo-500 outline-none font-medium transition-all" 
                  placeholder="Location"
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                />
                <input 
                  className="bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-indigo-500 outline-none font-medium transition-all" 
                  placeholder="Salary"
                  value={formData.salary}
                  onChange={e => setFormData({...formData, salary: e.target.value})}
                />
              </div>
            </div>

            <button 
              onClick={() => setIsFeaturing(!isFeaturing)}
              className={`w-full p-6 rounded-2xl border-2 transition-all cursor-pointer text-left ${
                isFeaturing ? 'bg-yellow-50 border-yellow-400 shadow-inner' : 'bg-slate-50 border-slate-100'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isFeaturing ? 'bg-yellow-400 border-yellow-500' : 'bg-white border-slate-300'}`}>
                  {isFeaturing && <span className="text-white text-[10px]">✔</span>}
                </div>
                <div>
                  <p className="font-black text-slate-800">Feature on Front Page (₹{PRICING.JOB_FEATURING.price})</p>
                  <p className="text-slate-500 text-xs font-medium">Reach 10x more candidates instantly.</p>
                </div>
              </div>
            </button>

            <button 
              onClick={handlePostJob}
              className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl text-lg flex items-center justify-center gap-3"
            >
              {isFeaturing ? `Pay & Feature Job` : `Post Free Job`}
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-normal">
              Managed by {OWNER_CREDIT}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
