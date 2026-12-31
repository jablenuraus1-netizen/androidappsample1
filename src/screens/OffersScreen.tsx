import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed, getItemImage } from '../data/comaloDb';
import { Tag, Sparkles, Copy, ArrowRight, Check } from 'lucide-react';

export const OffersScreen: React.FC = () => {
  const { applyPromo, showMessage, navigate } = useComalo();
  const comboItems = ComaloSeed.menuItems.filter(m => m.category === 'Combos');

  const copyCode = (code: string) => {
    applyPromo(code);
    showMessage(`Copied & applied ${code}!`);
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">Offers & Combos</h2>
        <p className="text-xs text-stone-400 mt-1">Exclusive bundle deals and promo codes to save on your bag.</p>
      </div>

      {/* Promo Codes Box */}
      <div className="space-y-3">
        <h3 className="text-sm font-extrabold text-stone-300 uppercase tracking-wider">Active Promo Codes</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ComaloSeed.promoCodes.map(promo => (
            <div
              key={promo.code}
              onClick={() => copyCode(promo.code)}
              className="bg-gradient-to-br from-stone-900 to-stone-900/90 border border-stone-800 rounded-3xl p-5 cursor-pointer hover:border-orange-500/50 transition-all shadow-md group relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 rounded-xl bg-orange-600/20 text-orange-400 font-black text-sm tracking-wider border border-orange-500/30">
                    {promo.code}
                  </span>
                  <Copy className="w-4 h-4 text-stone-500 group-hover:text-orange-400 transition-colors" />
                </div>
                <h4 className="font-extrabold text-white text-base mb-1">{promo.label}</h4>
                <p className="text-xs text-stone-400">{promo.description}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-stone-800/80 flex items-center justify-between text-xs font-bold text-orange-400">
                <span>Tap to apply</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Combos list */}
      <div className="space-y-4 pt-4">
        <h3 className="text-sm font-extrabold text-stone-300 uppercase tracking-wider">Featured Combos</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {comboItems.map(combo => (
            <div
              key={combo.id}
              onClick={() => navigate('ItemDetail', combo.id)}
              className="bg-stone-900/90 border border-stone-800 rounded-3xl p-4 flex gap-4 cursor-pointer hover:border-stone-700 transition-all shadow-md group"
            >
              <div className="w-28 h-28 rounded-2xl overflow-hidden bg-stone-800 flex-shrink-0">
                <img src={getItemImage(combo.imageKey)} alt={combo.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                    {combo.badge}
                  </span>
                  <h4 className="font-bold text-white text-base mt-1 line-clamp-1">{combo.name}</h4>
                  <p className="text-xs text-stone-400 line-clamp-2 mt-0.5">{combo.description}</p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-base font-black text-white">${combo.price.toFixed(2)}</span>
                    {combo.originalPrice && (
                      <span className="text-xs text-stone-500 line-through ml-2">${combo.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-orange-400 group-hover:underline">Customize →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
