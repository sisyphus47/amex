import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { UPCOMING_ITEMS, WEEKLY_SPEND_DATA } from '../../data/mockData';
import { 
  ChevronRight, 
  MessageSquare, 
  CheckCircle2, 
  CreditCard,
  Plane, 
  Bed, 
  Utensils, 
  Armchair,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CardState } from '../../types';
import { AmexCardVisual } from '../cards/AmexCardVisual';

export const HomeScreen: React.FC = () => {
  const {
    setCurrentTab,
    showToast,
    availableCards,
    activeCardId,
    setActiveCardId,
    activeCard,
    transactions,
    setSelectedTxForPoints,
    setSelectedTxForEmi,
    isPayOverTimeActive,
    payOverTimeAvailable,
    payOverTimeLimit
  } = useApp();

  const [selectedWeekIdx, setSelectedWeekIdx] = useState<number>(4);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Scroll active card into view when activeCardId changes
  useEffect(() => {
    const targetCardEl = cardRefs.current[activeCardId];
    if (targetCardEl && carouselRef.current) {
      targetCardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeCardId]);

  const formattedTotalBalance = `₹${Math.max(0, activeCard.totalBalance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

  return (
    <div className="w-full pb-14 px-4 pt-1 select-none bg-[#000000] text-white min-h-full font-sans">
      {/* 1. TOP APP HEADER */}
      <div className="flex items-center justify-between pt-1 pb-3">
        {/* Left: Card Switcher Button (Tapping returns to Welcome / Switcher screen) */}
        <button
          onClick={() => setCurrentTab('welcome')}
          className="flex items-center gap-2 text-left hover:opacity-85 active:scale-98 transition-all cursor-pointer group max-w-[280px]"
          title="Switch Card / Return to Welcome Screen"
        >
          <div className="w-8 h-8 rounded-lg bg-[#007AFF]/15 border border-[#007AFF]/30 flex items-center justify-center flex-shrink-0 text-[#007AFF] group-hover:bg-[#007AFF]/25 transition-colors">
            <CreditCard className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white tracking-tight truncate flex items-center gap-1">
              <span className="truncate">{activeCard.name}</span>
            </div>
            <div className="text-[11px] text-[#8E8E93] font-mono leading-none mt-0.5">
              {activeCard.cardNumberMasked}
            </div>
          </div>
        </button>

        {/* Right: Concierge Chat Icon */}
        <button
          onClick={() => showToast('Connecting to 24/7 Platinum Concierge & Support...')}
          className="w-9 h-9 rounded-full bg-[#1C1C1E] border border-[#2C2C2E] text-[#007AFF] hover:bg-[#2C2C2E] active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-xs"
          title="Support Chat"
        >
          <MessageSquare className="w-4 h-4 stroke-[2]" />
        </button>
      </div>

      {/* 2. HORIZONTAL CARD CAROUSEL WITH SLEEK CARD TITLE DISPLAY */}
      <div className="mb-4">
        {/* Sleek Card Title Header right above the card - Fully visible without truncation */}
        <div className="px-1 pb-2.5 flex items-start justify-between gap-2.5">
          <h2 className="text-sm sm:text-[15px] font-bold text-white tracking-tight leading-snug">
            {activeCard.name}
          </h2>
          <span className="text-xs font-mono font-bold text-[#8E8E93] bg-[#1C1C1E] px-2 py-0.5 rounded-md border border-[#2C2C2E] shrink-0 whitespace-nowrap mt-0.5">
            {activeCard.cardNumberMasked}
          </span>
        </div>

        {/* HORIZONTAL CARD CAROUSEL with peeking adjacent cards */}
        <div className="relative -mx-4 px-4 overflow-hidden py-1">
          <div 
            ref={carouselRef}
            className="flex items-center gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory py-2 px-6 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {availableCards.map((card) => {
              const isSelected = card.id === activeCardId;

              return (
                <motion.div
                  key={card.id}
                  ref={(el) => { cardRefs.current[card.id] = el; }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveCardId(card.id)}
                  className={`snap-center shrink-0 w-[78%] max-w-[290px] cursor-pointer transition-all duration-300 ${
                    isSelected 
                      ? 'scale-100 opacity-100 ring-2 ring-[#007AFF]/60 rounded-2xl shadow-2xl' 
                      : 'scale-[0.92] opacity-50 hover:opacity-80'
                  }`}
                >
                  <AmexCardVisual card={card} size="lg" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. CONSOLIDATED ACCOUNT DETAILS CARD (Screenshot 1) */}
      <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm mb-4 space-y-3.5">
        {/* Total Balance */}
        <div>
          <span className="text-xs text-[#8E8E93] font-medium block">
            Total balance
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5 block">
            {formattedTotalBalance}
          </span>
        </div>

        {/* Balance Due & Due Status */}
        <div className="pt-2 border-t border-[#2C2C2E]/80 flex justify-between items-baseline">
          <div>
            <span className="text-xs text-[#8E8E93] font-medium block">
              Balance due
            </span>
            <span className="text-xs text-[#8E8E93] mt-0.5 block">
              {activeCard.paymentStatusText || (activeCard.balanceDue > 0 ? `Due on ${activeCard.dueDate}` : 'Payment not required at this time')}
            </span>
          </div>
          <span className="text-sm font-bold text-white">
            ₹{activeCard.balanceDue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
        </div>

        {/* Minimum Balance Due (Only on Credit Cards: Platinum Travel & Membership Rewards) */}
        {activeCard.cardType !== 'platinum' && activeCard.minimumDue > 0 && (
          <div className="pt-2 border-t border-[#2C2C2E]/80 flex justify-between items-center">
            <span className="text-xs text-[#8E8E93] font-medium">
              Minimum balance due
            </span>
            <span className="text-xs font-semibold text-white font-mono">
              ₹{activeCard.minimumDue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        )}

        {/* Available Credit (Only on Credit Cards with pre-set limit) */}
        {activeCard.cardType !== 'platinum' && (
          <div className="pt-2 border-t border-[#2C2C2E]/80 flex justify-between items-center">
            <span className="text-xs text-[#8E8E93] font-medium">
              Available credit
            </span>
            <span className="text-xs font-semibold text-white font-mono">
              ₹{activeCard.availableCredit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        )}

        {/* Pay Over Time Limit (When active) */}
        {isPayOverTimeActive && (
          <div 
            onClick={() => setCurrentTab('payovertime')}
            className="pt-2 border-t border-[#2C2C2E]/80 flex justify-between items-center cursor-pointer group hover:opacity-85 transition-opacity"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-[#8E8E93] font-medium">
                Pay Over Time limit
              </span>
              <span className="text-[9px] bg-[#002D62] text-[#007AFF] font-bold px-1.5 py-0.2 rounded border border-[#007AFF]/30">
                3.5%/mo
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs font-semibold text-white font-mono">
                ₹{payOverTimeAvailable.toLocaleString('en-IN')} avail.
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#8E8E93] group-hover:text-[#007AFF]" />
            </div>
          </div>
        )}

        {/* Membership Rewards */}
        <div className="pt-2 border-t border-[#2C2C2E]/80 flex justify-between items-center">
          <span className="text-xs text-[#8E8E93] font-medium">
            American Express Membership Rewards
          </span>
          <span className="text-xs font-bold text-[#007AFF]">
            {activeCard.pointsBalance.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Statements and Activity Link */}
        <div className="pt-2 border-t border-[#2C2C2E]/80">
          <button
            onClick={() => setCurrentTab('account')}
            className="text-xs font-bold text-[#007AFF] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Statements and Activity</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4. PRIMARY ACTION: MAKE A PAYMENT BUTTON (Screenshot 1) */}
      <div className="mb-5">
        <button
          onClick={() => setCurrentTab('payment')}
          className="w-full py-3 px-4 rounded-xl bg-[#002D62] hover:bg-[#003B80] active:scale-[0.99] border border-[#007AFF]/30 flex items-center justify-center gap-2 text-white font-bold text-sm shadow-sm transition-all cursor-pointer"
        >
          <div className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center text-xs font-bold">
            ₹
          </div>
          <span>Make a Payment</span>
        </button>
      </div>

      {/* Contextual Alert (if present) */}
      {activeCard.contextualAlert && (
        <motion.div
          key={activeCard.id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 p-3.5 rounded-2xl bg-[#002D62]/40 border border-[#007AFF]/30 flex items-start gap-2.5"
        >
          <span className="text-base flex-shrink-0 mt-0.5">{activeCard.contextualAlert.icon}</span>
          <div className="flex-1">
            <p className="text-xs text-[#E5E5EA] leading-snug">
              {activeCard.contextualAlert.text}
            </p>
          </div>
          {activeCard.contextualAlert.actionLabel && (
            <button
              onClick={() => {
                if (activeCard.cardType === 'platinum') setCurrentTab('benefits');
                else setCurrentTab('membership');
              }}
              className="text-[11px] font-bold text-[#007AFF] whitespace-nowrap hover:underline cursor-pointer"
            >
              {activeCard.contextualAlert.actionLabel}
            </button>
          )}
        </motion.div>
      )}

      {/* 5. RECENT ACTIVITY GROUPED BY DATE (Matching Screenshot 1) */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3 px-0.5">
          <h3 className="text-lg font-bold text-white tracking-tight">
            Recent Activity
          </h3>
          <button
            onClick={() => setCurrentTab('account')}
            className="text-xs font-semibold text-[#007AFF] hover:underline"
          >
            View All
          </button>
        </div>

        {/* Date Group 1: 6 Aug (Payment Received) */}
        <div className="mb-4">
          <h4 className="text-xs font-bold text-white mb-2 px-1">
            6 Aug
          </h4>
          <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Blue Circled Checkmark */}
                <div className="w-8 h-8 rounded-full bg-[#007AFF]/15 border border-[#007AFF]/40 flex items-center justify-center text-[#007AFF] flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#007AFF] tracking-tight block">
                    PAYMENT RECEIVED. THANK YOU
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    Auto-Debit from HDFC Bank
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-[#007AFF] font-mono">
                -₹43,757.20
              </span>
            </div>
          </div>
        </div>

        {/* Date Group 2: 30 Jul (Tim Hortons) */}
        <div className="mb-4">
          <h4 className="text-xs font-bold text-white mb-2 px-1">
            30 Jul
          </h4>
          <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-3.5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#2C2C2E] flex items-center justify-center text-sm flex-shrink-0">
                  ☕
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-white block truncate max-w-[190px]">
                    Tim Hortons India T2 70 BANGALORE
                  </span>
                  <span className="text-[10px] text-[#007AFF] font-medium">
                    2x Dining Points · ₹100 Monthly Credit Applied
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-white font-mono">
                ₹660.00
              </span>
            </div>

            {/* Quick Action: Cover with Points */}
            <div className="pt-2 border-t border-[#2C2C2E] flex justify-end">
              <button
                onClick={() => {
                  const tx = transactions.find(t => t.id === 'tx-1');
                  if (tx) setSelectedTxForPoints(tx);
                }}
                className="text-[11px] font-bold text-[#007AFF] hover:underline cursor-pointer"
              >
                Use 2,640 pts to Cover (₹660)
              </button>
            </div>
          </div>
        </div>

        {/* Date Group 3: 14 Aug & 10 Aug */}
        <div className="mb-4">
          <h4 className="text-xs font-bold text-white mb-2 px-1">
            Earlier Transactions
          </h4>
          <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-3.5 shadow-sm space-y-3">
            {/* BigBasket */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#2C2C2E] flex items-center justify-center text-sm flex-shrink-0">
                  🛒
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    BigBasket Supermarket
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    14 Aug · 2x Groceries (+65 pts)
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-white font-mono block">
                  ₹3,240.00
                </span>
                <button
                  onClick={() => {
                    const tx = transactions.find(t => t.id === 'tx-2');
                    if (tx) setSelectedTxForPoints(tx);
                  }}
                  className="text-[10px] text-[#007AFF] font-semibold hover:underline"
                >
                  Pay with Points
                </button>
              </div>
            </div>

            {/* Croma Electronics */}
            <div className="pt-2 border-t border-[#2C2C2E] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#2C2C2E] flex items-center justify-center text-sm flex-shrink-0">
                  📱
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    Croma Electronics Megastore
                  </span>
                  <span className="text-[10px] text-amber-400 font-medium">
                    10 Aug · Eligible for Smart EMI
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-white font-mono block">
                  ₹48,500.00
                </span>
                <button
                  onClick={() => {
                    const tx = transactions.find(t => t.id === 'tx-4');
                    if (tx) setSelectedTxForEmi(tx);
                  }}
                  className="text-[10px] text-amber-400 font-bold hover:underline"
                >
                  Convert to EMI
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. EXPLORE CARD BENEFITS HERO CARD */}
      <div className="mb-6">
        <motion.div
          whileHover={{ scale: 1.005 }}
          whileTap={{ scale: 0.995 }}
          onClick={() => setCurrentTab('benefits')}
          className="relative w-full h-48 rounded-2xl overflow-hidden cursor-pointer bg-[#1C1C1E] border border-[#2C2C2E] group shadow-lg"
        >
          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80"
            alt="Amex Travel"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

          {/* Floating Miniature Card */}
          <div className={`absolute top-3.5 left-3.5 w-20 h-13 rounded-lg bg-gradient-to-br ${activeCard.cardBgGradient} border border-white/60 shadow-md p-1 flex flex-col justify-between backdrop-blur-xs`}>
            <div className="flex justify-between items-center">
              <span className="text-[4.5px] font-black tracking-wider text-slate-900">AMERICAN EXPRESS</span>
              <div className="w-2 h-2 rounded-full bg-slate-300 flex items-center justify-center text-[4px]">
                {activeCard.cardType === 'platinum' ? '👑' : '✈️'}
              </div>
            </div>
            <div className="flex items-center justify-between text-[5px] font-bold text-slate-800">
              <span className="font-black truncate max-w-[40px]">{activeCard.shortName}</span>
              <span className="font-mono text-[4.5px]">{activeCard.cardNumberMasked.replace('••••', '')}</span>
            </div>
          </div>

          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-[#CBD5E1] font-bold block mb-0.5">
                Privileges & Access
              </span>
              <span className="text-sm font-bold tracking-tight block">
                EXPLORE CARD BENEFITS
              </span>
            </div>
            <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* 7. UPCOMING ITINERARIES */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3 px-0.5">
          <h3 className="text-lg font-bold text-white tracking-tight">
            Upcoming Itineraries
          </h3>
          <button 
            onClick={() => setCurrentTab('membership')}
            className="text-xs font-semibold text-[#007AFF] hover:underline"
          >
            All Bookings
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory">
          {UPCOMING_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.98 }}
              className="snap-start min-w-[260px] max-w-[280px] rounded-2xl bg-[#1C1C1E] border border-[#2C2C2E] overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div className="relative h-32 w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                {item.badge && (
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-black text-white bg-[#FF385C] shadow-sm">
                    {item.badge}
                  </span>
                )}
                <div className="absolute bottom-2 left-2.5 right-2.5">
                  <h4 className="text-sm font-bold text-white truncate">{item.title}</h4>
                  <span className="text-[11px] text-[#CBD5E1] block">{item.dateRange}</span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-[11px] text-[#8E8E93] truncate">{item.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 8. FINANCIAL VELOCITY / SPEND INSIGHTS */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-white tracking-tight mb-3 px-0.5">
          Spend Insights
        </h3>
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[11px] text-[#8E8E93] block">Weekly Spending</span>
              <span className="text-base font-bold text-white">{WEEKLY_SPEND_DATA[selectedWeekIdx].formattedAmount}</span>
            </div>
            <span className="text-xs text-[#8E8E93]">{WEEKLY_SPEND_DATA[selectedWeekIdx].rangeLabel}</span>
          </div>

          {/* Bar Visualizer */}
          <div className="flex items-end justify-between h-24 pt-4 px-1 gap-2">
            {WEEKLY_SPEND_DATA.map((data, idx) => {
              const isSelected = idx === selectedWeekIdx;
              return (
                <div
                  key={data.weekLabel}
                  onClick={() => setSelectedWeekIdx(idx)}
                  className="flex-1 flex flex-col items-center gap-2 cursor-pointer group"
                >
                  <div className="w-full bg-[#2C2C2E] h-16 rounded-lg overflow-hidden flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${data.heightPercent}%` }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className={`w-full rounded-t-sm transition-colors ${
                        isSelected ? 'bg-[#007AFF]' : 'bg-[#3A3A3C] group-hover:bg-[#48484A]'
                      }`}
                    />
                  </div>
                  <span className={`text-[10px] font-medium ${isSelected ? 'text-[#007AFF] font-bold' : 'text-[#8E8E93]'}`}>
                    {data.weekLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 9. HERITAGE SEAL */}
      <div className="pt-4 text-center">
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#8E8E93] font-bold block">
          MEMBER SINCE
        </span>
        <span className="text-sm font-bold text-[#CBD5E1] tracking-wider mt-0.5 font-mono">
          2016
        </span>
      </div>
    </div>
  );
};
