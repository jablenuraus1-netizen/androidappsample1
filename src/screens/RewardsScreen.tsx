import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed, getItemImage } from '../data/comaloDb';
import { Sparkles, Gift, ArrowRight } from 'lucide-react';

export const RewardsScreen: React.FC = () => {
  const { points, redeemReward } = useComalo();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="bg-gradient-to-r from-orange-950/80 via-stone-900 to-stone-900 border border-orange-500/40 rounded-3xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30">
            Comalo Loyalty Club
          </span>
          <h2 className="text-3xl font-black text-white mt-2">{points} Points</h2>
          <p className="text-xs text-stone-300 mt-1">Earn 10 points per $1 spent. Redeem for free items anytime.</p>
        </div>
        <Sparkles className="w-16 h-16 text-orange-400 opacity-80" />
      </div>

      <h3 className="font-extrabold text-white text-base tracking-wider uppercase pt-2">Available Rewards</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ComaloSeed.rewards.map(reward => {
          const canAfford = points >= reward.pointsCost;
          const item = ComaloSeed.menuItems.find(m => m.id === reward.itemId);
          return (
            <div
              key={reward.id}
              className="bg-stone-900/90 border border-stone-800 rounded-3xl p-5 flex flex-col justify-between shadow-md relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-orange-600/20 text-orange-400 text-xs font-bold border border-orange-500/30">
                    {reward.pointsCost} pts
                  </span>
                  <Gift className="w-5 h-5 text-orange-500" />
                </div>
                {item && (
                  <div className="w-full h-32 rounded-2xl overflow-hidden mb-3 bg-stone-800">
                    <img src={getItemImage(item.imageKey)} alt={reward.name} className="w-full h-full object-cover" />
                  </div>
                )}
                <h4 className="font-bold text-white text-lg">{reward.name}</h4>
                <p className="text-xs text-stone-400 mt-1">Free reward item added instantly to your bag upon redemption.</p>
              </div>

              <button
                disabled={!canAfford}
                onClick={() => redeemReward(reward)}
                className={`w-full mt-6 py-3 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                  canAfford
                    ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-orange-600/30'
                    : 'bg-stone-800 text-stone-500 cursor-not-allowed'
                }`}
              >
                <span>{canAfford ? 'Redeem Reward' : `Need ${reward.pointsCost - points} more pts`}</span>
                {canAfford && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
