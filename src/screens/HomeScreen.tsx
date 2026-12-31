import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed, getItemImage, MenuItem } from '../data/comaloDb';
import { MapPin, ChevronDown, Sparkles, Star, Heart, Plus, Search, ArrowRight } from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const {
    userName,
    points,
    selectedStore,
    navigate,
    selectedCategory,
    setCategory,
    favourites,
    toggleFavourite,
    addToBag
  } = useComalo();

  const filteredItems = ComaloSeed.menuItems.filter(item => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar: Store Selector & Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Current Location</p>
          <button
            onClick={() => navigate('Stores')}
            className="flex items-center gap-1.5 text-sm font-bold text-white hover:text-orange-400 mt-0.5"
          >
            <MapPin className="w-4 h-4 text-orange-500" />
            <span>{selectedStore.name}</span>
            <ChevronDown className="w-4 h-4 text-stone-400" />
          </button>
        </div>

        <div
          onClick={() => navigate('Profile')}
          className="flex items-center gap-2 bg-stone-900 border border-stone-800 px-3 py-1.5 rounded-full cursor-pointer hover:border-stone-700"
        >
          <div className="w-7 h-7 rounded-full bg-orange-600 flex items-center justify-center text-xs font-bold text-white">
            {userName[0]}
          </div>
          <span className="text-xs font-bold hidden sm:inline">{userName}</span>
        </div>
      </div>

      {/* Rewards Banner Card */}
      <div
        onClick={() => navigate('Rewards')}
        className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-orange-950/80 via-stone-900 to-stone-900 border border-orange-500/30 p-6 shadow-xl cursor-pointer hover:border-orange-500/60 transition-all group"
      >
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-25 group-hover:opacity-40 transition-opacity">
          <Sparkles className="w-28 h-28 text-orange-400" />
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30">
                Comalo Club
              </span>
            </div>
            <h2 className="text-2xl font-black text-white">{points} Points Available</h2>
            <p className="text-xs text-stone-300 mt-1">Tap to swap points for free Birria Tacos & Churros.</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white shadow-lg">
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Categories Horizontal Carousel */}
      <div className="overflow-x-auto pb-2 scrollbar-none">
        <div className="flex gap-2.5 min-w-max">
          {ComaloSeed.categories.map(cat => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-white text-stone-950 shadow-lg'
                    : 'bg-stone-900 text-stone-400 hover:bg-stone-800 hover:text-white border border-stone-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Header: Popular Items */}
      <div className="flex items-center justify-between pt-2">
        <h3 className="text-lg font-black text-white tracking-tight">Hot off the Comal</h3>
        <button
          onClick={() => navigate('Menu')}
          className="text-xs font-bold text-orange-400 hover:underline"
        >
          View Full Menu →
        </button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredItems.slice(0, 8).map(item => {
          const isFav = favourites.has(item.id);
          return (
            <div
              key={item.id}
              onClick={() => navigate('ItemDetail', item.id)}
              className="bg-stone-900/90 border border-stone-800/80 rounded-3xl p-4 flex flex-col justify-between hover:border-stone-700 cursor-pointer transition-all shadow-md group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  {item.badge ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                      {item.badge}
                    </span>
                  ) : <span />}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavourite(item.id);
                    }}
                    className="w-8 h-8 rounded-full bg-stone-800/80 flex items-center justify-center text-stone-300 hover:text-amber-400"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                </div>

                <div className="w-full h-36 rounded-2xl overflow-hidden mb-3 bg-stone-800">
                  <img
                    src={getItemImage(item.imageKey)}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h4 className="font-bold text-white text-base mb-1 line-clamp-1">{item.name}</h4>
                <p className="text-xs text-stone-400 line-clamp-2 mb-3">{item.description}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-stone-300 mb-3">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-bold">{item.rating}</span>
                  <span className="text-stone-500">({item.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-white">${item.price.toFixed(2)}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToBag(item);
                    }}
                    className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center shadow-md transition-transform active:scale-95"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
