import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { PhoneFrame } from './components/PhoneFrame';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { MembershipScreen } from './components/screens/MembershipScreen';
import { OffersScreen } from './components/screens/OffersScreen';
import { RewardsScreen } from './components/screens/RewardsScreen';
import { BenefitsScreen } from './components/screens/BenefitsScreen';
import { SpendMilestonesScreen } from './components/screens/SpendMilestonesScreen';
import { CardControlsScreen } from './components/screens/CardControlsScreen';
import { NotificationSettingsScreen } from './components/screens/NotificationSettingsScreen';
import { AccountScreen } from './components/screens/AccountScreen';
import { PayOverTimeScreen } from './components/screens/PayOverTimeScreen';
import { PaymentScreen } from './components/screens/PaymentScreen';
import { AnimatePresence, motion } from 'motion/react';

function AppContent() {
  const { currentTab } = useApp();

  const renderCurrentScreen = () => {
    switch (currentTab) {
      case 'welcome':
        return <WelcomeScreen />;
      case 'home':
        return <HomeScreen />;
      case 'membership':
        return <MembershipScreen />;
      case 'offers':
        return <OffersScreen />;
      case 'rewards':
        return <RewardsScreen />;
      case 'benefits':
        return <BenefitsScreen />;
      case 'spend':
        return <SpendMilestonesScreen />;
      case 'card':
        return <CardControlsScreen />;
      case 'notifications':
        return <NotificationSettingsScreen />;
      case 'account':
        return <AccountScreen />;
      case 'payovertime':
        return <PayOverTimeScreen />;
      case 'payment':
        return <PaymentScreen />;
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <PhoneFrame>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="w-full"
        >
          {renderCurrentScreen()}
        </motion.div>
      </AnimatePresence>
    </PhoneFrame>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
