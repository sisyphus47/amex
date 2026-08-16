import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Wifi, 
  Battery, 
  Smartphone, 
  Monitor, 
  Bell, 
  Sparkles, 
  TrendingUp,
  CreditCard,
  CheckCircle2,
  Shield
} from 'lucide-react';
import { IosPushNotification } from './IosPushNotification';
import { BottomNavBar } from './BottomNavBar';
import { UsePointsSheet } from './modals/UsePointsSheet';
import { EmiConversionSheet } from './modals/EmiConversionSheet';
import { BenefitDetailSheet } from './modals/BenefitDetailSheet';
import { CategorySelectorModal } from './modals/CategorySelectorModal';
import { MonthlySpendOfferModal } from './modals/MonthlySpendOfferModal';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  const { 
    isIPhoneMode, 
    setIsIPhoneMode, 
    triggerSamplePush, 
    toggleBalanceDueMode, 
    member,
    toastMessage,
    currentTab,
    setCurrentTab
  } = useApp();

  const [currentTime, setCurrentTime] = useState('9:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      setCurrentTime(`${hours % 12 || 12}:${minutes < 10 ? '0' : ''}${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#f0f2f5] flex flex-col items-center justify-start py-3 sm:py-6 px-2 sm:px-6 font-sans text-slate-800 selection:bg-sky-200">
      {/* Top Prototype Controls Bar */}
      <div className="w-full max-w-4xl mb-4 bg-white/95 backdrop-blur-md border border-slate-200/80 text-slate-900 rounded-2xl px-4 py-2.5 flex items-center justify-between shadow-xs flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          {/* Amex Blue Box */}
          <div className="w-7 h-7 bg-[#006FCF] rounded-lg flex items-center justify-center font-black text-xs text-white shadow-xs">
            AX
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold text-[#14213D] tracking-tight">
                American Express India Redesign
              </span>
              <span className="text-[9px] bg-sky-100 text-[#006FCF] font-bold px-1.5 py-0.2 rounded-md uppercase">
                Professional Polish
              </span>
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              Personalised Value · 176,578 pts (≈ ₹1.50L) · ₹41,200 of ₹66k Fee Realised
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={triggerSamplePush}
            className="px-3 py-1.5 rounded-xl bg-[#006FCF] hover:bg-[#005bb0] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs active:scale-95"
            title="Trigger time-sensitive Monthly Dining Credit expiry push notification"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Credit Expiry Push</span>
          </button>

          <button
            onClick={() => setIsIPhoneMode(!isIPhoneMode)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all border border-slate-200"
            title="Toggle Device Frame"
          >
            {isIPhoneMode ? <Smartphone className="w-3.5 h-3.5 text-[#006FCF]" /> : <Monitor className="w-3.5 h-3.5 text-[#006FCF]" />}
            <span className="hidden sm:inline">{isIPhoneMode ? 'iPhone 390x844' : 'Responsive View'}</span>
          </button>
        </div>
      </div>

      {/* Main Container: Centered Device + Side Insight Panels on Desktop */}
      <div className="w-full max-w-4xl flex items-start justify-center gap-8">
        {/* iPhone Device Simulation */}
        <div
          className={`relative transition-all duration-300 flex-shrink-0 flex flex-col ${
            isIPhoneMode
              ? 'w-[375px] sm:w-[390px] h-[780px] sm:h-[844px] rounded-[48px] shadow-2xl border-[10px] border-[#1C1C1E] overflow-hidden bg-[#000000]'
              : 'w-full max-w-[440px] min-h-[800px] rounded-3xl shadow-2xl border border-[#2C2C2E] overflow-hidden bg-[#000000]'
          }`}
        >
          {/* iOS Status Bar */}
          <div className="w-full h-10 bg-[#000000] flex justify-between items-center px-7 pt-3 z-40 flex-shrink-0 border-b border-[#1C1C1E]/50">
            <span className="text-xs font-bold text-white tracking-tight">{currentTime}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-white">5G</span>
              <Wifi className="w-3.5 h-3.5 text-white" />
              <Battery className="w-4 h-4 fill-white text-white" />
            </div>
          </div>

          {/* Real-time iOS Push Notification Overlay */}
          <IosPushNotification />

          {/* Scrollable Screen Content */}
          <div className={`flex-1 w-full overflow-y-auto overflow-x-hidden pt-1 ${currentTab === 'welcome' ? 'pb-6' : 'pb-20'} custom-scrollbar bg-[#000000]`}>
            {children}
          </div>

          {/* Bottom Tab Navigation Bar - only appears inside after card selection */}
          {currentTab !== 'welcome' && <BottomNavBar />}

          {/* iOS Home Indicator Bar */}
          {isIPhoneMode && (
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-[#E5E5EA] rounded-full z-50 pointer-events-none" />
          )}
        </div>

        {/* Desktop Side Insights Panel (From Professional Polish Specification) */}
        <div className="hidden lg:flex flex-col max-w-xs space-y-5 pt-2">
          {/* Card 1: The Concept */}
          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
            <h4 className="text-[#14213D] font-bold mb-2 uppercase text-xs tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#006FCF]" /> The Concept
            </h4>
            <p className="text-slate-500 text-sm leading-relaxed">
              A <span className="font-bold text-[#006FCF]">Value-First</span> architecture. Instead of leading with debt or what you owe, we show you what you've earned from your <span className="font-semibold text-slate-800">₹66,000 annual fee</span>.
            </p>
          </div>

          {/* Card 2: Member Context */}
          <div className="bg-[#14213D] p-6 rounded-3xl shadow-xl text-white border border-slate-800">
            <h4 className="font-bold mb-3 uppercase text-xs tracking-widest text-slate-400 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-sky-400" /> Member Context
            </h4>
            <ul className="text-sm space-y-2.5 text-slate-300">
              <li className="flex justify-between">
                <span className="text-slate-400">Cardholder:</span>
                <span className="font-bold text-white">{member.name}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Annual Spend:</span>
                <span className="font-bold text-white">₹{member.annualSpend.toLocaleString('en-IN')}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Value Realised:</span>
                <span className="font-bold text-[#007AFF]">₹{member.valueRealisedThisYear.toLocaleString('en-IN')}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Points Balance:</span>
                <span className="font-bold text-sky-400">176,578 pts</span>
              </li>
              <li className="flex justify-between border-t border-slate-700/80 pt-2 text-xs">
                <span className="text-slate-400">Next Tier (₹7.5L):</span>
                <span className="font-bold text-[#007AFF]">₹1.08L away</span>
              </li>
            </ul>
          </div>

          {/* Quick Demo Screen Switchers for Review */}
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200/80 text-xs">
            <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block mb-2">
              Quick Screen Navigator
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'welcome', label: '0. Welcome (Cards)' },
                { id: 'home', label: '1. Home (Card View)' },
                { id: 'payment', label: '2. Payment Screen' },
                { id: 'rewards', label: '3. Rewards' },
                { id: 'benefits', label: '4. Benefits' },
                { id: 'spend', label: '5. Spend & Milestones' },
                { id: 'card', label: '6. Card Controls' },
                { id: 'payovertime', label: '7. Pay Over Time' },
                { id: 'notifications', label: '8. Alerts' },
                { id: 'account', label: '9. Activity & Logs' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id as any)}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-semibold text-left transition-all ${
                    currentTab === tab.id
                      ? 'bg-[#006FCF] text-white font-bold'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Global Interactive Modals / Sheets */}
      <UsePointsSheet />
      <EmiConversionSheet />
      <BenefitDetailSheet />
      <CategorySelectorModal />
      <MonthlySpendOfferModal />

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#14213D]/95 text-white px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2 border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Sparkles className="w-4 h-4 text-[#007AFF] flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
