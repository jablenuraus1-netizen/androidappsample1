import React, { useState } from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed, getItemImage } from '../data/comaloDb';
import { ArrowLeft, Star, Flame, Plus, Minus, Check } from 'lucide-react';

export const ItemDetailScreen: React.FC = () => {
  const { activeItemId, goBack, addToBag } = useComalo();
  const item = ComaloSeed.menuItems.find(m => m.id === activeItemId) || ComaloSeed.menuItems[0];

  const [qty, setQty] = useState(1);
  const [heat, setHeat] = useState('Medium');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [leaveOut, setLeaveOut] = useState<string[]>([]);
  const [note, setNote] = useState('');

  const heatLevels = ['Mild', 'Medium', 'Hot', 'Fire'];

  const toggleExtra = (id: string) => {
    setSelectedExtras(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleLeaveOut = (topping: string) => {
    setLeaveOut(prev => prev.includes(topping) ? prev.filter(x => x !== topping) : [...prev, topping]);
  };

  const extrasCost = selectedExtras.reduce((acc, id) => {
    const ex = ComaloSeed.extras.find(e => e.id === id);
    return acc + (ex ? ex.price : 0);
  }, 0);

  const unitPrice = item.price + extrasCost;
  const totalPrice = unitPrice * qty;

  const handleAdd = () => {
    addToBag(item, qty, heat, selectedExtras, leaveOut, note);
    goBack();
  };

  return (
    <div className="max-w-2xl mx-auto pb-24 space-y-6">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={goBack}
          className="p-2.5 rounded-full bg-stone-900 border border-stone-800 text-stone-200 hover:bg-stone-800 flex items-center gap-2 text-sm font-bold px-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">{item.category}</span>
      </div>

      {/* Hero Image */}
      <div className="w-full h-72 rounded-3xl overflow-hidden bg-stone-900 border border-stone-800 shadow-2xl relative">
        <img src={getItemImage(item.imageKey)} alt={item.name} className="w-full h-full object-cover" />
        {item.badge && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-500 text-stone-950 text-xs font-black shadow-lg">
            {item.badge}
          </span>
        )}
      </div>

      {/* Title & Description */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-3">
        <div className="flex items-start justify-between">
          <h1 className="text-2xl font-black text-white">{item.name}</h1>
          <span className="text-2xl font-black text-orange-400">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-stone-300 text-sm leading-relaxed">{item.description}</p>
        <div className="flex items-center gap-4 pt-2 text-xs font-bold text-stone-400">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-white">{item.rating}</span>
            <span>({item.reviews} reviews)</span>
          </div>
          <span>•</span>
          <span>{item.kcal} kcal</span>
        </div>
      </div>

      {/* Heat Level Selector */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-3">
        <h3 className="font-bold text-white flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-500" />
          <span>Spice Level</span>
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {heatLevels.map(lvl => (
            <button
              key={lvl}
              onClick={() => setHeat(lvl)}
              className={`py-3 rounded-2xl text-xs font-bold transition-all border ${
                heat === lvl
                  ? 'bg-orange-600 border-orange-500 text-white shadow-lg'
                  : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Extras */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-3">
        <h3 className="font-bold text-white">Add Extras</h3>
        <div className="space-y-2">
          {ComaloSeed.extras.map(ex => {
            const isChecked = selectedExtras.includes(ex.id);
            return (
              <div
                key={ex.id}
                onClick={() => toggleExtra(ex.id)}
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  isChecked ? 'bg-orange-950/30 border-orange-500/50 text-white' : 'bg-stone-950 border-stone-800 text-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-lg flex items-center justify-center border ${isChecked ? 'bg-orange-600 border-orange-500 text-white' : 'border-stone-700'}`}>
                    {isChecked && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-sm font-semibold">{ex.name}</span>
                </div>
                <span className="text-sm font-bold text-stone-400">+${ex.price.toFixed(2)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Leave Out */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-3">
        <h3 className="font-bold text-white">Leave Out</h3>
        <div className="grid grid-cols-2 gap-2">
          {ComaloSeed.leaveOutOptions.map(topping => {
            const isExcluded = leaveOut.includes(topping);
            return (
              <button
                key={topping}
                onClick={() => toggleLeaveOut(topping)}
                className={`py-3 px-4 rounded-2xl text-xs font-bold text-left border transition-all flex items-center justify-between ${
                  isExcluded ? 'bg-red-950/30 border-red-500/50 text-red-300' : 'bg-stone-950 border-stone-800 text-stone-400'
                }`}
              >
                <span>No {topping}</span>
                {isExcluded && <span className="text-xs">✕</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Special instructions */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-3">
        <h3 className="font-bold text-white">Special Instructions</h3>
        <input
          type="text"
          placeholder="E.g. Sauce on the side please"
          value={note}
          onChange={e => setNote(e.target.value)}
          className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-orange-500"
        />
      </div>

      {/* Sticky Bottom Add Bar */}
      <div className="fixed bottom-0 left-0 right-0 md:left-64 bg-stone-900/95 border-t border-stone-800 p-4 backdrop-blur-lg flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-stone-950 border border-stone-800 rounded-2xl p-1">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="p-2 rounded-xl text-stone-400 hover:text-white"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-4 font-bold text-white">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="p-2 rounded-xl text-stone-400 hover:text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button
          onClick={handleAdd}
          className="flex-1 ml-4 py-3.5 px-6 rounded-2xl font-bold bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/30 flex items-center justify-between transition-all"
        >
          <span>Add to Bag</span>
          <span>${totalPrice.toFixed(2)}</span>
        </button>
      </div>
    </div>
  );
};
