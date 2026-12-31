import React, { createContext, useContext, useState, useEffect } from 'react';
import { ComaloSeed, MenuItem, BagLineItem, OrderRecord, RewardItem, BrandConfig, StoreLocation, SavedAddress, SavedPayment, AppNotification } from '../data/comaloDb';

export type ComaloRoute =
  | 'Onboarding'
  | 'SignIn'
  | 'Home'
  | 'Menu'
  | 'ItemDetail'
  | 'Orders'
  | 'Offers'
  | 'Bag'
  | 'Profile'
  | 'More'
  | 'Rewards'
  | 'Favourites'
  | 'Notifications'
  | 'Stores'
  | 'Addresses'
  | 'Payments'
  | 'Settings'
  | 'BrandSettings'
  | 'Help';

export type AppearanceMode = 'System' | 'Light' | 'Dark';

export interface BagTotals {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  earnedPoints: number;
}

interface ComaloContextType {
  route: ComaloRoute;
  prevRoute: ComaloRoute;
  onboardingSlide: number;
  userName: string;
  userEmail: string;
  selectedCategory: string;
  searchQuery: string;
  activeItemId: string;
  bag: BagLineItem[];
  fulfillment: string;
  appliedPromo: string;
  points: number;
  favourites: Set<String>;
  ordersTab: string;
  ordersNow: OrderRecord[];
  ordersPast: OrderRecord[];
  notifications: AppNotification[];
  selectedStoreId: string;
  addresses: SavedAddress[];
  payments: SavedPayment[];
  appearance: AppearanceMode;
  orderUpdates: boolean;
  offersNews: boolean;
  emailReceipts: boolean;
  biometrics: boolean;
  brand: BrandConfig;
  expandedFaq: number;
  snackbarMessage: string | null;

  bagCount: number;
  unreadCount: number;
  userInitials: string;
  selectedStore: StoreLocation;
  totals: BagTotals;

  navigate: (route: ComaloRoute, itemId?: string, category?: string, ordersTab?: string) => void;
  goBack: () => void;
  setOnboardingSlide: (slide: number) => void;
  setSearchQuery: (q: string) => void;
  setCategory: (cat: string) => void;
  setOrdersTab: (tab: string) => void;
  setFulfillment: (mode: string) => void;
  clearSnackbar: () => void;
  toggleFavourite: (itemId: string) => void;
  addToBag: (item: MenuItem, qty?: number, heat?: string, extras?: string[], leaveOut?: string[], note?: string) => void;
  updateBagQty: (uid: string, delta: number) => void;
  removeBagItem: (uid: string) => void;
  applyPromo: (code: string) => void;
  clearPromo: () => void;
  checkout: () => void;
  rateOrder: (orderId: string, stars: number) => void;
  reorder: (order: OrderRecord) => void;
  redeemReward: (reward: RewardItem) => void;
  readAllNotifications: () => void;
  selectStore: (storeId: string) => void;
  selectAddress: (id: string) => void;
  addAddress: (label: string, street: string, city: string) => void;
  deleteAddress: (id: string) => void;
  selectPayment: (id: string) => void;
  addCard: (last4: string, exp: string) => void;
  deletePayment: (id: string) => void;
  setAppearance: (mode: AppearanceMode) => void;
  toggleOrderUpdates: () => void;
  toggleOffersNews: () => void;
  toggleEmailReceipts: () => void;
  toggleBiometrics: () => void;
  setFaqExpanded: (index: number) => void;
  updateBrand: (brand: BrandConfig) => void;
  resetBrand: () => void;
  resetDemoData: () => void;
  showMessage: (msg: string) => void;
}

const ComaloContext = createContext<ComaloContextType | undefined>(undefined);

