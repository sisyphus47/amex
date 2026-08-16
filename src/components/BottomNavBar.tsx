import React from 'react';
import { useApp } from '../context/AppContext';
import { TabType } from '../types';
import { 
  Home, 
  Tag, 
  User,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

export const BottomNavBar: React.FC = () => {
  const { currentTab, setCurrentTab } = useApp();

  const navItems: { id: TabType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'membership', label: 'Membership', icon: Award },
    { id: 'offers', label: 'Offers', icon: Tag },
    { id: 'account', label: 'Account', icon: User },
  ];

  return (
    <nav className="sticky bottom-0 left-0 right-0 z-40 w-full h-16 bg-[#000000] border-t border-[#1C1C1E] flex justify-around items-center px-2 select-none flex-shrink-0">
      {navItems.map((item) => {
        // Map child tabs to their parent nav item
        const isActive = 
          (currentTab === item.id) ||
          (item.id === 'home' && (currentTab === 'welcome' || currentTab === 'payment')) ||
          (item.id === 'membership' && (currentTab === 'rewards' || currentTab === 'benefits' || currentTab === 'spend')) ||
          (item.id === 'account' && (currentTab === 'card' || currentTab === 'notifications' || currentTab === 'payovertime'));
          
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            id={`nav-tab-${item.id}`}
            onClick={() => {
              if (item.id === 'home' && currentTab === 'welcome') {
                setCurrentTab('home');
              } else {
                setCurrentTab(item.id);
              }
            }}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-1 transition-all relative group cursor-pointer ${
              isActive ? 'text-[#007AFF]' : 'text-[#8E8E93] hover:text-[#AEAEB2]'
            }`}
          >
            <div className="relative flex items-center justify-center">
              <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-105 stroke-[2.2]' : 'stroke-[1.75]'}`} />
            </div>
            <span className={`text-[10px] tracking-tight mt-1 ${isActive ? 'font-bold text-[#007AFF]' : 'font-medium text-[#8E8E93]'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
