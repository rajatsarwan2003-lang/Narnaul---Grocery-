
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { musicService } from '../services/musicService';
import { paymentService } from '../services/paymentService';
import { PRICING, APP_NAME, OWNER_CREDIT } from '../constants';

const SongAI: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);

  const handleStartProcess = async () => {
    if (!prompt.trim()) return;
    
    paymentService.initiatePayment(PRICING.SONG_AI, (response) => {
      console.log("Payment Successful:", response.razorpay_payment_id);
      setIsPaymentComplete(true);
      generateContent();
    });
  };

  const generateContent = async () => {
    setIsGenerating(true);
    try {
      const lyricResult = await geminiService.generateSongLyrics(prompt);
      setLyrics(lyricResult);
      
      const audioResult = await musicService.generateMusic(prompt);
      setAudioUrl(audioResult);
    } catch (e) {
      alert("Error generating song. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden border-4 border-white/10">
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-2 flex items-center gap-3">
            <span>🎵</span> {APP_NAME} AI Studio
          </h2>
          <p className="text-indigo-100 font-medium opacity-80 mb-6">{OWNER_CREDIT}</p>
          
          <div className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your masterpiece (e.g., A celebratory song about Narnaul's growth...)"
              className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-white placeholder:text-white/40 focus:outline-none focus:ring-4 focus:ring-indigo-400 h-40 text-lg"
            />
            
            <button
              onClick={handleStartProcess}
              disabled={isGenerating}
              className="w-full bg-white text-indigo-700 font-black py-5 rounded-2xl hover:bg-indigo-50 transition-all shadow-xl text-xl flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <span className="w-5 h-5 border-4 border-indigo-700 border-t-transparent rounded-full animate-spin"></span>
                  Crafting Your Art...
                </>
              ) : (
                `Pay ₹${PRICING.SONG_AI.price} & Generate AI Song`
              )}
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-[100px]"></div>
      </div>

      {lyrics && (
        <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span>📜</span> AI Lyrics
            </h3>
            <pre className="whitespace-pre-wrap font-sans text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100 text-sm italic">
              {lyrics}
            </pre>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-3xl mb-4 text-indigo-600 shadow-inner">
              💿
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">AI Audio Track</h3>
            <p className="text-sm text-slate-500 mb-6">Generated uniquely for you by Sarwans Studio</p>
            
            {audioUrl ? (
              <audio controls src={audioUrl} className="w-full mb-6 ring-4 ring-indigo-50 rounded-full" />
            ) : (
              <div className="w-full h-12 bg-slate-100 animate-pulse rounded-full flex items-center justify-center text-xs text-slate-400 font-bold uppercase tracking-widest">
                Rendering 30s Track...
              </div>
            )}
            
            <div className="flex gap-2 w-full">
              <button className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-all">Download</button>
              <button className="flex-1 border-2 border-slate-200 font-bold py-3 rounded-xl hover:bg-slate-50 transition-all">Share</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SongAI;
