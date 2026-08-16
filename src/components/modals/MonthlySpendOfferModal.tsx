import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle2, Award, Sparkles, Plus, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MonthlyOfferOption {
  id: string;
  title: string;
  category: string;
  creditText: string;
  perk: string;
  description: string;
  icon: string;
}

const MONTHLY_OFFERS: MonthlyOfferOption[] = [
  {
    id: 'dining',
    title: 'Gourmet Dining & Restaurants',
    category: 'Dining Privileges',
    creditText: '₹1,500 Credit',
    perk: '25% Instant Savings',
    description: 'Flat 25% discount & ₹1,500 monthly dining statement credit at curated partner restaurants and ITC Hotels.',
    icon: '🍽️',
  },
  {
    id: 'entertainment',
    title: 'Entertainment & Events',
    category: 'Entertainment Privileges',
    creditText: '₹1,500 Voucher',
    perk: 'BookMyShow & Live Passes',
    description: '₹1,500 voucher credit for premium cinema screenings, stand-up comedy shows, musicals, and live concerts.',
    icon: '🎟️',
  },
  {
    id: 'shopping',
    title: 'Retail & Luxury Shopping',
    category: 'Shopping Privileges',
    creditText: '₹1,500 Credit',
    perk: 'Fashion & Tech Stores',
    description: '₹1,500 statement credit across Apple Store, Tata CLiQ Luxury, Nykaa Luxe, and partner retail boutiques.',
    icon: '🛍️',
  },
];

export const MonthlySpendOfferModal: React.FC = () => {
  const { 
    isMonthlyOfferModalOpen, 
    setIsMonthlyOfferModalOpen, 
    selectedMonthlyOffers, 
    setSelectedMonthlyOffers,
    showToast 
  } = useApp();

  const [tempSelected, setTempSelected] = useState<string[]>(selectedMonthlyOffers);

  // Sync tempSelected whenever modal opens
  React.useEffect(() => {
    if (isMonthlyOfferModalOpen) {
      setTempSelected(selectedMonthlyOffers);
    }
  }, [isMonthlyOfferModalOpen, selectedMonthlyOffers]);

  if (!isMonthlyOfferModalOpen) return null;

  const handleToggleOffer = (id: string) => {
    if (tempSelected.includes(id)) {
      setTempSelected(prev => prev.filter(item => item !== id));
    } else {
      if (tempSelected.length >= 2) {
        // Auto-deselect oldest to keep maximum 2 seamlessly
        setTempSelected(prev => [prev[1], id]);
      } else {
        setTempSelected(prev => [...prev, id]);
      }
    }
  };

  const handleConfirm = () => {
    if (tempSelected.length === 0) {
      showToast('Please select at least 1 offer to opt-in.');
      return;
    }
    setSelectedMonthlyOffers(tempSelected);
    setIsMonthlyOfferModalOpen(false);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#007AFF', '#002D62', '#FFD700', '#FFFFFF'],
    });
    showToast(`Opted in to ${tempSelected.length} monthly spend perks! Credits unlock at ₹35,000 spend.`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
        {/* Backdrop */}
        <div 
          className="absolute inset-0" 
          onClick={() => setIsMonthlyOfferModalOpen(false)} 
        />

        {/* Bottom Sheet Modal */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="relative z-10 w-full max-w-[390px] bg-[#1C1C1E] rounded-t-3xl shadow-2xl p-5 border-t border-[#2C2C2E] select-none max-h-[90vh] overflow-y-auto text-white no-scrollbar"
        >
          {/* iOS Grab Handle */}
          <div className="w-12 h-1.5 bg-[#3A3A3C] rounded-full mx-auto mb-3" />

          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#007AFF]" />
              <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest">
                Monthly Spend Perk Choice
              </span>
            </div>
            <button
              onClick={() => setIsMonthlyOfferModalOpen(false)}
              className="p-1 rounded-full hover:bg-[#2C2C2E] text-[#8E8E93] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-xl font-bold text-white tracking-tight mb-1">
            Choose Your 2 Monthly Perks
          </h2>

          <p className="text-xs text-[#8E8E93] leading-relaxed mb-4">
            Opt-in to any <strong className="text-white">2 out of 3 offers</strong> to claim up to ₹3,000 in credits when you reach the ₹35,000 spend target this month.
          </p>

          {/* Status Tracker */}
          <div className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5 mb-3 text-xs">
            <span className="text-[#8E8E93]">Selections Active:</span>
            <span className={`font-bold ${tempSelected.length === 2 ? 'text-[#007AFF]' : 'text-amber-400'}`}>
              {tempSelected.length} of 2 Selected
            </span>
          </div>

          {/* Offer Option Cards (Selected are BLUE, uniform layout) */}
          <div className="space-y-3 mb-5">
            {MONTHLY_OFFERS.map((offer) => {
              const isSelected = tempSelected.includes(offer.id);

              return (
                <div
                  key={offer.id}
                  onClick={() => handleToggleOffer(offer.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#002D62]/40 border-[#007AFF] shadow-sm ring-1 ring-[#007AFF]/30'
                      : 'bg-[#2C2C2E]/60 border-[#3A3A3C] hover:border-[#48484A]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border ${
                      isSelected ? 'bg-[#002D62] border-[#007AFF]/50' : 'bg-[#1C1C1E] border-white/5'
                    }`}>
                      {offer.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${
                          isSelected ? 'text-[#007AFF]' : 'text-[#8E8E93]'
                        }`}>
                          {offer.category}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          isSelected
                            ? 'bg-[#007AFF]/20 text-sky-200 border-[#007AFF]/40'
                            : 'bg-white/5 text-[#8E8E93] border-white/10'
                        }`}>
                          {offer.creditText}
                        </span>
                      </div>

                      <h3 className={`text-xs font-bold leading-snug ${
                        isSelected ? 'text-white' : 'text-[#CBD5E1]'
                      }`}>
                        {offer.title}
                      </h3>

                      <p className="text-[11px] text-[#A1A1A6] mt-1 leading-snug">
                        {offer.description}
                      </p>

                      <div className="mt-2 text-[10.5px] font-semibold text-[#007AFF] flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#007AFF]" />
                        <span>{offer.perk}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Confirmation CTA */}
          <button
            onClick={handleConfirm}
            className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              tempSelected.length > 0
                ? 'bg-[#007AFF] hover:bg-[#0062CC] text-white active:scale-[0.98]'
                : 'bg-[#2C2C2E] text-[#8E8E93] cursor-not-allowed'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Confirm Category Selection</span>
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
