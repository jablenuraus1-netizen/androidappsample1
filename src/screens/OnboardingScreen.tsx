import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { ArrowRight, Flame, Sparkles, ShieldCheck } from 'lucide-react';

const slides = [
  {
    title: "Hot off the comal.",
    subtitle: "Slow-braised birria, crisp corn shells, and melted Oaxaca cheese pressed fresh every morning.",
    icon: Flame,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Earn rewards instantly.",
    subtitle: "Get 10 points for every $1 spent. Swap points for free tacos, churros, and coolers anytime.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Lightning fast pickup.",
    subtitle: "Skip the line. Order ahead and pick up fresh from your nearest Comalo store in 8 minutes.",
    icon: ShieldCheck,
    image: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1200&q=80"
  }
];

export const OnboardingScreen: React.FC = () => {
  const { onboardingSlide, setOnboardingSlide, navigate } = useComalo();
  const current = slides[onboardingSlide];
  const Icon = current.icon;

  const handleNext = () => {
    if (onboardingSlide < slides.length - 1) {
      setOnboardingSlide(onboardingSlide + 1);
    } else {
      navigate('SignIn');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 max-w-md mx-auto">
      <div className="flex justify-between items-center pt-4">
        <h1 className="text-xl font-black tracking-wider uppercase flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
          COMALO
        </h1>
        <button
          onClick={() => navigate('SignIn')}
          className="text-sm font-semibold text-stone-400 hover:text-white"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center text-center my-8">
        <div className="w-full h-72 rounded-3xl overflow-hidden mb-8 shadow-2xl relative border border-stone-800">
          <img src={current.image} alt={current.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
        </div>

        <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 mb-4">
          <Icon className="w-6 h-6" />
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight mb-3 text-white">{current.title}</h2>
        <p className="text-stone-400 text-sm leading-relaxed max-w-xs">{current.subtitle}</p>
      </div>

      <div className="space-y-6 pb-6">
        <div className="flex justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setOnboardingSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === onboardingSlide ? 'w-8 bg-orange-500' : 'w-2 bg-stone-800'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full py-4 rounded-2xl font-bold bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2 transition-all"
        >
          <span>{onboardingSlide === slides.length - 1 ? 'Get Started' : 'Continue'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
