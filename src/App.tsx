import React from 'react';
import { ComaloProvider, useComalo } from './context/ComaloContext';
import { AppShell } from './components/AppShell';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { SignInScreen } from './screens/SignInScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MenuScreen } from './screens/MenuScreen';
import { ItemDetailScreen } from './screens/ItemDetailScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { OffersScreen } from './screens/OffersScreen';
import { BagScreen } from './screens/BagScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { MoreScreen } from './screens/MoreScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { FavouritesScreen } from './screens/FavouritesScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { StoresScreen } from './screens/StoresScreen';
import { AddressesScreen } from './screens/AddressesScreen';
import { PaymentsScreen } from './screens/PaymentsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { BrandSettingsScreen } from './screens/BrandSettingsScreen';
import { HelpScreen } from './screens/HelpScreen';

const MainRouter: React.FC = () => {
  const { route } = useComalo();

  switch (route) {
    case 'Onboarding':
      return <OnboardingScreen />;
    case 'SignIn':
      return <SignInScreen />;
    case 'Home':
      return <HomeScreen />;
    case 'Menu':
      return <MenuScreen />;
    case 'ItemDetail':
      return <ItemDetailScreen />;
    case 'Orders':
      return <OrdersScreen />;
    case 'Offers':
      return <OffersScreen />;
    case 'Bag':
      return <BagScreen />;
    case 'Profile':
      return <ProfileScreen />;
    case 'More':
      return <MoreScreen />;
    case 'Rewards':
      return <RewardsScreen />;
    case 'Favourites':
      return <FavouritesScreen />;
    case 'Notifications':
      return <NotificationsScreen />;
    case 'Stores':
      return <StoresScreen />;
    case 'Addresses':
      return <AddressesScreen />;
    case 'Payments':
      return <PaymentsScreen />;
    case 'Settings':
      return <SettingsScreen />;
    case 'BrandSettings':
      return <BrandSettingsScreen />;
    case 'Help':
      return <HelpScreen />;
    default:
      return <HomeScreen />;
  }
};

export function App() {
  return (
    <ComaloProvider>
      <AppShell>
        <MainRouter />
      </AppShell>
    </ComaloProvider>
  );
}

export default App;
