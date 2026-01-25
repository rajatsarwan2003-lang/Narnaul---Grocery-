
import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import AIAssistant from './components/AIAssistant';
import SongAI from './components/SongAI';
import Jobs from './components/Jobs';
import Grocery from './components/Grocery';
import Services from './components/Services';
import Community from './components/Community';
import SuccessModal from './components/SuccessModal';
import AdminDashboard from './components/AdminDashboard';
import { ModuleType, BannerAd, Transaction } from './types';
import { APP_NAME, FOUNDER, PRICING, MOCK_JOBS, OWNER_CREDIT, MOCK_BANNERS } from './constants';
import { paymentService } from './services/paymentService';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>('home');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isBookingBanner, setIsBookingBanner] = useState(false);
  const [bannerForm, setBannerForm] = useState({ name: '', phone: '' });
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  
  // Dynamic State for Banners and Transactions
  const [banners, setBanners] = useState<BannerAd[]>(MOCK_BANNERS);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 'pay_MOCK12345', amount: 1000, type: 'Weekly Banner Ad', date: new Date().toLocaleDateString(), status: 'Success' },
    { id: 'pay_MOCK67890', amount: 200, type: 'AI Song Creation', date: new Date().toLocaleDateString(), status: 'Success' },
    { id: 'pay_MOCK11223', amount: 300, type: 'Job Featuring', date: new Date().toLocaleDateString(), status: 'Success' },
  ]);

  // Handle hidden route detection
  useEffect(() => {
    if (window.location.pathname === '/admin-rajat') {
      setActiveModule('admin');
    }
  }, []);

  // Auto-slide logic
  useEffect(() => {
    if (activeModule !== 'home') return;
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [activeModule, banners]);

  const recordTransaction = (id: string, plan: any) => {
    const newTx: Transaction = {
      id,
      amount: plan.price,
      type: plan.name,
      date: new Date().toLocaleDateString(),
      status: 'Success'
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const handleBannerAction = useCallback((banner: BannerAd) => {
    switch (banner.action) {
      case 'booking':
        setIsBookingBanner(true);
        break;
      case 'whatsapp':
        const msg = encodeURIComponent(`Hi Rajat, I am interested in ${banner.title} for my business.`);
        window.open(`https://wa.me/919991633635?text=${msg}`, '_blank');
        break;
      case 'module':
        if (banner.targetModule) setActiveModule(banner.targetModule);
        break;
    }
  }, []);

  const handleBookBanner = () => {
    paymentService.initiatePayment(PRICING.BANNER_AD, (response) => {
      recordTransaction(response.razorpay_payment_id, PRICING.BANNER_AD);
      setIsBookingBanner(false);
      setShowSuccess(true);
    });
  };

  const renderHome = () => {
    return (
      <div className="space-y-12 pb-20">
        {/* Hero Carousel Section */}
        <section className="relative h-96 md:h-[32rem] bg-indigo-950 rounded-[3rem] overflow-hidden shadow-2xl group border-4 border-white/10">
          {/* Slides */}
          <div className="relative w-full h-full">
            {banners.map((b, idx) => (
              <div 
                key={b.id}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  idx === currentBannerIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                <img 
                  src={b.image} 
                  alt={b.title} 
                  className="w-full h-full object-cover opacity-40" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-indigo-950/20 to-transparent flex flex-col items-center justify-center text-white p-8 text-center">
                  {b.badge && (
                    <div className="bg-yellow-400 text-yellow-900 px-5 py-1.5 rounded-full text-[11px] font-black mb-6 shadow-xl animate-pulse tracking-widest uppercase">
                      {b.badge}
                    </div>
                  )}
                  <h2 className="text-4xl md:text-7xl font-black mb-2 drop-shadow-2xl tracking-tighter uppercase leading-none">
                    {b.subtitle}
                  </h2>
                  <h3 className="text-xl md:text-3xl font-bold mb-6 text-indigo-200 tracking-tight">
                    {b.title}
                  </h3>
                  <p className="text-base md:text-xl text-indigo-100 max-w-3xl mb-10 font-medium opacity-90 leading-relaxed drop-shadow-md">
                    {b.description}
                  </p>
                  <button 
                    onClick={() => handleBannerAction(b)}
                    className="bg-white text-indigo-950 px-12 py-4 rounded-[2rem] font-black hover:bg-indigo-50 transition-all shadow-2xl hover:scale-105 active:scale-95 text-lg"
                  >
                    {b.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length)}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-indigo-950 transition-all opacity-0 group-hover:opacity-100 z-20"
          >
            ←
          </button>
          <button 
            onClick={() => setCurrentBannerIndex((prev) => (prev + 1) % banners.length)}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-indigo-950 transition-all opacity-0 group-hover:opacity-100 z-20"
          >
            →
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {banners.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentBannerIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentBannerIndex ? 'w-10 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </section>

        {/* Grid Menu */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            { title: 'AI Studio', desc: 'Custom Music', price: `₹${PRICING.SONG_AI.price}`, color: 'from-purple-600 to-indigo-700', module: 'song-ai' as ModuleType, icon: '🎵' },
            { title: 'Community', desc: 'Local Social', price: 'Free Entry', color: 'from-rose-500 to-pink-600', module: 'community' as ModuleType, icon: '🤝' },
            { title: 'Jobs', desc: 'Career Hub', price: 'Free Post', color: 'from-blue-600 to-sky-700', module: 'jobs' as ModuleType, icon: '💼' },
            { title: 'Services', desc: 'Expert Pros', price: `₹${PRICING.SERVICE_LISTING.price} List`, color: 'from-amber-500 to-orange-600', module: 'services' as ModuleType, icon: '🛠️' },
            { title: 'Grocery', desc: '24/7 Fast', price: 'Fresh Daily', color: 'from-emerald-500 to-green-600', module: 'grocery' as ModuleType, icon: '🛒' },
          ].map(card => (
            <button 
              key={card.title}
              onClick={() => setActiveModule(card.module)}
              className={`group p-1 rounded-[2.5rem] bg-gradient-to-br ${card.color} shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-left h-full`}
            >
              <div className="bg-white/95 backdrop-blur-sm p-6 rounded-[calc(2.5rem-4px)] h-full flex flex-col justify-between">
                <div>
                  <div className="text-4xl mb-4 group-hover:rotate-12 transition-transform duration-300 origin-left">{card.icon}</div>
                  <h3 className="text-lg font-black text-slate-800 mb-1 leading-tight">{card.title}</h3>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{card.desc}</p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.2em]">{card.price}</span>
                  <span className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-indigo-600 transition-colors duration-300 text-xs">➔</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">Top Hires</h3>
              <button onClick={() => setActiveModule('jobs')} className="text-indigo-600 font-black hover:underline text-xs uppercase tracking-widest">Explore Board</button>
            </div>
            <div className="space-y-6">
              {MOCK_JOBS.filter(j => j.isFeatured).map(job => (
                <div key={job.id} className="p-8 bg-white rounded-[2rem] border-2 border-indigo-50 shadow-sm flex items-center justify-between hover:shadow-lg transition-all border-l-8 border-l-yellow-400">
                  <div>
                    <h4 className="text-xl font-black text-slate-800 tracking-tight">{job.title}</h4>
                    <p className="text-sm text-slate-500 font-bold mt-1 uppercase tracking-wider">{job.company} • {job.location}</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-slate-900 text-white font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest shadow-lg">{job.salary}</span>
                    <p className="text-[9px] text-slate-400 mt-3 font-black uppercase tracking-widest">VIP Featured</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-indigo-900 p-10 rounded-[3rem] shadow-2xl text-white relative overflow-hidden flex flex-col justify-center border-4 border-white/5">
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-6 leading-tight uppercase tracking-tight">Mission Statement</h3>
              <p className="text-indigo-100 text-lg leading-relaxed mb-10 font-medium italic opacity-80">
                "Building {APP_NAME} wasn't just about creating an app; it was about empowering every citizen of Narnaul with the tools to grow, connect, and succeed."
              </p>
              <div className="flex items-center gap-5">
                 <div className="w-16 h-16 rounded-2xl bg-white/10 border-2 border-white/20 flex items-center justify-center text-3xl shadow-2xl">👤</div>
                 <div>
                    <p className="font-black text-2xl tracking-tight">{FOUNDER}</p>
                    <p className="text-indigo-400 text-xs font-black uppercase tracking-[0.2em]">{OWNER_CREDIT.split(':')[1].trim()}</p>
                 </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Ad Booking Dialog */}
        {isBookingBanner && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[150] flex items-center justify-center p-4">
             <div className="bg-white rounded-[3rem] p-10 max-w-xl w-full shadow-2xl space-y-6 animate-in zoom-in duration-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-3xl font-black text-slate-800 tracking-tight">Book Front Page Ad</h3>
                  <button onClick={() => setIsBookingBanner(false)} className="text-slate-300 hover:text-red-500 text-3xl">✕</button>
                </div>
                <p className="text-slate-500 font-medium">Get maximum visibility for your brand in Narnaul.</p>
                
                <div className="space-y-4">
                  <input 
                    className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-bold" 
                    placeholder="Business Name" 
                    value={bannerForm.name}
                    onChange={e => setBannerForm({...bannerForm, name: e.target.value})}
                  />
                  <input 
                    className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-bold" 
                    placeholder="WhatsApp Number" 
                    value={bannerForm.phone}
                    onChange={e => setBannerForm({...bannerForm, phone: e.target.value})}
                  />
                </div>

                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                  <p className="text-xs text-indigo-700 font-black uppercase tracking-widest mb-1">Weekly Plan</p>
                  <p className="text-2xl font-black text-indigo-900">₹{PRICING.BANNER_AD.price} <span className="text-sm font-medium text-indigo-600">/ 7 Days</span></p>
                </div>

                <button 
                  onClick={handleBookBanner}
                  className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 shadow-xl text-lg tracking-tight active:scale-95 transition-all"
                >
                  Pay & Book Spot
                </button>
                <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">{OWNER_CREDIT}</p>
             </div>
          </div>
        )}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeModule) {
      case 'home': return renderHome();
      case 'jobs': return <Jobs />;
      case 'services': return <Services />;
      case 'grocery': return <Grocery />;
      case 'song-ai': return <SongAI />;
      case 'assistant': return <AIAssistant />;
      case 'community': return <Community />;
      case 'admin': return <AdminDashboard banners={banners} setBanners={setBanners} transactions={transactions} />;
      default: return renderHome();
    }
  };

  return (
    <Layout activeModule={activeModule} onNavigate={setActiveModule}>
      {renderContent()}
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </Layout>
  );
};

export default App;
