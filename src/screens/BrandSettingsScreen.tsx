import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ComaloSeed } from '../data/comaloDb';
import { Palette, Check, RotateCcw } from 'lucide-react';

export const BrandSettingsScreen: React.FC = () => {
  const { brand, updateBrand, resetBrand } = useComalo();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Brand Theme Presets</h2>
          <p className="text-xs text-stone-400 mt-0.5">Customize the live app color palette & theme</p>
        </div>
        <button
          onClick={resetBrand}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-stone-900 border border-stone-800 text-xs font-bold text-stone-300 hover:bg-stone-800"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ComaloSeed.brandPresets.map(preset => {
          const isSelected = brand.presetName === preset.presetName;
          return (
            <div
              key={preset.presetName}
              onClick={() => updateBrand(preset)}
              className={`p-6 rounded-3xl border cursor-pointer transition-all flex items-center justify-between shadow-md ${
                isSelected
                  ? 'border-orange-500 bg-orange-950/20 shadow-xl'
                  : 'bg-stone-900/90 border-stone-800 hover:border-stone-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl shadow-lg flex items-center justify-center text-white font-black"
                  style={{ backgroundColor: preset.primary }}
                >
                  <span style={{ color: preset.secondary }}>C</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-lg">{preset.presetName}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className="w-4 h-4 rounded-full border border-stone-700" style={{ backgroundColor: preset.primary }} />
                    <span className="w-4 h-4 rounded-full border border-stone-700" style={{ backgroundColor: preset.secondary }} />
                    <span className="w-4 h-4 rounded-full border border-stone-700" style={{ backgroundColor: preset.tint }} />
                  </div>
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
