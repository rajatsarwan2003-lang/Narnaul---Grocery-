
import React, { useState, useEffect } from 'react';
import { Message } from '../types';
import { APP_NAME, OWNER_CREDIT } from '../constants';

const Community: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'community', user: 'System', text: `Welcome to the ${APP_NAME} Community! Chat freely and connect with your neighbors in Narnaul.`, timestamp: Date.now() },
    { role: 'community', user: 'Rajat Sarwan', text: `Namaste Narnaul! I hope this platform helps everyone connect.`, timestamp: Date.now() - 100000 },
  ]);
  const [input, setInput] = useState('');
  const [showCall, setShowCall] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: Message = { role: 'community', user: 'You', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
  };

  const startCall = () => {
    setShowCall(true);
    // Jitsi initialization happens via the script in index.html
    setTimeout(() => {
      const domain = '8x8.vc';
      const options = {
        roomName: `vpaas-magic-cookie-8877665544332211/SarwansCommunity-${Math.floor(Math.random() * 1000)}`,
        width: '100%',
        height: '100%',
        parentNode: document.querySelector('#jitsi-container'),
        userInfo: {
          displayName: 'Sarwans User'
        }
      };
      // @ts-ignore
      new window.JitsiMeetExternalAPI(domain, options);
    }, 500);
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6 h-[75vh]">
      {/* Social Feed */}
      <div className="flex-1 bg-white rounded-3xl shadow-xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="p-6 bg-indigo-600 text-white flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">Local Community Feed</h2>
            <p className="text-xs text-indigo-100">{OWNER_CREDIT}</p>
          </div>
          <button 
            onClick={startCall}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2"
          >
            <span>📞</span> Join Voice/Video Room
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.user === 'You' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-4 rounded-2xl shadow-sm ${
                msg.user === 'You' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800 border border-slate-200'
              }`}>
                <p className="text-[10px] font-bold opacity-70 mb-1">{msg.user}</p>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-slate-200 flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Share an update or say hi..." 
            className="flex-1 bg-slate-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            onClick={sendMessage}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700"
          >
            Send
          </button>
        </div>
      </div>

      {/* Jitsi Overlay */}
      {showCall && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col">
          <div className="p-4 flex justify-between items-center text-white">
            <span className="font-bold">{APP_NAME} Secure Meeting</span>
            <button 
              onClick={() => setShowCall(false)}
              className="bg-red-500 px-6 py-2 rounded-full font-bold hover:bg-red-600"
            >
              End Call
            </button>
          </div>
          <div id="jitsi-container" className="flex-1 bg-slate-900"></div>
        </div>
      )}
    </div>
  );
};

export default Community;
