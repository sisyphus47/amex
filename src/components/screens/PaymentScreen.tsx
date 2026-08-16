import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ChevronLeft, 
  CreditCard, 
  Star, 
  Check, 
  Layers, 
  CheckCircle2, 
  Headphones, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

export const PaymentScreen: React.FC = () => {
  const { 
    setCurrentTab, 
    activeCard, 
    member, 
    executePayment, 
    showToast 
  } = useApp();

  const purchasePrice = 25000;
  const merchantName = 'Sony WH-1000XM5 Wireless Headphones';

  type PaymentMethodType = 'full' | 'pos_emi' | 'points';
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('full');

  // Point of Sale EMI options (14% p.a. vs post-purchase 16%)
  const [selectedTenure, setSelectedTenure] = useState<number>(6);
  const emiPlans = [
    { months: 3, monthly: 8527, rate: 14 },
    { months: 6, monthly: 4340, rate: 14 },
    { months: 12, monthly: 2245, rate: 14 },
  ];
  const activeEmiPlan = emiPlans.find(p => p.months === selectedTenure) || emiPlans[1];

  // Pay by points calculation (0.25 rate: 100,000 pts = ₹25,000)
  // User can choose full points (100k) or partial
  const [pointsToUse, setPointsToUse] = useState<number>(
    Math.min(member.pointsBalance, 100000)
  );
  const pointsRupeeCredit = Math.round(pointsToUse * 0.25);
  const remainingCashDue = Math.max(0, purchasePrice - pointsRupeeCredit);

  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirmPayment = () => {
    if (selectedMethod === 'points' && pointsToUse > member.pointsBalance) {
      showToast('Insufficient Membership Rewards points balance');
      return;
    }

    executePayment({
      merchant: merchantName,
      amount: purchasePrice,
      paymentMethod: selectedMethod,
      pointsUsed: selectedMethod === 'points' ? pointsToUse : 0,
      emiTenure: selectedMethod === 'pos_emi' ? activeEmiPlan.months : undefined,
      emiMonthly: selectedMethod === 'pos_emi' ? activeEmiPlan.monthly : undefined,
    });

    setIsSuccess(true);
    setTimeout(() => {
      setCurrentTab('home');
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="w-full min-h-[500px] flex flex-col items-center justify-center p-6 text-center bg-[#000000] text-white">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-16 h-16 rounded-full bg-[#007AFF]/20 border border-[#007AFF]/40 text-[#007AFF] flex items-center justify-center mb-4"
        >
          <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
        </motion.div>
        <h2 className="text-xl font-bold text-white mb-1">Payment Successful</h2>
        <p className="text-xs text-[#8E8E93] max-w-[260px] mb-4">
          ₹{purchasePrice.toLocaleString('en-IN')}.00 paid to Sony Center with {activeCard.name}
        </p>
        <span className="text-[11px] text-[#007AFF] font-medium animate-pulse">
          Returning to Home...
        </span>
      </div>
    );
  }

  return (
    <div className="w-full pb-10 px-4 pt-1 select-none bg-[#000000] text-white min-h-full font-sans">
      {/* Top Bar with Back Button */}
      <div className="flex items-center justify-between py-2 mb-2 border-b border-[#1C1C1E]">
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-1 text-[#007AFF] text-xs font-bold hover:underline cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          <span>Back</span>
        </button>
        <span className="text-xs font-bold text-[#8E8E93]">Checkout & Pay</span>
        <div className="w-4" />
      </div>

      {/* Card Header Display (Matching Screenshot) */}
      <div className="flex flex-col items-center justify-center text-center my-3">
        {/* Sleek Mini Card Graphic */}
        <div className="w-24 h-15 rounded-lg bg-gradient-to-tr from-[#94A3B8] via-[#E2E8F0] to-[#CBD5E1] border border-slate-300 p-2 text-slate-900 shadow-md flex flex-col justify-between mb-2.5">
          <div className="flex justify-between items-start">
            <span className="text-[7px] font-black tracking-widest uppercase">AMERICAN EXPRESS</span>
            <div className="w-3 h-3 rounded-full bg-blue-600/30" />
          </div>
          <div className="text-[8px] font-mono text-slate-800 text-left font-bold">
            {activeCard.cardNumberMasked}
          </div>
        </div>

        <h2 className="text-base font-bold text-white tracking-tight">
          {activeCard.name}
        </h2>
        <span className="text-xs font-mono text-[#8E8E93] mt-0.5">
          {activeCard.cardNumberMasked}
        </span>
      </div>

      {/* Item Purchase Context Card */}
      <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-3.5 shadow-sm mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#2C2C2E] border border-white/5 flex items-center justify-center text-lg flex-shrink-0">
            🎧
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-white truncate">
              Sony WH-1000XM5
            </h3>
            <span className="text-[10px] text-[#8E8E93] block">
              Noise Cancelling Headphones
            </span>
          </div>
        </div>
        <span className="text-sm font-bold text-white font-mono flex-shrink-0">
          ₹{purchasePrice.toLocaleString('en-IN')}.00
        </span>
      </div>

      {/* PAYMENT OPTIONS SECTION (Matching Screenshot) */}
      <div className="mb-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5 px-1">
          Payment Options
        </h3>

        <div className="space-y-2.5">
          {/* Option 1: Pay In Full */}
          <div
            onClick={() => setSelectedMethod('full')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
              selectedMethod === 'full'
                ? 'bg-[#1C1C1E] border-[#007AFF] ring-1 ring-[#007AFF]'
                : 'bg-[#1C1C1E] border-[#2C2C2E] hover:border-[#3A3A3C]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#2C2C2E] flex items-center justify-center text-white flex-shrink-0">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    Pay In Full
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    ₹{purchasePrice.toLocaleString('en-IN')}.00 added to statement
                  </span>
                </div>
              </div>

              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                selectedMethod === 'full'
                  ? 'bg-[#007AFF] border-[#007AFF] text-white'
                  : 'border-[#3A3A3C]'
              }`}>
                {selectedMethod === 'full' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>
          </div>

          {/* Option 2: Point of Sale EMI (14% p.a.) */}
          <div
            onClick={() => setSelectedMethod('pos_emi')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
              selectedMethod === 'pos_emi'
                ? 'bg-[#1C1C1E] border-[#007AFF] ring-1 ring-[#007AFF]'
                : 'bg-[#1C1C1E] border-[#2C2C2E] hover:border-[#3A3A3C]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#002D62] text-[#007AFF] flex items-center justify-center flex-shrink-0 border border-[#007AFF]/20">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">
                      Point of Sale EMI
                    </span>
                    <span className="text-[9px] bg-[#002D62] text-[#007AFF] font-bold px-1.5 py-0.2 rounded border border-[#007AFF]/30">
                      14% p.a.
                    </span>
                  </div>
                  <span className="text-[10px] text-[#8E8E93]">
                    Special POS rate (vs standard 16% post-purchase)
                  </span>
                </div>
              </div>

              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                selectedMethod === 'pos_emi'
                  ? 'bg-[#007AFF] border-[#007AFF] text-white'
                  : 'border-[#3A3A3C]'
              }`}>
                {selectedMethod === 'pos_emi' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>

            {/* Tenure Selector if POS EMI selected */}
            {selectedMethod === 'pos_emi' && (
              <div className="mt-3 pt-3 border-t border-[#2C2C2E] grid grid-cols-3 gap-2">
                {emiPlans.map((plan) => (
                  <button
                    key={plan.months}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTenure(plan.months);
                    }}
                    className={`py-2 px-1.5 rounded-xl border text-center transition-all ${
                      selectedTenure === plan.months
                        ? 'bg-[#007AFF]/15 border-[#007AFF] text-white'
                        : 'bg-[#2C2C2E]/60 border-transparent text-[#8E8E93] hover:text-white'
                    }`}
                  >
                    <span className="text-xs font-bold block">{plan.months} Months</span>
                    <span className="text-[10px] font-mono text-[#007AFF] font-bold block mt-0.5">
                      ₹{plan.monthly.toLocaleString('en-IN')}/mo
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Option 3: Use Membership Rewards points (Statement Credit) */}
          <div
            onClick={() => setSelectedMethod('points')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
              selectedMethod === 'points'
                ? 'bg-[#1C1C1E] border-[#007AFF] ring-1 ring-[#007AFF]'
                : 'bg-[#1C1C1E] border-[#2C2C2E] hover:border-[#3A3A3C]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-amber-950/50 text-amber-400 flex items-center justify-center flex-shrink-0 border border-amber-800/30">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    Use Membership Rewards® points
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    Balance: {member.pointsBalance.toLocaleString('en-IN')} points
                  </span>
                </div>
              </div>

              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                selectedMethod === 'points'
                  ? 'bg-[#007AFF] border-[#007AFF] text-white'
                  : 'border-[#3A3A3C]'
              }`}>
                {selectedMethod === 'points' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>

            {/* Points Slider / Selector if points selected */}
            {selectedMethod === 'points' && (
              <div className="mt-3 pt-3 border-t border-[#2C2C2E] space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-[#8E8E93]">Points to Redeem</span>
                  <span className="font-bold text-amber-400 font-mono">
                    {pointsToUse.toLocaleString('en-IN')} pts (₹{pointsRupeeCredit.toLocaleString('en-IN')})
                  </span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max={Math.min(member.pointsBalance, 100000)}
                  step="5000"
                  value={pointsToUse}
                  onChange={(e) => {
                    e.stopPropagation();
                    setPointsToUse(Number(e.target.value));
                  }}
                  className="w-full h-1.5 bg-[#2C2C2E] rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
                />
                <div className="flex justify-between text-[10px] text-[#8E8E93]">
                  <span>10,000 pts (₹2,500)</span>
                  <span>100,000 pts (₹25,000 Full)</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SUMMARY BREAKDOWN (Matching Screenshot 2) */}
      <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm mb-5 divide-y divide-[#2C2C2E]">
        <div className="pb-2.5 flex justify-between items-center text-xs">
          <span className="text-[#8E8E93]">Value</span>
          <span className="font-bold text-white font-mono">₹{purchasePrice.toLocaleString('en-IN')}.00</span>
        </div>

        {selectedMethod === 'points' && (
          <div className="py-2.5 flex justify-between items-center text-xs">
            <span className="text-[#8E8E93]">Points</span>
            <span className="font-bold text-amber-400 font-mono">{pointsToUse.toLocaleString('en-IN')}</span>
          </div>
        )}

        <div className="py-2.5 flex justify-between items-center text-xs">
          <span className="text-[#8E8E93]">Due Today</span>
          <span className="font-bold text-white font-mono">₹{purchasePrice.toLocaleString('en-IN')}.00</span>
        </div>

        {selectedMethod === 'points' && (
          <div className="py-2.5 flex justify-between items-center text-xs">
            <span className="text-[#8E8E93]">Statement Credit</span>
            <span className="font-bold text-[#007AFF] font-mono">-₹{pointsRupeeCredit.toLocaleString('en-IN')}.00</span>
          </div>
        )}

        {selectedMethod === 'pos_emi' && (
          <div className="py-2.5 flex justify-between items-center text-xs">
            <span className="text-[#8E8E93]">Monthly Installment ({activeEmiPlan.months} mo)</span>
            <span className="font-bold text-[#007AFF] font-mono">₹{activeEmiPlan.monthly.toLocaleString('en-IN')}/mo</span>
          </div>
        )}

        <div className="pt-2.5 flex justify-between items-center text-xs">
          <span className="font-bold text-white">Estimated Final Amount</span>
          <span className="font-bold text-white font-mono">
            {selectedMethod === 'points'
              ? `₹${remainingCashDue.toLocaleString('en-IN')}.00`
              : `₹${purchasePrice.toLocaleString('en-IN')}.00`}
          </span>
        </div>

        <div className="pt-3">
          <p className="text-[10px] text-[#8E8E93] leading-relaxed">
            Your statement credit may take up to a few days to appear on your account.
          </p>
        </div>
      </div>

      {/* Primary Action Button */}
      <button
        onClick={handleConfirmPayment}
        className="w-full py-3.5 rounded-xl bg-[#007AFF] hover:bg-[#0066CC] active:scale-[0.99] text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
      >
        <span>Confirm & Pay</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
