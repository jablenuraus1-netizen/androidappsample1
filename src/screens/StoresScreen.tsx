import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed } from '../data/comaloDb';
import { MapPin, Check, Clock } from 'lucide-react';

export const StoresScreen: React.FC = () => {
  const { selectedStoreId, selectStore } = useComalo();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">Comalo Locations</h2>
        <p className="text-xs text-stone-400 mt-1">Select your preferred pickup store.</p>
      </div>

      <div className="space-y-4">
        {ComaloSeed.stores.map(store => {
          const isSelected = store.id === selectedStoreId;
          return (
            <div
              key={store.id}
              onClick={() => selectStore(store.id)}
              className={`p-6 rounded-3xl border cursor-pointer transition-all flex items-center justify-between ${
                isSelected
                  ? 'bg-orange-950/20 border-orange-500 shadow-xl'
                  : 'bg-stone-900/90 border-stone-800 hover:border-stone-700'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${isSelected ? 'bg-orange-600 text-white' : 'bg-stone-800 text-stone-400'}`}>
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-white text-lg">{store.name}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-800 text-stone-300 text-xs font-bold">{store.distance}</span>
                  </div>
                  <p className="text-sm text-stone-300 mt-1">{store.address}</p>
                  <p className="text-xs text-stone-500 mt-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{store.hours}</span>
                  </p>
                </div>
              </div>

              <div className={`w-7 h-7 rounded-full flex items-center justify-center border ${isSelected ? 'bg-orange-600 border-orange-500 text-white' : 'border-stone-700'}`}>
                {isSelected && <Check className="w-4 h-4" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
