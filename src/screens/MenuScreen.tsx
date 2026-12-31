import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed, getItemImage } from '../data/comaloDb';
import { Search, Star, Heart, Plus } from 'lucide-react';

export const MenuScreen: React.FC = () => {
  const {
    selectedCategory,
    setCategory,
    searchQuery,
    setSearchQuery,
    navigate,
    favourites,
    toggleFavourite,
    addToBag
  } = useComalo();

  const filteredItems = ComaloSeed.menuItems.filter(item => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (searchQuery.trim() && !item.name.toLowerCase().includes(searchQuery.toLowerCase()) && !item.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-black text-white tracking-tight">Comalo Menu</h2>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-stone-500 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search tacos, burritos, drinks & combos..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-stone-900 border border-stone-800 rounded-2xl px-4 py-3 pl-12 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        {/* Categories Carousel */}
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
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map(item => {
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
                <div className="flex items-center justify-between mb-3 text-xs text-stone-400">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="font-bold text-stone-200">{item.rating}</span>
                    <span>({item.reviews})</span>
                  </div>
                  <span>{item.kcal} kcal</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-base font-black text-white">${item.price.toFixed(2)}</span>
                    {item.originalPrice && (
                      <span className="text-xs text-stone-500 line-through ml-2">${item.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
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
