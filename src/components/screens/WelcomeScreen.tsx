import React, { useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'motion/react';
import { CardState } from '../../types';
import { ShieldCheck } from 'lucide-react';
import { AmexCardVisual } from '../cards/AmexCardVisual';

export const WelcomeScreen: React.FC = () => {
  const { availableCards, activeCardId, setActiveCardId, setCurrentTab, showToast } = useApp();
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Scroll active card into view when activeCardId changes
  useEffect(() => {
    const targetCardEl = cardRefs.current[activeCardId];
    if (targetCardEl && carouselRef.current) {
      targetCardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeCardId]);

  const handleCardClick = (card: CardState) => {
    if (card.id === activeCardId) {
      // If tapping active card, enter the home screen
      setCurrentTab('home');
    } else {
      // If tapping adjacent visible card, make it active
      setActiveCardId(card.id);
    }
  };

  const handleLogout = () => {
    showToast('Secure Session Closed. Biometric Login Required.');
  };

  return (
    <div className="w-full pb-14 px-4 pt-1 select-none bg-[#000000] text-white min-h-full font-sans flex flex-col justify-between">
      <div>
        {/* Top Header Bar with Log out */}
        <div className="flex items-center justify-between pt-1 pb-4">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#007AFF]" />
            <span className="text-xs font-semibold text-[#8E8E93] tracking-tight">Amex SafeKey®</span>
          </div>

          <button
            onClick={handleLogout}
            className="text-sm font-semibold text-[#007AFF] hover:text-[#0062CC] active:scale-95 transition-all cursor-pointer"
          >
            Log out
          </button>
        </div>

        {/* Page Title: Welcome */}
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome
          </h1>
          <p className="text-xs text-[#8E8E93] mt-0.5">
            Select an account to view and manage your card
          </p>
        </div>

        {/* Sleek Active Card Title right above the card - Fully visible without truncation */}
        <div className="px-1 pb-2 flex items-start justify-between gap-2.5">
          <h2 className="text-sm sm:text-[15px] font-bold text-white tracking-tight leading-snug">
            {availableCards.find(c => c.id === activeCardId)?.name || 'The American Express® Platinum Card'}
          </h2>
          <span className="text-xs font-mono font-bold text-[#8E8E93] bg-[#1C1C1E] px-2 py-0.5 rounded-md border border-[#2C2C2E] shrink-0 whitespace-nowrap mt-0.5">
            {availableCards.find(c => c.id === activeCardId)?.cardNumberMasked || '•••• 48291'}
          </span>
        </div>

        {/* HORIZONTAL CARD CAROUSEL with peeking adjacent cards */}
        <div className="relative -mx-4 px-4 overflow-hidden py-2">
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
                  onClick={() => handleCardClick(card)}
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

        {/* Selected Card Quick Status */}
        {(() => {
          const activeCard = availableCards.find(c => c.id === activeCardId) || availableCards[0];
          return (
            <div className="mt-4">
              {/* Quick Summary Pill Card */}
              <div 
                onClick={() => setCurrentTab('home')}
                className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-3.5 flex items-center justify-between cursor-pointer hover:border-[#3C3C3E] active:scale-[0.99] transition-all"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider block">
                    Membership Rewards®
                  </span>
                  <span className="text-base font-bold text-white tracking-tight">
                    {activeCard.pointsBalance.toLocaleString('en-IN')} pts
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider block">
                    Current Balance
                  </span>
                  <span className="text-base font-bold text-white tracking-tight">
                    ₹{activeCard.balanceDue.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};
