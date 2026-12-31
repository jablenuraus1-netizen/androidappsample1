import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { Bell, Mail, Shield, Palette, RefreshCw, ChevronRight } from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const {
    appearance,
    setAppearance,
    orderUpdates,
    toggleOrderUpdates,
    offersNews,
    toggleOffersNews,
    emailReceipts,
    toggleEmailReceipts,
    biometrics,
    toggleBiometrics,
    navigate,
    resetDemoData
  } = useComalo();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight">App Settings</h2>
        <p className="text-xs text-stone-400 mt-0.5">Customize preferences & brand themes</p>
      </div>

      {/* Brand Theme Shortcut */}
      <div
        onClick={() => navigate('BrandSettings')}
        className="bg-gradient-to-r from-orange-950/60 to-stone-900 border border-orange-500/40 rounded-3xl p-5 flex items-center justify-between cursor-pointer shadow-lg hover:border-orange-500 transition-all"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-md">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">Brand Color Presets</h3>
            <p className="text-xs text-stone-300 mt-0.5">Switch between Agave, Chili, Cilantro, Cobalt & Cocoa</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-stone-400" />
      </div>

      {/* Appearance */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-4 shadow-md">
        <h3 className="font-extrabold text-white text-sm uppercase tracking-wider">Appearance Mode</h3>
        <div className="grid grid-cols-3 gap-3">
          {(['System', 'Light', 'Dark'] as const).map(mode => (
            <button
              key={mode}
              onClick={() => setAppearance(mode)}
              className={`py-3 rounded-2xl text-xs font-bold border transition-all ${
                appearance === mode ? 'bg-orange-600 border-orange-500 text-white shadow-lg' : 'bg-stone-950 border-stone-800 text-stone-400'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications & Toggles */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-5 shadow-md">
        <h3 className="font-extrabold text-white text-sm uppercase tracking-wider">Notifications & Privacy</h3>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-white text-sm">Order Status Updates</h4>
            <p className="text-xs text-stone-400">Push notifications for fresh pickup & delivery status</p>
          </div>
          <button
            onClick={toggleOrderUpdates}
            className={`w-12 h-7 rounded-full transition-colors relative p-1 ${orderUpdates ? 'bg-orange-600' : 'bg-stone-800'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${orderUpdates ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-stone-800">
          <div>
            <h4 className="font-bold text-white text-sm">Offers & Deals</h4>
            <p className="text-xs text-stone-400">Alerts about new combo savings & promo codes</p>
          </div>
          <button
            onClick={toggleOffersNews}
            className={`w-12 h-7 rounded-full transition-colors relative p-1 ${offersNews ? 'bg-orange-600' : 'bg-stone-800'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${offersNews ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-stone-800">
          <div>
            <h4 className="font-bold text-white text-sm">Email Receipts</h4>
            <p className="text-xs text-stone-400">Send itemized receipt automatically to email</p>
          </div>
          <button
            onClick={toggleEmailReceipts}
            className={`w-12 h-7 rounded-full transition-colors relative p-1 ${emailReceipts ? 'bg-orange-600' : 'bg-stone-800'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${emailReceipts ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-stone-800">
          <div>
            <h4 className="font-bold text-white text-sm">Biometric Sign-In</h4>
            <p className="text-xs text-stone-400">Use Face ID / Fingerprint to secure checkout</p>
          </div>
          <button
            onClick={toggleBiometrics}
            className={`w-12 h-7 rounded-full transition-colors relative p-1 ${biometrics ? 'bg-orange-600' : 'bg-stone-800'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${biometrics ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      {/* Reset Demo Data */}
      <button
        onClick={resetDemoData}
        className="w-full py-4 rounded-2xl font-bold bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800 flex items-center justify-center gap-2 transition-all shadow-md"
      >
        <RefreshCw className="w-4 h-4" />
        <span>Reset Demo Data & State</span>
      </button>
    </div>
  );
};
