import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { X } from 'lucide-react';

export const IosPushNotification: React.FC = () => {
  const { activePushBanner, dismissPushBanner, setCurrentTab, setSelectedBenefit, benefits, activeCard, member } = useApp();

  if (!activePushBanner) return null;

  const handleClick = () => {
    // If dining notification, open the ₹1,500 Monthly Dining Credit benefit modal
    if (activePushBanner.title.toLowerCase().includes('dining') || activePushBanner.body.toLowerCase().includes('dining') || activePushBanner.meta.toLowerCase().includes('dining')) {
      const diningBenefit = benefits.find(b => b.id === 'ben-din-5' || b.id === 'dining-credit' || b.title.toLowerCase().includes('dining credit')) || benefits[0];
      if (diningBenefit) {
        setSelectedBenefit(diningBenefit);
      }
      setCurrentTab('benefits');
    } else {
      setCurrentTab('home');
    }
    dismissPushBanner();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -80, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -80, opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
        id="ios-push-notification-banner"
        className="absolute top-12 left-3 right-3 z-50 rounded-2xl bg-white/95 dark:bg-[#1C1C1E]/95 backdrop-blur-xl shadow-2xl border border-slate-200/80 dark:border-white/10 p-3.5 flex flex-col cursor-pointer select-none text-slate-800 dark:text-white"
        onClick={handleClick}
      >
        {/* App Header Row */}
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 bg-[#006FCF] rounded-[4px] flex items-center justify-center text-white font-black text-[7px] shadow-xs flex-shrink-0">
              AX
            </div>
            <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 tracking-tight">
              American Express
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-slate-400 font-medium">{activePushBanner.timestamp}</span>
            <button
              id="dismiss-push-banner-btn"
              onClick={(e) => {
                e.stopPropagation();
                dismissPushBanner();
              }}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5 rounded-full hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors flex-shrink-0"
              title="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Content Body with full visible heading without truncation */}
        <div className="space-y-1">
          <h4 className="text-[13px] font-bold text-slate-900 dark:text-white leading-snug break-words">
            {activePushBanner.body}
          </h4>

          <p className="text-[12px] text-slate-600 dark:text-slate-300 leading-relaxed">
            {activePushBanner.meta}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

