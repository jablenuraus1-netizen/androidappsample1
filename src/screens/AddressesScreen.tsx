import React, { useState } from 'react';
import { useComalo } from '../context/ComaloContext';
import { MapPin, Check, Plus, Trash2 } from 'lucide-react';

export const AddressesScreen: React.FC = () => {
  const { addresses, selectAddress, addAddress, deleteAddress } = useComalo();
  const [showAdd, setShowAdd] = useState(false);
  const [label, setLabel] = useState('Gym');
  const [street, setStreet] = useState('1200 4th St');
  const [city, setCity] = useState('San Francisco, CA 94158');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label || !street) return;
    addAddress(label, street, city);
    setShowAdd(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Saved Addresses</h2>
          <p className="text-xs text-stone-400 mt-0.5">For delivery orders</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Address</span>
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleSave} className="bg-stone-900 border border-orange-500/40 rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 className="font-bold text-white text-base">Add New Delivery Address</h3>
          <div>
            <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Label (e.g. Home, Work, Gym)</label>
            <input
              type="text"
              value={label}
              onChange={e => setLabel(e.target.value)}
              required
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-400 uppercase mb-1">Street Address</label>
            <input
              type="text"
              value={street}
              onChange={e => setStreet(e.target.value)}
              required
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-400 uppercase mb-1">City, State & Zip</label>
            <input
              type="text"
              value={city}
              onChange={e => setCity(e.target.value)}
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
              Save Address
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {addresses.map(addr => (
          <div
            key={addr.id}
            onClick={() => selectAddress(addr.id)}
            className={`p-6 rounded-3xl border cursor-pointer transition-all flex items-center justify-between ${
              addr.selected
                ? 'bg-orange-950/20 border-orange-500 shadow-xl'
                : 'bg-stone-900/90 border-stone-800 hover:border-stone-700'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${addr.selected ? 'bg-orange-600 text-white' : 'bg-stone-800 text-stone-400'}`}>
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-white text-lg">{addr.label}</h3>
                  {addr.selected && (
                    <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-[10px] font-bold">Default</span>
                  )}
                </div>
                <p className="text-sm text-stone-300 mt-1">{addr.street}</p>
                <p className="text-xs text-stone-500 mt-0.5">{addr.city}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteAddress(addr.id);
                }}
                className="p-2 text-stone-500 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center border ${addr.selected ? 'bg-orange-600 border-orange-500 text-white' : 'border-stone-700'}`}>
                {addr.selected && <Check className="w-4 h-4" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
