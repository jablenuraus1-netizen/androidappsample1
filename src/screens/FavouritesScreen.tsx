import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed, getItemImage } from '../data/comaloDb';
import { Heart, Star, Plus } from 'lucide-react';

export const FavouritesScreen: React.FC = () => {
  const { favourites, toggleFavourite, addToBag, navigate } = useComalo();
  const favItems = ComaloSeed.menuItems.filter(m => favourites.has(m.id));

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">Favorite Dishes</h2>
        <p className="text-xs text-stone-400 mt-1">Quick access to the meals you love most.</p>
      </div>

      {favItems.length === 0 ? (
        <div className="text-center py-20 bg-stone-900/50 border border-stone-800 rounded-3xl p-8">
          <Heart className="w-16 h-16 text-stone-600 mx-auto mb-4" />
          <h3 className="text-xl font-black text-white mb-2">No favorites saved yet</h3>
          <p className="text-sm text-stone-400 mb-6 max-w-xs mx-auto">Tap the heart icon on any menu item to save it here for fast reordering.</p>
          <button
            onClick={() => navigate('Menu')}
            className="px-8 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold shadow-lg"
          >
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favItems.map(item => (
            <div
              key={item.id}
              onClick={() => navigate('ItemDetail', item.id)}
              className="bg-stone-900/90 border border-stone-800 rounded-3xl p-4 flex flex-col justify-between cursor-pointer hover:border-stone-700 transition-all shadow-md group"
            >
              <div>
                <div className="flex justify-end mb-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavourite(item.id);
                    }}
                    className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-amber-500"
                  >
                    <Heart className="w-4 h-4 fill-amber-500" />
                  </button>
                </div>
                <div className="w-full h-36 rounded-2xl overflow-hidden mb-3 bg-stone-800">
                  <img src={getItemImage(item.imageKey)} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <h4 className="font-bold text-white text-base mb-1">{item.name}</h4>
                <p className="text-xs text-stone-400 line-clamp-2 mb-3">{item.description}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-stone-300 mb-3">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-bold">{item.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-white">${item.price.toFixed(2)}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToBag(item);
                    }}
                    className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center shadow-md"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
