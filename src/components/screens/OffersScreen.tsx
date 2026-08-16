import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OFFERS_LIST } from '../../data/mockData';
import { 
  CheckCircle2, 
  Plus,
  Sparkles,
  Zap,
  Tag,
  Gift,
  Award,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

export const OffersScreen: React.FC = () => {
  const { showToast, setCurrentTab, setIsMonthlyOfferModalOpen } = useApp();
  const [offers, setOffers] = useState(OFFERS_LIST);
  const [filter, setFilter] = useState<'ALL' | 'ENROLLED' | 'HOTELS' | 'DINING' | 'SHOPPING'>('ALL');

  const toggleEnroll = (id: string) => {
    setOffers(prev => prev.map(o => {
      if (o.id === id) {
        const nextState = !o.isEnrolled;
        showToast(nextState ? `Enrolled in offer: ${o.merchant}` : `Unenrolled from: ${o.merchant}`);
        return { ...o, isEnrolled: nextState };
      }
      return o;
    }));
  };

  const filteredOffers = offers.filter(o => {
    if (filter === 'ENROLLED') return o.isEnrolled;
    if (filter === 'HOTELS') return o.category.toLowerCase().includes('hotel') || o.category.toLowerCase().includes('travel');
    if (filter === 'DINING') return o.category.toLowerCase().includes('dining');
    if (filter === 'SHOPPING') return o.category.toLowerCase().includes('shopping') || o.category.toLowerCase().includes('electronics');
    return true;
  });

  return (
    <div className="w-full pb-10 px-4 pt-1 select-none bg-[#000000] text-white">
      {/* Header */}
      <div className="mb-4">
        <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest block">
          Amex Offers & Privileges
        </span>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Offers
        </h1>
        <p className="text-xs text-[#8E8E93] mt-0.5">
          Curated statement credits, merchant privileges, and tailored points perks.
        </p>
      </div>

      {/* MONTHLY SPEND TARGET CARD */}
      <div 
        onClick={() => setIsMonthlyOfferModalOpen(true)}
        className="mb-5 bg-gradient-to-br from-[#1C1C1E] to-[#252528] border border-[#007AFF]/30 hover:border-[#007AFF]/60 rounded-2xl p-4 shadow-sm cursor-pointer group transition-all"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#007AFF]" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Monthly Spend Bonus
            </span>
          </div>
          <span className="text-[11px] font-bold text-[#007AFF] group-hover:underline flex items-center gap-0.5">
            View Offers <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <p className="text-xs font-semibold text-white leading-snug">
          Spend INR 12,500 by 31 Aug to get upto 3000 rupee spending credits in categories of your choice.
        </p>

        <div className="flex items-center justify-between text-[11px] text-[#8E8E93] mt-2.5 pt-2 border-t border-white/5">
          <span>Target: ₹35,000 (₹22.5k Reached)</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentTab('spend');
            }}
            className="text-xs font-bold text-[#007AFF] hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            View Tracker <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* FEATURED BENEFITS (WHAT YOU CAN GET FOR X POINTS) */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2.5 px-1">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              Featured Benefits
            </h2>
          </div>
          <span className="text-[10px] text-[#8E8E93]">
            2 Featured Perks
          </span>
        </div>

        <div className="space-y-2.5">
          {/* Featured 1: Apple BKC */}
          <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-3.5 shadow-sm">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#2C2C2E] border border-white/10 flex items-center justify-center text-lg">
                  🍎
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">Apple BKC & Online Store</h3>
                  <span className="text-[10px] text-[#8E8E93]">Shopping & Technology</span>
                </div>
              </div>
              <span className="text-[9px] font-bold text-[#007AFF] bg-[#007AFF]/10 px-2 py-0.5 rounded-full border border-[#007AFF]/20">
                Tailored for you
              </span>
            </div>

            <div className="bg-[#002D62]/40 border border-[#007AFF]/40 rounded-xl p-2.5 mb-2">
              <div className="text-[11px] font-bold text-[#007AFF] flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-400" />
                What you can get for 24,000 pts
              </div>
              <p className="text-[11px] text-white font-medium mt-0.5">
                ₹12,000 Apple Store Voucher — Instant credit toward AirPods, Apple Watch, or accessories
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/5">
              <span className="text-[#007AFF] font-semibold text-[10.5px]">Enrolled: 5X Points + ₹5k Credit</span>
              <button
                onClick={() => setCurrentTab('rewards')}
                className="text-[11px] font-bold text-[#007AFF] hover:underline cursor-pointer"
              >
                Redeem Points →
              </button>
            </div>
          </div>

          {/* Featured 2: Restaurant Offer 25% Off */}
          <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-3.5 shadow-sm">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#2C2C2E] border border-white/10 flex items-center justify-center text-lg">
                  🍽️
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">ITC Hotels & Luxury Dining</h3>
                  <span className="text-[10px] text-[#8E8E93]">Fine Dining & Culinary</span>
                </div>
              </div>
              <span className="text-[9px] font-bold text-[#007AFF] bg-[#007AFF]/10 px-2 py-0.5 rounded-full border border-[#007AFF]/20">
                25% OFF DINING
              </span>
            </div>

            <div className="bg-[#002D62]/40 border border-[#007AFF]/40 rounded-xl p-2.5 mb-2">
              <div className="text-[11px] font-bold text-[#007AFF] flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-400" />
                What you can get for 10,000 pts
              </div>
              <p className="text-[11px] text-white font-medium mt-0.5">
                25% Off Total Dining Bill + ₹5,000 Dining Voucher at Bukhara, Dum Pukht & 2,000+ luxury restaurants
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/5">
              <span className="text-[#007AFF] font-semibold text-[10.5px]">Enrolled: Flat 25% Instant Savings</span>
              <button
                onClick={() => setCurrentTab('rewards')}
                className="text-[11px] font-bold text-[#007AFF] hover:underline cursor-pointer"
              >
                Redeem Points →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar">
        {[
          { id: 'ALL', label: 'All Offers' },
          { id: 'ENROLLED', label: 'Saved to Card' },
          { id: 'HOTELS', label: 'Hotels & Travel' },
          { id: 'DINING', label: 'Dining & Resy' },
          { id: 'SHOPPING', label: 'Shopping & Retail' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`py-1.5 px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              filter === tab.id
                ? 'bg-[#007AFF] text-white'
                : 'bg-[#1C1C1E] text-[#8E8E93] hover:text-white border border-[#2C2C2E]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Offers Cards */}
      <div className="space-y-3">
        {filteredOffers.map((offer) => (
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3 hover:border-[#3A3A3C] transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#2C2C2E] border border-white/5 flex items-center justify-center text-2xl flex-shrink-0">
                {offer.logo}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white truncate">
                    {offer.merchant}
                  </h3>
                  <span className="text-[10px] text-[#8E8E93] font-medium flex-shrink-0">
                    {offer.expiry}
                  </span>
                </div>

                <div className="text-xs font-bold text-[#007AFF] mt-0.5">
                  {offer.discount}
                </div>

                <p className="text-[11px] text-[#8E8E93] mt-1 leading-snug">
                  {offer.description}
                </p>
              </div>
            </div>

            {/* Bottom Action Row */}
            <div className="flex items-center justify-between pt-2.5 border-t border-[#2C2C2E]">
              <span className="text-[10px] font-medium text-[#8E8E93] uppercase tracking-wider">
                {offer.category}
              </span>

              <button
                onClick={() => toggleEnroll(offer.id)}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  offer.isEnrolled
                    ? 'bg-[#002D62] text-[#007AFF] border border-[#007AFF]/40'
                    : 'bg-[#002D62] text-white hover:bg-[#003B80] border border-[#007AFF]/30'
                }`}
              >
                {offer.isEnrolled ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Added to Card</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Save to Card</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
