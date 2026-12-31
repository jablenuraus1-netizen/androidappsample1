import React from 'react';
import { useComalo } from '../context/ComaloContext';

export const MoreScreen: React.FC = () => {
  const { navigate } = useComalo();
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12 text-center py-12">
      <h2 className="text-2xl font-black text-white">More Options</h2>
      <p className="text-stone-400 text-sm">Access your profile, rewards, stores, and settings from the sidebar or profile tab.</p>
      <button
        onClick={() => navigate('Profile')}
        className="px-6 py-3 rounded-2xl bg-orange-600 text-white font-bold"
      >
        Go to Profile
      </button>
    </div>
  );
};
