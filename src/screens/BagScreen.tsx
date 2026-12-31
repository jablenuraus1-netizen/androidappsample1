import React, { useState } from 'react';
import { useComalo } from '../context/ComaloContext';
import { ShoppingCart, Trash2, Plus, Minus, Tag, MapPin, Store, ArrowRight } from 'lucide-react';

export const BagScreen: React.FC = () => {
  const {
    bag,
    bagCount,
    fulfillment,
    setFulfillment,
    selectedStore,
    addresses,
    appliedPromo,
    applyPromo,
    clearPromo,
    updateBagQty,
    removeBagItem,
    totals,
    checkout,
    navigate
  } = useComalo();

  const [promoInput, setPromoInput] = useState('');
  const selectedAddress = addresses.find(a => a.selected) || addresses[0];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white tracking-tight">Your Bag ({bagCount})</h2>
        {bag.length > 0 && (
          <button
            onClick={() => navigate('Menu')}
            className="text-xs font-bold text-orange-400 hover:underline"
          >
            + Add more items
          </button>
        )}
      </div>

      {bag.length === 0 ? (
        <div className="text-center py-20 bg-stone-900/50 border border-stone-800 rounded-3xl p-8">
          <ShoppingCart className="w-16 h-16 text-stone-600 mx-auto mb-4" />
          <h3 className="text-xl font-black text-white mb-2">Your bag is empty</h3>
          <p className="text-sm text-stone-400 mb-6 max-w-xs mx-auto">Fill it up with fresh tacos, burritos, and crispy churros.</p>
          <button
            onClick={() => navigate('Menu')}
            className="px-8 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold shadow-lg"
          >
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Fulfillment Toggle: Pickup / Delivery */}
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-1.5 flex">
            {['Pickup', 'Delivery'].map(mode => (
              <button
                key={mode}
                onClick={() => setFulfillment(mode)}
                className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
                  fulfillment === mode ? 'bg-orange-600 text-white shadow-md' : 'text-stone-400 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Location / Store info */}
          <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-600/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
                {fulfillment === 'Pickup' ? <Store className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">{fulfillment === 'Pickup' ? 'Pickup Store' : 'Delivery Address'}</p>
                <h4 className="font-bold text-white text-sm mt-0.5">{fulfillment === 'Pickup' ? selectedStore.name : selectedAddress.label}</h4>
                <p className="text-xs text-stone-400 truncate max-w-xs">{fulfillment === 'Pickup' ? selectedStore.address : selectedAddress.street}</p>
              </div>
            </div>
            <button
              onClick={() => navigate(fulfillment === 'Pickup' ? 'Stores' : 'Addresses')}
              className="text-xs font-bold text-orange-400 hover:underline px-3 py-1.5 rounded-xl bg-stone-800"
            >
              Change
            </button>
          </div>

          {/* Line items list */}
          <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-4 shadow-md">
            <h3 className="font-extrabold text-white text-sm uppercase tracking-wider">Bag Items</h3>
            <div className="divide-y divide-stone-800">
              {bag.map(line => (
                <div key={line.uid} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-white text-base">{line.name}</h4>
                    {line.heat && <span className="text-xs text-orange-400">Spice: {line.heat}</span>}
                    {line.note && <p className="text-xs text-stone-400 italic">"{line.note}"</p>}
                    <span className="text-sm font-black text-white block mt-1">${(line.unitPrice * line.qty).toFixed(2)}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-stone-950 border border-stone-800 rounded-xl p-1">
                      <button onClick={() => updateBagQty(line.uid, -1)} className="p-1.5 text-stone-400 hover:text-white">
                        {line.qty === 1 ? <Trash2 className="w-3.5 h-3.5 text-red-400" /> : <Minus className="w-3.5 h-3.5" />}
                      </button>
                      <span className="px-3 font-bold text-sm text-white">{line.qty}</span>
                      <button onClick={() => updateBagQty(line.uid, 1)} className="p-1.5 text-stone-400 hover:text-white">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Promo code input */}
          <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-5 flex items-center gap-3">
            <Tag className="w-5 h-5 text-orange-500 flex-shrink-0" />
            {appliedPromo ? (
              <div className="flex-1 flex items-center justify-between">
                <span className="text-sm font-bold text-emerald-400">Promo {appliedPromo} applied</span>
                <button onClick={clearPromo} className="text-xs font-bold text-stone-400 hover:text-white">Remove</button>
              </div>
            ) : (
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  placeholder="Promo code (e.g. TACO20)"
                  value={promoInput}
                  onChange={e => setPromoInput(e.target.value)}
                  className="flex-1 bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-white uppercase placeholder-stone-600 focus:outline-none focus:border-orange-500"
                />
                <button
                  onClick={() => {
                    applyPromo(promoInput);
                    setPromoInput('');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs"
                >
                  Apply
                </button>
              </div>
            )}
          </div>

          {/* Totals Summary */}
          <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-3 shadow-md">
            <h3 className="font-extrabold text-white text-sm uppercase tracking-wider mb-2">Order Summary</h3>
            <div className="flex justify-between text-sm text-stone-400">
              <span>Subtotal</span>
              <span className="font-bold text-white">${totals.subtotal.toFixed(2)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-sm text-emerald-400">
                <span>Discount</span>
                <span className="font-bold">-${totals.discount.toFixed(2)}</span>
              </div>
            )}
            {fulfillment === 'Delivery' && (
              <div className="flex justify-between text-sm text-stone-400">
                <span>Delivery Fee</span>
                <span className="font-bold text-white">${totals.deliveryFee.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-stone-400">
              <span>Estimated Tax (8%)</span>
              <span className="font-bold text-white">${totals.tax.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-stone-800 flex justify-between items-center text-lg font-black text-white">
              <span>Total</span>
              <span className="text-orange-400">${totals.total.toFixed(2)}</span>
            </div>
            <div className="text-xs text-stone-400 text-right">
              You will earn <span className="font-bold text-orange-400">+{totals.earnedPoints} Comalo points</span>
            </div>
          </div>

          {/* Checkout Button */}
          <button
            onClick={checkout}
            className="w-full py-4 rounded-2xl font-bold bg-orange-600 hover:bg-orange-500 text-white shadow-xl shadow-orange-600/30 flex items-center justify-center gap-2 transition-all text-base"
          >
            <span>Place Order • ${totals.total.toFixed(2)}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
