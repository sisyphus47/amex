import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ChevronLeft, 
  Info, 
  RotateCw, 
  CreditCard, 
  Star,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { motion } from 'motion/react';

export const PayOverTimeScreen: React.FC = () => {
  const { 
    setCurrentTab, 
    isPayOverTimeActive, 
    setIsPayOverTimeActive, 
    payOverTimeLimit, 
    payOverTimeAvailable,
    showToast 
  } = useApp();

  const handleToggle = () => {
    setIsPayOverTimeActive(prev => !prev);
    if (!isPayOverTimeActive) {
      showToast('Pay Over Time is now Active on your Card');
    } else {
      showToast('Pay Over Time has been Deactivated');
    }
  };

  return (
    <div className="w-full pb-10 px-4 pt-1 select-none bg-[#000000] text-white min-h-full font-sans">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between py-2 mb-2 border-b border-[#1C1C1E]">
        <button
          onClick={() => setCurrentTab('card')}
          className="flex items-center gap-1 text-[#007AFF] text-xs font-bold hover:underline cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          <span>Card Controls</span>
        </button>

        <button
          onClick={() => showToast('Pay Over Time allows revolving eligible balances up to your limit at 3.5%/month.')}
          className="text-xs font-bold text-[#007AFF] hover:underline flex items-center gap-1 cursor-pointer"
        >
          <span>FAQ</span>
          <HelpCircle className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Title & Status */}
      <div className="mb-5 pt-1">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Pay Over Time
        </h1>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-[#8E8E93] font-medium">
            Status:
          </span>
          <span className={`text-xs font-bold ${isPayOverTimeActive ? 'text-[#007AFF]' : 'text-[#8E8E93]'}`}>
            {isPayOverTimeActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      {/* Limits & Rate Table Card */}
      <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm mb-5 divide-y divide-[#2C2C2E]">
        {/* Available Pay Over Time Limit */}
        <div className="pb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-white">
              Available Pay Over Time Limit
            </span>
            <Info className="w-3.5 h-3.5 text-[#8E8E93]" />
          </div>
          <span className="text-xs font-bold text-white font-mono">
            {isPayOverTimeActive ? `₹${payOverTimeAvailable.toLocaleString('en-IN')}.00` : '—'}
          </span>
        </div>

        {/* Total Pay Over Time Limit */}
        <div className="py-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-white">
              Total Pay Over Time Limit
            </span>
            <Info className="w-3.5 h-3.5 text-[#8E8E93]" />
          </div>
          <span className="text-xs font-bold text-white font-mono">
            {isPayOverTimeActive ? `₹${payOverTimeLimit.toLocaleString('en-IN')}.00` : '—'}
          </span>
        </div>

        {/* Interest Rate / APR */}
        <div className="pt-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-white">
            Interest Rate
          </span>
          <span className="text-xs font-bold text-[#007AFF] font-mono">
            3.5% / month
          </span>
        </div>
      </div>

      {/* About Pay Over Time Section */}
      <div className="mb-6 space-y-3">
        <h2 className="text-xs font-bold text-white uppercase tracking-wider px-1">
          About Pay Over Time
        </h2>
        
        <p className="text-xs text-[#8E8E93] leading-relaxed px-1">
          With Pay Over Time, you can carry a balance with interest and pay down the balance at your own pace, as long as you pay at least your minimum due each month.
        </p>

        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm space-y-4">
          {/* Feature 1 */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#002D62] text-[#007AFF] flex items-center justify-center flex-shrink-0 border border-[#007AFF]/20 mt-0.5">
              <RotateCw className="w-4 h-4" />
            </div>
            <p className="text-xs text-[#E5E5EA] leading-snug">
              Eligible charges are added to your Pay Over Time balance, up to your Pay Over Time Limit.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#002D62] text-[#007AFF] flex items-center justify-center flex-shrink-0 border border-[#007AFF]/20 mt-0.5">
              <CreditCard className="w-4 h-4" />
            </div>
            <p className="text-xs text-[#E5E5EA] leading-snug">
              Each month, you can pay your balance in full, the minimum due, or any amount in between. Balances may incur interest of 3.5% per month.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-950/50 text-amber-400 flex items-center justify-center flex-shrink-0 border border-amber-800/30 mt-0.5">
              <Star className="w-4 h-4" />
            </div>
            <p className="text-xs text-[#E5E5EA] leading-snug">
              You'll still earn Membership Rewards points on your purchases even if you choose to pay over time.
            </p>
          </div>
        </div>
      </div>

      {/* Primary Toggle Action Button */}
      <div className="pt-2">
        <button
          onClick={handleToggle}
          className={`w-full py-3.5 rounded-xl font-bold text-xs transition-all active:scale-[0.99] cursor-pointer shadow-sm ${
            isPayOverTimeActive
              ? 'bg-[#1C1C1E] border border-rose-800/50 text-rose-400 hover:bg-rose-950/30'
              : 'bg-[#007AFF] text-white hover:bg-[#0066CC]'
          }`}
        >
          {isPayOverTimeActive ? 'Deactivate' : 'Activate Pay Over Time'}
        </button>
      </div>
    </div>
  );
};
