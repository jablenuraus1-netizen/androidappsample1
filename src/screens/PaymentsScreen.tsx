import React, { useState } from 'react';
import { useComalo } from '../context/ComaloContext';
import { CreditCard, Check, Plus, Trash2 } from 'lucide-react';

export const PaymentsScreen: React.FC = () => {
  const { payments, selectPayment, addCard, deletePayment } = useComalo();
  const [showAdd, setShowAdd] = useState(false);
  const [last4, setLast4] = useState('8832');
  const [exp, setExp] = useState('12/28');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!last4 || !exp) return;
    addCard(last4, exp);
    setShowAdd(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Payment Methods</h2>
          <p className="text-xs text-stone-400 mt-0.5">Secure cards & tap to pay</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Card</span>
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleSave} className="bg-stone-900 border border-orange-500/40 rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 className="font-bold text-white text-base">Add New Credit / Debit Card</h3>
          <div>
            <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Card Last 4 Digits</label>
            <input
              type="text"
              maxLength={4}
              value={last4}
              onChange={e => setLast4(e.target.value)}
              required
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Expiration (MM/YY)</label>
            <input
              type="text"
              value={exp}
              onChange={e => setExp(e.target.value)}
              required
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="flex-1 py-3 rounded-xl bg-stone-800 text-stone-300 font-bold text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm shadow-lg"
            >
              Save Card
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {payments.map(pay => (
          <div
            key={pay.id}
            onClick={() => selectPayment(pay.id)}
            className={`p-6 rounded-3xl border cursor-pointer transition-all flex items-center justify-between ${
              pay.selected
                ? 'bg-orange-950/20 border-orange-500 shadow-xl'
                : 'bg-stone-900/90 border-stone-800 hover:border-stone-700'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${pay.selected ? 'bg-orange-600 text-white' : 'bg-stone-800 text-stone-400'}`}>
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-white text-lg">{pay.label}</h3>
                  {pay.selected && (
                    <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-[10px] font-bold">Default</span>
                  )}
                </div>
                <p className="text-sm text-stone-300 mt-1">{pay.sub}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {pay.isCard && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deletePayment(pay.id);
                  }}
                  className="p-2 text-stone-500 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <div className={`w-7 h-7 rounded-full flex items-center justify-center border ${pay.selected ? 'bg-orange-600 border-orange-500 text-white' : 'border-stone-700'}`}>
                {pay.selected && <Check className="w-4 h-4" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
