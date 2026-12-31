import React, { useState } from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed } from '../data/comaloDb';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, Send } from 'lucide-react';

export const HelpScreen: React.FC = () => {
  const { expandedFaq, setFaqExpanded, showMessage } = useComalo();
  const [msg, setMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) return;
    showMessage('Message sent to Comalo Support!');
    setMsg('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">Help & FAQ</h2>
        <p className="text-xs text-stone-400 mt-0.5">We're here to help with your orders and points</p>
      </div>

      {/* Support Contact Form */}
      <form onSubmit={handleSubmit} className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-4 shadow-md">
        <h3 className="font-extrabold text-white text-sm uppercase tracking-wider flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-orange-500" />
          <span>Contact Support</span>
        </h3>
        <textarea
          rows={3}
          placeholder="Describe your question or issue with an order..."
          value={msg}
          onChange={e => setMsg(e.target.value)}
          required
          className="w-full bg-stone-950 border border-stone-800 rounded-2xl p-4 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-orange-500 resize-none"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg"
          >
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </button>
        </div>
      </form>

      {/* FAQ Accordion */}
      <div className="space-y-4 pt-2">
        <h3 className="font-extrabold text-white text-sm uppercase tracking-wider">Frequently Asked Questions</h3>
        <div className="space-y-3">
          {ComaloSeed.faqs.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div
                key={idx}
                onClick={() => setFaqExpanded(idx)}
                className="bg-stone-900/90 border border-stone-800 rounded-3xl p-5 cursor-pointer transition-all shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">{faq.question}</h4>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-orange-400" /> : <ChevronDown className="w-5 h-5 text-stone-500" />}
                </div>
                {isOpen && (
                  <p className="text-xs text-stone-300 mt-3 pt-3 border-t border-stone-800 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