export const ComaloProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<ComaloRoute>('Onboarding');
  const [prevRoute, setPrevRoute] = useState<ComaloRoute>('Home');
  const [onboardingSlide, setOnboardingSlideState] = useState(0);
  const [userName, setUserName] = useState('Maya Torres');
  const [userEmail, setUserEmail] = useState('maya@comalo.app');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItemId, setActiveItemId] = useState('comal-crunch');
  const [bag, setBag] = useState<BagLineItem[]>([
    { uid: 'b1', itemId: 'crunchy-taco', name: 'Crunchy Taco', unitPrice: 2.29, qty: 1, heat: 'Medium', extras: [], leaveOut: [], note: '' },
    { uid: 'b2', itemId: 'agave-cooler', name: 'Agave Lime Cooler', unitPrice: 2.79, qty: 1, heat: 'Mild', extras: [], leaveOut: [], note: '' }
  ]);
  const [fulfillment, setFulfillment] = useState('Pickup');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [points, setPoints] = useState(640);
  const [favourites, setFavourites] = useState<Set<String>>(new Set(['comal-crunch', 'birria-tacos']));
  const [ordersTab, setOrdersTab] = useState('Past');
  const [ordersNow, setOrdersNow] = useState<OrderRecord[]>([]);
  const [ordersPast, setOrdersPast] = useState<OrderRecord[]>([
    {
      id: 'CM-2041',
      date: 'Dec 28, 2026',
      store: 'Harbor Street',
      fulfillment: 'Pickup',
      total: 12.78,
      items: [
        { uid: 'p1', itemId: 'comal-crunch', name: 'Comal Crunch', unitPrice: 5.49, qty: 1, heat: 'Medium', extras: [], leaveOut: [], note: '' },
        { uid: 'p2', itemId: 'birria-tacos', name: 'Birria Tacos', unitPrice: 6.99, qty: 1, heat: 'Medium', extras: [], leaveOut: [], note: '' }
      ],
      isActive: false
    },
    {
      id: 'CM-2029',
      date: 'Dec 22, 2026',
      store: 'Harbor Street',
      fulfillment: 'Delivery',
      total: 15.99,
      items: [
        { uid: 'p3', itemId: 'share-box', name: 'Share Box for Two', unitPrice: 15.99, qty: 1, heat: 'Medium', extras: [], leaveOut: [], note: '' }
      ],
      rating: 5,
      isActive: false
    },
    {
      id: 'CM-1998',
      date: 'Dec 10, 2026',
      store: 'Mission Yard',
      fulfillment: 'Pickup',
      total: 9.48,
      items: [
        { uid: 'p4', itemId: 'five-layer-burrito', name: 'Five-Layer Burrito', unitPrice: 5.99, qty: 1, heat: 'Medium', extras: [], leaveOut: [], note: '' },
        { uid: 'p5', itemId: 'churros', name: 'Cinnamon Churros', unitPrice: 3.49, qty: 1, heat: 'Medium', extras: [], leaveOut: [], note: '' }
      ],
      rating: 4,
      isActive: false
    }
  ]);
  const [notifications, setNotifications] = useState<AppNotification[]>([
    { id: 'n1', title: 'Birria is here', body: 'Slow-braised beef folded with melted cheese & consommé.', time: '12m ago', read: false },
    { id: 'n2', title: '20% off your bag', body: 'Use code TACO20 on orders of $10 or more today.', time: '2h ago', read: false },
    { id: 'n3', title: 'How was your Comal Crunch?', body: 'Tap to rate your Dec 28 order from Harbor Street.', time: 'Yesterday', read: false },
    { id: 'n4', title: 'You earned 180 points', body: 'Keep going — 260 more unlocks free Birria Tacos.', time: 'Dec 22', read: true }
  ]);
  const [selectedStoreId, setSelectedStoreId] = useState('harbor');
  const [addresses, setAddresses] = useState<SavedAddress[]>([
    { id: 'a1', label: 'Home', street: '248 Valencia St, Apt 4B', city: 'San Francisco, CA 94103', selected: true },
    { id: 'a2', label: 'Work', street: '550 Market St, Floor 9', city: 'San Francisco, CA 94104', selected: false }
  ]);
  const [payments, setPayments] = useState<SavedPayment[]>([
    { id: 'p1', label: 'Visa ···· 4242', sub: 'Expires 08/29', isCard: true, selected: true },
    { id: 'p2', label: 'Pay in person', sub: 'Cash or tap at counter', isCard: false, selected: false }
  ]);
  const [appearance, setAppearance] = useState<AppearanceMode>('System');
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [offersNews, setOffersNews] = useState(true);
  const [emailReceipts, setEmailReceipts] = useState(false);
  const [biometrics, setBiometrics] = useState(true);
  const [brand, setBrand] = useState<BrandConfig>(ComaloSeed.brandPresets[0]);
  const [expandedFaq, setExpandedFaq] = useState(0);
  const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);

  const bagCount = bag.reduce((acc, item) => acc + item.qty, 0);
  const unreadCount = notifications.filter(n => !n.read).length;
  const userInitials = userName.split(' ').filter(Boolean).map(n => n[0].toUpperCase()).join('').slice(0, 2) || 'MT';
  const selectedStore = ComaloSeed.stores.find(s => s.id === selectedStoreId) || ComaloSeed.stores[0];

  const subtotal = bag.reduce((acc, item) => acc + item.unitPrice * item.qty, 0);
  const promo = ComaloSeed.promoCodes.find(p => p.code === appliedPromo);
  let discount = 0;
  let deliveryFee = fulfillment === 'Delivery' && bag.length > 0 ? 2.99 : 0;
  if (promo && subtotal >= promo.minSpend) {
    if (promo.type === 'percent') discount = subtotal * (promo.value / 100);
    else if (promo.type === 'fixed') discount = Math.min(subtotal, promo.value);
    else if (promo.type === 'delivery') deliveryFee = 0;
  }
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * 0.08;
  const total = taxable + tax + deliveryFee;
  const earnedPoints = Math.round(taxable * 10);

  const totals: BagTotals = {
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    earnedPoints
  };

  const navigate = (nextRoute: ComaloRoute, itemId?: string, category?: string, newOrdersTab?: string) => {
    if (nextRoute !== route) setPrevRoute(route);
    setRoute(nextRoute);
    if (itemId) setActiveItemId(itemId);
    if (category) setSelectedCategory(category);
    if (newOrdersTab) setOrdersTab(newOrdersTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (route === 'BrandSettings') {
      navigate('Settings');
    } else if (['Rewards', 'Favourites', 'Notifications', 'Stores', 'Addresses', 'Payments', 'Settings', 'Help'].includes(route)) {
      navigate(prevRoute === 'More' ? 'More' : 'Profile');
    } else {
      navigate('Home');
    }
  };

  const setOnboardingSlide = (slide: number) => setOnboardingSlideState(Math.max(0, Math.min(2, slide)));
  const clearSnackbar = () => setSnackbarMessage(null);
  const showMessage = (msg: string) => setSnackbarMessage(msg);

  const toggleFavourite = (itemId: string) => {
    setFavourites(prev => {
      const next = new Set(prev);
      const isFav = next.has(itemId);
      if (isFav) next.delete(itemId);
      else next.add(itemId);
      const name = ComaloSeed.menuItems.find(m => m.id === itemId)?.name || 'Item';
      showMessage(isFav ? `Removed ${name}` : `Saved ${name}`);
      return next;
    });
  };

  const addToBag = (item: MenuItem, qty = 1, heat = 'Medium', extras: string[] = [], leaveOut: string[] = [], note = '') => {
    const extrasCost = extras.reduce((acc, exId) => {
      const ex = ComaloSeed.extras.find(e => e.id === exId);
      return acc + (ex ? ex.price : 0);
    }, 0);
    const line: BagLineItem = {
      uid: `b_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      itemId: item.id,
      name: item.name,
      unitPrice: item.price + extrasCost,
      qty,
      heat,
      extras,
      leaveOut,
      note
    };
    setBag(prev => [...prev, line]);
    showMessage(`Added ${qty}× ${item.name} to bag`);
  };

  const updateBagQty = (uid: string, delta: number) => {
    setBag(prev => prev.map(line => {
      if (line.uid === uid) {
        return { ...line, qty: line.qty + delta };
      }
      return line;
    }).filter(line => line.qty > 0));
  };

  const removeBagItem = (uid: string) => {
    setBag(prev => prev.filter(line => line.uid !== uid));
  };

  const applyPromo = (code: string) => {
    const norm = code.trim().toUpperCase();
    const found = ComaloSeed.promoCodes.find(p => p.code === norm);
    if (!found) {
      showMessage('Try TACO20, FIVEOFF, or FREERIDE');
    } else if (subtotal < found.minSpend) {
      showMessage(`${norm} needs $${found.minSpend.toFixed(2)} minimum`);
    } else {
      setAppliedPromo(norm);
      showMessage(`${norm} applied!`);
    }
  };

  const clearPromo = () => setAppliedPromo('');

  const checkout = () => {
    if (bag.length === 0) return;
    const newOrder: OrderRecord = {
      id: `CM-${2100 + ordersNow.length + 1}`,
      date: 'Just now',
      store: selectedStore.name,
      fulfillment,
      total,
      items: bag,
      isActive: true
    };
    setOrdersNow(prev => [newOrder, ...prev]);
    setPoints(prev => prev + earnedPoints);
    setBag([]);
    setAppliedPromo('');
    setOrdersTab('Now');
    setRoute('Orders');
    showMessage(`Order placed! +${earnedPoints} pts`);
  };

  const rateOrder = (orderId: string, stars: number) => {
    setOrdersPast(prev => prev.map(o => o.id === orderId ? { ...o, rating: stars } : o));
    showMessage(`Rated ${stars}★`);
  };

  const reorder = (order: OrderRecord) => {
    const clonedItems = order.items.map(i => ({ ...i, uid: `re_${Date.now()}_${Math.random().toString(36).substr(2, 4)}` }));
    setBag(prev => [...prev, ...clonedItems]);
    setRoute('Bag');
    showMessage('Items added to bag');
  };

  const redeemReward = (reward: RewardItem) => {
    if (points < reward.pointsCost) {
      showMessage('Not enough points');
      return;
    }
    setPoints(prev => prev - reward.pointsCost);
    const rewLine: BagLineItem = {
      uid: `rew_${Date.now()}`,
      itemId: reward.itemId,
      name: `${reward.name} (Reward)`,
      unitPrice: 0.0,
      qty: 1,
      heat: 'Medium',
      extras: [],
      leaveOut: [],
      note: ''
    };
    setBag(prev => [...prev, rewLine]);
    showMessage(`${reward.name} added free to bag!`);
  };

  const readAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showMessage('All marked read');
  };

  const selectStore = (storeId: string) => {
    setSelectedStoreId(storeId);
    showMessage('Store updated');
  };

  const selectAddress = (id: string) => {
    setAddresses(prev => prev.map(a => ({ ...a, selected: a.id === id })));
  };

  const addAddress = (label: string, street: string, city: string) => {
    const newAddr: SavedAddress = {
      id: `a_${Date.now()}`,
      label,
      street,
      city,
      selected: true
    };
    setAddresses(prev => [...prev.map(a => ({ ...a, selected: false })), newAddr]);
    showMessage('Saved new address');
  };

  const deleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  const selectPayment = (id: string) => {
    setPayments(prev => prev.map(p => ({ ...p, selected: p.id === id })));
  };

  const addCard = (last4: string, exp: string) => {
    const newPay: SavedPayment = {
      id: `p_${Date.now()}`,
      label: `Mastercard ···· ${last4}`,
      sub: `Expires ${exp}`,
      isCard: true,
      selected: true
    };
    setPayments(prev => [newPay, ...prev.map(p => ({ ...p, selected: false }))]);
    showMessage('Saved new card');
  };

  const deletePayment = (id: string) => {
    setPayments(prev => prev.filter(p => p.id !== id));
  };

  const setAppearanceMode = (mode: AppearanceMode) => setAppearance(mode);
  const toggleOrderUpdates = () => setOrderUpdates(prev => !prev);
  const toggleOffersNews = () => setOffersNews(prev => !prev);
  const toggleEmailReceipts = () => setEmailReceipts(prev => !prev);
  const toggleBiometrics = () => setBiometrics(prev => !prev);
  const setFaqExpanded = (index: number) => setExpandedFaq(prev => prev === index ? -1 : index);
  const updateBrand = (b: BrandConfig) => setBrand(b);
  const resetBrand = () => {
    setBrand(ComaloSeed.brandPresets[0]);
    showMessage('Reset to Agave');
  };
  const resetDemoData = () => {
    setRoute('Home');
    setBag([
      { uid: 'b1', itemId: 'crunchy-taco', name: 'Crunchy Taco', unitPrice: 2.29, qty: 1, heat: 'Medium', extras: [], leaveOut: [], note: '' },
      { uid: 'b2', itemId: 'agave-cooler', name: 'Agave Lime Cooler', unitPrice: 2.79, qty: 1, heat: 'Mild', extras: [], leaveOut: [], note: '' }
    ]);
    setPoints(640);
    showMessage('Demo data restored');
  };

  return (
    <ComaloContext.Provider
      value={{
        route,
        prevRoute,
        onboardingSlide,
        userName,
        userEmail,
        selectedCategory,
        searchQuery,
        activeItemId,
        bag,
        fulfillment,
        appliedPromo,
        points,
        favourites,
        ordersTab,
        ordersNow,
        ordersPast,
        notifications,
        selectedStoreId,
        addresses,
        payments,
        appearance,
        orderUpdates,
        offersNews,
        emailReceipts,
        biometrics,
        brand,
        expandedFaq,
        snackbarMessage,
        bagCount,
        unreadCount,
        userInitials,
        selectedStore,
        totals,
        navigate,
        goBack,
        setOnboardingSlide,
        setSearchQuery,
        setCategory,
        setOrdersTab,
        setFulfillment,
        clearSnackbar,
        toggleFavourite,
        addToBag,
        updateBagQty,
        removeBagItem,
        applyPromo,
        clearPromo,
        checkout,
        rateOrder,
        reorder,
        redeemReward,
        readAllNotifications,
        selectStore,
        selectAddress,
        addAddress,
        deleteAddress,
        selectPayment,
        addCard,
        deletePayment,
        setAppearance: setAppearanceMode,
        toggleOrderUpdates,
        toggleOffersNews,
        toggleEmailReceipts,
        toggleBiometrics,
        setFaqExpanded,
        updateBrand,
        resetBrand,
        resetDemoData,
        showMessage
      }}
    >
      {children}
    </ComaloContext.Provider>
  );
};

export const useComalo = () => {
  const context = useContext(ComaloContext);
  if (!context) throw new Error('useComalo must be used within ComaloProvider');
  return context;
};
