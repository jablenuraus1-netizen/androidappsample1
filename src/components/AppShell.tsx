import React from 'react';
import { useComalo, ComaloRoute } from '../context/ComaloContext';
import { Home, Grid, ShoppingBag, Tag, User, ShoppingCart, Palette, Bell, ArrowLeft } from 'lucide-react';

interface NavDest {
  route: ComaloRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const primaryNav: NavDest[] = [
  { route: 'Home', label: 'Home', icon: Home },
  { route: 'Menu', label: 'Menu', icon: Grid },
  { route: 'Orders', label: 'Orders', icon: ShoppingBag },
  { route: 'Offers', label: 'Offers', icon: Tag },
  { route: 'Profile', label: 'Profile', icon: User }
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    route,
    navigate,
    goBack,
    bagCount,
    ordersNow,
    unreadCount,
    snackbarMessage,
    clearSnackbar,
    brand
  } = useComalo();

  const showPrimaryChrome = !['Onboarding', 'SignIn'].includes(route);
  const brandPrimary = brand.primary || '#0C4A4A';
  const brandSecondary = brand.secondary || '#F0932B';

  return (
    <div
      className="app-shell min-h-screen bg-stone-950 text-stone-100 flex flex-col md:flex-row relative selection:bg-orange-500 selection:text-white"
      style={{ '--color-primary': brandPrimary, '--color-secondary': brandSecondary } as React.CSSProperties}
    >
      {snackbarMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-stone-900 border border-stone-700 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: brandSecondary }} />
          <span className="text-sm font-medium">{snackbarMessage}</span>
          <button onClick={clearSnackbar} aria-label="Dismiss notification" className="ml-2 text-stone-400 hover:text-white text-xs font-bold">✕</button>
        </div>
      )}

      {showPrimaryChrome && (
        <aside className="app-sidebar hidden md:flex flex-col w-64 bg-stone-900/90 border-r border-stone-800 p-5 sticky top-0 h-screen z-20">
          <button type="button" className="mb-8 cursor-pointer text-left" onClick={() => navigate('Home')} aria-label="Go to home">
            <h1 className="text-2xl font-black tracking-wider uppercase text-white flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full inline-block" style={{ backgroundColor: brandSecondary }} />
              COMALO
            </h1>
            <p className="text-xs text-stone-400 mt-1 font-medium">Hot off the comal.</p>
          </button>

          <nav className="flex-1 space-y-1" aria-label="Primary navigation">
            {primaryNav.map(dest => {
              const Icon = dest.icon;
              const isActive = route === dest.route;
              return (
                <button
                  key={dest.route}
                  onClick={() => navigate(dest.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`app-nav-item w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'text-white shadow-md'
                      : 'text-stone-400 hover:bg-stone-800/60 hover:text-stone-200'
                  }`}
                  style={isActive ? { backgroundColor: brandPrimary } : undefined}
                >
                  <Icon className="w-5 h-5" />
                  <span className="flex-1 text-left">{dest.label}</span>
                  {dest.route === 'Orders' && ordersNow.length > 0 && (
                    <span className="px-2 py-0.5 text-xs bg-orange-600 text-white rounded-full font-bold">{ordersNow.length}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-stone-800 space-y-1">
            <button
              onClick={() => navigate('Bag')}
              aria-current={route === 'Bag' ? 'page' : undefined}
              className={`app-nav-item w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                route === 'Bag' ? 'text-white shadow-md' : 'text-stone-400 hover:bg-stone-800/60 hover:text-stone-200'
              }`}
              style={route === 'Bag' ? { backgroundColor: brandPrimary } : undefined}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="flex-1 text-left">Your Bag</span>
              {bagCount > 0 && <span className="px-2 py-0.5 text-xs bg-amber-600 text-white rounded-full font-bold">{bagCount}</span>}
            </button>

            <button
              onClick={() => navigate('BrandSettings')}
              aria-current={route === 'BrandSettings' ? 'page' : undefined}
              className={`app-nav-item w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                route === 'BrandSettings' ? 'text-white shadow-md' : 'text-stone-400 hover:bg-stone-800/60 hover:text-stone-200'
              }`}
              style={route === 'BrandSettings' ? { backgroundColor: brandPrimary } : undefined}
            >
              <Palette className="w-5 h-5" />
              <span className="flex-1 text-left">Brand Themes</span>
            </button>
          </div>
        </aside>
      )}

      <div className="app-content flex-1 flex flex-col min-w-0 pb-24 md:pb-0">
        {showPrimaryChrome && (
          <header className="app-header md:hidden flex items-center justify-between px-4 py-3 bg-stone-900/90 border-b border-stone-800 sticky top-0 z-10 backdrop-blur-md">
            <div className="flex items-center gap-3">
              {route !== 'Home' && !primaryNav.some(n => n.route === route) && (
                <button onClick={goBack} aria-label="Go back" className="app-icon-button p-2 rounded-full bg-stone-800 text-stone-200 hover:bg-stone-700">
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <span className="font-black tracking-wider text-lg uppercase text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: brandSecondary }} />
                COMALO
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('Notifications')}
                aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
                className="app-icon-button p-2.5 rounded-full bg-stone-800 text-stone-300 relative hover:bg-stone-700"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-500 rounded-full" />}
              </button>
              <button
                onClick={() => navigate('Bag')}
                aria-label={`Open bag${bagCount > 0 ? `, ${bagCount} items` : ''}`}
                className="app-icon-button p-2.5 rounded-full text-white relative flex items-center gap-1 px-3.5 shadow-md"
                style={{ backgroundColor: brandPrimary }}
              >
                <ShoppingCart className="w-4 h-4" />
                {bagCount > 0 && <span className="text-xs font-bold">{bagCount}</span>}
              </button>
            </div>
          </header>
        )}

        <main key={route} className="app-screen flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
          {children}
        </main>

        {showPrimaryChrome && (
          <nav className="app-bottom-nav md:hidden fixed bottom-0 left-0 right-0 bg-stone-900/95 border-t border-stone-800 px-2 py-2 flex items-center justify-around z-20 backdrop-blur-lg" aria-label="Primary navigation">
            {primaryNav.map(dest => {
              const Icon = dest.icon;
              const isActive = route === dest.route;
              return (
                <button
                  key={dest.route}
                  onClick={() => navigate(dest.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`app-nav-item flex-1 flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl transition-all ${
                    isActive ? 'text-amber-400 font-bold' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    {dest.route === 'Orders' && ordersNow.length > 0 && <span className="absolute -top-1 -right-2 w-2 h-2 bg-orange-500 rounded-full" />}
                  </div>
                  <span className="text-[10px] tracking-wide">{dest.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
};
