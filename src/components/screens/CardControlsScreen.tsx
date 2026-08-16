import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AmexPlatinumCard } from '../AmexPlatinumCard';
import { ChevronRight, Clock, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';

export const CardControlsScreen: React.FC = () => {
  const { 
    transactions, 
    setSelectedTxForEmi, 
    showToast,
    isVirtualCardActive,
    setIsVirtualCardActive,
    isVirtualCardFrozen,
    setIsVirtualCardFrozen,
    regenerateVirtualCardNumber,
    virtualCardNumber,
    isPayOverTimeActive,
    payOverTimeLimit,
    setCurrentTab
  } = useApp();

  const [contactlessEnabled, setContactlessEnabled] = useState(true);
  const [internationalEnabled, setInternationalEnabled] = useState(true);
  const [onlineSpendLimit, setOnlineSpendLimit] = useState(250000);
  const [showPinModal, setShowPinModal] = useState(false);

  // Eligible EMI transactions (transactions above ₹5,000)
  const eligibleEmiTransactions = transactions.filter(t => t.amount >= 5000 && t.isEligibleForEmi);

  const handleCopyCard = () => {
    navigator.clipboard?.writeText(virtualCardNumber.replace(/\s+/g, ''));
    showToast('Card number copied to clipboard');
  };

  const handleToggleFreeze = () => {
    setIsVirtualCardFrozen(prev => !prev);
    showToast(isVirtualCardFrozen ? 'Virtual card active' : 'Virtual card frozen');
  };

  const handleRotate = () => {
    regenerateVirtualCardNumber();
    showToast('New dynamic security CVV generated');
  };

  const handleToggleVirtualCard = () => {
    setIsVirtualCardActive(prev => !prev);
    showToast(isVirtualCardActive ? 'Virtual card deactivated' : 'Virtual card activated for online shopping');
  };

  return (
    <div className="w-full pb-10 px-4 pt-1 select-none bg-[#000000] text-white font-sans">
      {/* Top Header */}
      <h1 className="text-2xl font-bold text-white mb-4 tracking-tight">Card Controls</h1>

      <div className="space-y-4">
        {/* VIRTUAL CARD ACTIVATION SECTION */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#002D62] text-[#007AFF] flex items-center justify-center border border-[#007AFF]/20">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  Activate Virtual Card
                </span>
                <span className="text-[10px] text-[#8E8E93]">
                  For safe online & digital transactions
                </span>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              onClick={handleToggleVirtualCard}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                isVirtualCardActive ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  isVirtualCardActive ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* VIRTUAL CARD DISPLAY (When Active) */}
        {isVirtualCardActive ? (
          <>
            <AmexPlatinumCard showFlipControls={false} />

            {/* 3 Quick Action Tiles: Copy | Freeze | Rotate */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={handleCopyCard}
                className="bg-[#1C1C1E] p-3 rounded-2xl border border-[#2C2C2E] shadow-sm flex flex-col items-center gap-1.5 hover:bg-[#2C2C2E] transition-all active:scale-95 cursor-pointer"
              >
                <div className="text-lg">📋</div>
                <span className="text-[10px] font-bold uppercase text-[#8E8E93]">Copy</span>
              </button>

              <button
                onClick={handleToggleFreeze}
                className={`p-3 rounded-2xl border shadow-sm flex flex-col items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                  isVirtualCardFrozen
                    ? 'bg-rose-950/40 border-rose-800/40 text-rose-300'
                    : 'bg-[#1C1C1E] border-[#2C2C2E] text-[#8E8E93] hover:bg-[#2C2C2E]'
                }`}
              >
                <div className="text-lg">❄️</div>
                <span className="text-[10px] font-bold uppercase">
                  {isVirtualCardFrozen ? 'Unfreeze' : 'Freeze'}
                </span>
              </button>

              <button
                onClick={handleRotate}
                className="bg-[#1C1C1E] p-3 rounded-2xl border border-[#2C2C2E] shadow-sm flex flex-col items-center gap-1.5 text-[#007AFF] hover:bg-[#2C2C2E] transition-all active:scale-95 cursor-pointer"
              >
                <div className="text-lg">🔄</div>
                <span className="text-[10px] font-bold uppercase">Rotate CVV</span>
              </button>
            </div>
          </>
        ) : (
          <div className="bg-[#1C1C1E]/60 border border-[#2C2C2E] rounded-2xl p-4 text-center">
            <ShieldCheck className="w-8 h-8 text-[#8E8E93] mx-auto mb-1.5 opacity-60" />
            <p className="text-xs text-[#8E8E93]">
              Virtual card is deactivated. Activate above to generate a dynamic card number for online checkout.
            </p>
          </div>
        )}

        {/* PAY OVER TIME CONTROL CARD */}
        <div 
          onClick={() => setCurrentTab('payovertime')}
          className="bg-[#1C1C1E] border border-[#2C2C2E] hover:border-[#007AFF]/50 rounded-2xl p-4 shadow-sm transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#002D62] text-[#007AFF] flex items-center justify-center border border-[#007AFF]/20 flex-shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white block">
                    Pay Over Time
                  </span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                    isPayOverTimeActive
                      ? 'bg-[#002D62] text-[#007AFF] border border-[#007AFF]/30'
                      : 'bg-[#2C2C2E] text-[#8E8E93]'
                  }`}>
                    {isPayOverTimeActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <span className="text-[10px] text-[#8E8E93]">
                  {isPayOverTimeActive
                    ? `Limit ₹${payOverTimeLimit.toLocaleString('en-IN')} · 3.5%/mo`
                    : 'Flexible monthly revolving credit'}
                </span>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-[#8E8E93] group-hover:text-[#007AFF] group-hover:translate-x-0.5 transition-all" />
          </div>
        </div>

        {/* EMI CONVERSION SECTION */}
        <div>
          <div className="flex justify-between items-center mb-2 px-1">
            <h3 className="text-xs font-bold text-[#8E8E93] uppercase tracking-wider">
              Eligible for EMI
            </h3>
            <span className="text-[10px] text-[#007AFF] font-bold">14% p.a.</span>
          </div>

          <div className="space-y-2">
            {eligibleEmiTransactions.map(tx => (
              <div
                key={tx.id}
                className="bg-[#1C1C1E] p-3.5 rounded-2xl shadow-sm border border-[#2C2C2E] flex justify-between items-center hover:border-[#3A3A3C] transition-all"
              >
                <div>
                  <p className="text-sm font-bold text-white">{tx.merchant}</p>
                  <p className="text-xs text-[#8E8E93] mt-0.5">
                    ₹{tx.amount.toLocaleString('en-IN')} · {tx.date}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedTxForEmi(tx)}
                  className="text-xs font-bold text-[#007AFF] border border-[#007AFF]/40 hover:bg-[#002D62] px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                >
                  Convert
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Card Security Controls */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm space-y-3">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Card Preferences
          </h3>

          <div className="divide-y divide-[#2C2C2E]">
            {/* Contactless */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Contactless Tap & Pay</span>
                <span className="text-[10px] text-[#8E8E93]">Up to ₹5,000 without PIN</span>
              </div>
              <button
                onClick={() => setContactlessEnabled(!contactlessEnabled)}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  contactlessEnabled ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    contactlessEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* International */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">International Usage</span>
                <span className="text-[10px] text-[#8E8E93]">Foreign currency transactions</span>
              </div>
              <button
                onClick={() => setInternationalEnabled(!internationalEnabled)}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  internationalEnabled ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    internationalEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Reset PIN */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Reset PIN</span>
                <span className="text-[10px] text-[#8E8E93]">ATM & point of sale</span>
              </div>
              <button
                onClick={() => setShowPinModal(true)}
                className="text-xs font-bold text-[#007AFF] hover:underline cursor-pointer"
              >
                Change PIN
              </button>
            </div>
          </div>

          {/* Spend Limit */}
          <div className="pt-2">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-semibold text-[#8E8E93]">Daily Online Limit</span>
              <span className="font-bold text-[#007AFF]">₹{onlineSpendLimit.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="50000"
              max="1000000"
              step="25000"
              value={onlineSpendLimit}
              onChange={(e) => setOnlineSpendLimit(Number(e.target.value))}
              className="w-full h-1.5 bg-[#2C2C2E] rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
            />
          </div>
        </div>
      </div>

      {/* PIN Reset Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
          <div className="absolute inset-0" onClick={() => setShowPinModal(false)} />
          <div className="relative z-10 w-full max-w-[390px] bg-[#1C1C1E] rounded-t-3xl p-6 border-t border-[#2C2C2E] text-white">
            <h3 className="text-base font-bold text-white mb-1">Set New Card PIN</h3>
            <p className="text-xs text-[#8E8E93] mb-4">OTP dispatched to registered mobile.</p>
            <div className="flex justify-center gap-3 my-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-xl border border-[#3A3A3C] bg-[#2C2C2E] flex items-center justify-center text-lg font-bold">
                  •
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setShowPinModal(false);
                showToast('Card PIN updated');
              }}
              className="w-full py-3 rounded-xl bg-[#007AFF] text-white font-bold text-xs shadow-md cursor-pointer"
            >
              Confirm PIN
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
