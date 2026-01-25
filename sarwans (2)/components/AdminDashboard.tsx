
import React, { useState } from 'react';
import { BannerAd, Transaction } from '../types';
import { PRICING, OWNER_CREDIT } from '../constants';

interface AdminDashboardProps {
  banners: BannerAd[];
  setBanners: (banners: BannerAd[]) => void;
  transactions: Transaction[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ banners, setBanners, transactions }) => {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [newBannerUrl, setNewBannerUrl] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'RS@2026') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid Access Key. Rajat only.');
    }
  };

  const handleUpdateSlider = () => {
    if (!newBannerUrl.trim()) return;
    const updated = [...banners];
    // Update the first banner's image as a proof of concept
    updated[0] = { ...updated[0], image: newBannerUrl };
    setBanners(updated);
    setNewBannerUrl('');
    alert('Hero Slider Image Updated Successfully!');
  };

  const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex items-center justify-center p-6 z-[999]">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-10 rounded-[3rem] shadow-2xl space-y-8 text-center">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-4xl mx-auto shadow-indigo-500/20 shadow-xl">
            🔐
          </div>
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight">Admin Portal</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">{OWNER_CREDIT}</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Master Password"
              className="w-full bg-slate-800 border-2 border-slate-700 p-5 rounded-2xl text-white outline-none focus:border-indigo-500 transition-all font-mono tracking-widest text-center"
            />
            {error && <p className="text-red-400 text-xs font-bold uppercase">{error}</p>}
            <button className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/10">
              Unlock Terminal
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20 animate-in fade-in duration-500">
      {/* Header Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue}`, icon: '💰', color: 'text-emerald-400' },
          { label: 'Active Users', value: '1,240', icon: '👥', color: 'text-indigo-400' },
          { label: 'Live Banners', value: banners.length.toString(), icon: '🖼️', color: 'text-amber-400' },
          { label: 'Pending Jobs', value: '12', icon: '📋', color: 'text-sky-400' },
        ].map(stat => (
          <div key={stat.label} className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-lg">
            <div className="text-2xl mb-4">{stat.icon}</div>
            <p className="text-slate-500 font-black uppercase tracking-widest text-[10px] mb-1">{stat.label}</p>
            <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Manage Banner Ads */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">🖼️</div>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Manage Banner Ads</h3>
          </div>
          
          <div className="space-y-6">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Update Primary Slider</p>
              <input 
                type="text" 
                value={newBannerUrl}
                onChange={(e) => setNewBannerUrl(e.target.value)}
                placeholder="Paste Image URL (e.g. https://...)"
                className="w-full bg-white border-2 border-slate-200 p-4 rounded-xl outline-none focus:border-indigo-500 transition-all font-medium"
              />
              <button 
                onClick={handleUpdateSlider}
                className="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg"
              >
                Update Global Slider
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Banners</p>
              {banners.map((b, i) => (
                <div key={b.id} className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl">
                  <img src={b.image} alt="" className="w-16 h-10 object-cover rounded-lg" />
                  <div className="flex-1">
                    <p className="font-bold text-slate-800 text-sm">{b.title}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{b.action}</p>
                  </div>
                  <button className="text-red-400 font-black text-xs px-3 py-1 hover:bg-red-50 rounded-lg">DEL</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Business Overview */}
        <div className="bg-slate-900 p-10 rounded-[3rem] shadow-2xl space-y-8 text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">📊</div>
            <h3 className="text-2xl font-black tracking-tight">Financial Overview</h3>
          </div>

          <div className="overflow-hidden border border-slate-800 rounded-3xl">
            <table className="w-full text-left">
              <thead className="bg-slate-800/50 text-slate-400 uppercase text-[10px] font-black tracking-widest">
                <tr>
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {transactions.length > 0 ? transactions.map(t => (
                  <tr key={t.id} className="text-sm font-medium hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-400">{t.id.substring(0, 10)}...</td>
                    <td className="px-6 py-4">{t.type}</td>
                    <td className="px-6 py-4 font-black">₹{t.amount}</td>
                    <td className="px-6 py-4">
                      <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                        {t.status}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-500 italic">No transactions recorded yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="bg-indigo-600/20 border border-indigo-500/20 p-6 rounded-3xl">
            <p className="text-indigo-400 text-xs font-black uppercase tracking-widest mb-1">Owner Message</p>
            <p className="text-indigo-100 text-sm leading-relaxed italic">
              "Maintain the platform standards. Narnaul depends on our efficiency. - Rajat"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
