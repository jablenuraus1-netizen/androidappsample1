import React from 'react';
import { useComalo, ComaloRoute } from '../context/ComaloContext';
import { Sparkles, Heart, Bell, MapPin, CreditCard, Settings, HelpCircle, Store, LogOut, ChevronRight } from 'lucide-react';

interface ProfileLink {
  route: ComaloRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  sub: string;
}

export const ProfileScreen: React.FC = () => {
  const { userName, userEmail, userInitials, points, navigate } = useComalo();

  const links: ProfileLink[] = [
    { route: 'Rewards', label: 'Comalo Rewards', icon: Sparkles, sub: `${points} points available` },
    { route: 'Favourites', label: 'Favorite Dishes', icon: Heart, sub: 'Quick access to your top cravings' },
    { route: 'Notifications', label: 'Notifications', icon: Bell, sub: 'Offers, orders & updates' },
    { route: 'Stores', label: 'Store Locations', icon: Store, sub: 'Harbor Street & more' },
    { route: 'Addresses', label: 'Saved Addresses', icon: MapPin, sub: 'Home, work & delivery spots' },
    { route: 'Payments', label: 'Payment Methods', icon: CreditCard, sub: 'Visa, Mastercard & cash' },
    { route: 'Settings', label: 'App Settings', icon: Settings, sub: 'Appearance, notifications & privacy' },
    { route: 'Help', label: 'Help & FAQ', icon: HelpCircle, sub: 'Contact support and questions' }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Profile Card Header */}
      <div className="bg-gradient-to-r from-orange-950/60 via-stone-900 to-stone-900 border border-orange-500/30 rounded-3xl p-6 shadow-xl flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-orange-600 text-white font-black text-2xl flex items-center justify-center shadow-lg">
          {userInitials}
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-black text-white">{userName}</h2>
          <p className="text-xs text-stone-400 mt-0.5">{userEmail}</p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold border border-orange-500/30 mt-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{points} Comalo Points</span>
          </div>
        </div>
      </div>

      {/* Profile Menu Links */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl overflow-hidden divide-y divide-stone-800 shadow-md">
        {links.map(link => {
          const Icon = link.icon;
          return (
            <button
              key={link.route}
              onClick={() => navigate(link.route)}
              className="w-full flex items-center gap-4 p-4.5 hover:bg-stone-800/60 transition-colors text-left group"
            >
              <div className="w-10 h-10 rounded-2xl bg-stone-800 flex items-center justify-center text-orange-400 group-hover:scale-105 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white text-sm">{link.label}</h4>
                <p className="text-xs text-stone-400">{link.sub}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-stone-600 group-hover:text-stone-300 transition-colors" />
            </button>
          );
        })}
      </div>

      {/* Sign Out Button */}
      <button
        onClick={() => navigate('SignIn')}
        className="w-full py-4 rounded-2xl font-bold bg-stone-900 border border-red-500/30 text-red-400 hover:bg-red-950/20 flex items-center justify-center gap-2 transition-all shadow-md"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out</span>
      </button>
    </div>
  );
};
