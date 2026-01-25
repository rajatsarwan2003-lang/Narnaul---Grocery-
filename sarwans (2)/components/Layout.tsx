
import React from 'react';
import { ModuleType } from '../types';
import { APP_NAME, OWNER_CREDIT } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeModule: ModuleType;
  onNavigate: (module: ModuleType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeModule, onNavigate }) => {
  const navItems: { label: string; id: ModuleType; icon: string }[] = [
    { label: 'Home', id: 'home', icon: '🏠' },
    { label: 'Community', id: 'community', icon: '🤝' },
    { label: 'Jobs', id: 'jobs', icon: '💼' },
    { label: 'Services', id: 'services', icon: '🛠️' },
    { label: 'Grocery', id: 'grocery', icon: '🛒' },
    { label: 'AI Songs', id: 'song-ai', icon: '🎵' },
    { label: 'AI Assistant', id: 'assistant', icon: '🤖' },
  ];

  const handleContactOwner = () => {
    const msg = encodeURIComponent("Hi Rajat, I want to discuss a business inquiry for Sarwans.");
    window.open(`https://wa.me/919991633635?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-indigo-950 text-white flex flex-col sticky top-0 md:h-screen z-50">
        <div className="p-6 text-2xl font-black border-b border-indigo-900/50 flex items-center gap-2">
          <span className="bg-white text-indigo-950 px-2 rounded-md shadow-lg">S</span>
          {APP_NAME}
        </div>
        
        <nav className="flex-1 p-4 flex flex-row md:flex-col gap-2 overflow-x-auto no-scrollbar md:overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${
                activeModule === item.id 
                  ? 'bg-indigo-700 shadow-xl border border-white/10' 
                  : 'hover:bg-indigo-900/50'
              }`}
            >
              <span>{item.icon}</span>
              <span className="font-semibold text-sm">{item.label}</span>
            </button>
          ))}

          <div className="md:mt-6 pt-4 border-t border-indigo-900/50 md:flex md:flex-col gap-2">
            <button
              onClick={handleContactOwner}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-600 hover:bg-green-700 transition-all text-white shadow-lg whitespace-nowrap"
            >
              <span>💬</span>
              <span className="font-bold text-sm">Contact Owner</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-indigo-900/50 text-[10px] text-indigo-300 leading-tight">
          <p className="font-bold text-white mb-1 uppercase tracking-widest text-[9px]">Founder & Owner</p>
          {OWNER_CREDIT}
        </div>
      </aside>

      <main className="flex-1 flex flex-col bg-slate-50 overflow-auto">
        <header className="bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-40 shadow-sm px-6">
          <h1 className="text-xl font-black text-slate-800 tracking-tight capitalize">
            {activeModule === 'home' ? `Welcome to ${APP_NAME}` : activeModule.replace('-', ' ')}
          </h1>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Narnaul, HR</span>
              <span className="text-xs font-bold text-green-600">APP STATUS: ACTIVE</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold border border-indigo-200">
              S
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 flex-1">
          {children}
        </div>

        <footer className="p-8 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <div>
              <p className="font-black text-slate-800 text-lg">{APP_NAME} Super App</p>
              <p className="text-slate-500 text-sm">{OWNER_CREDIT}</p>
            </div>
            <div className="flex gap-6 text-slate-400 text-xs font-bold uppercase tracking-widest">
              <button className="hover:text-indigo-600">Privacy</button>
              <button className="hover:text-indigo-600">Terms</button>
              <button className="hover:text-indigo-600">Support</button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Layout;
