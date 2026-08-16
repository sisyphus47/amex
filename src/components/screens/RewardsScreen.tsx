import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { REWARD_OPTIONS } from '../../data/mockData';
import { RewardOption } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Plane, 
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Gift,
  Tag
} from 'lucide-react';

interface FeaturedPointBenefit {
  id: string;
  merchant: string;
  category: string;
  badge: string;
  pointsReq: number;
  pointsPrompt: string;
  benefitDescription: string;
  merchantOffer: string;
  logo: string;
  partnerKey: string;
}

const FEATURED_BENEFITS: FeaturedPointBenefit[] = [
  {
    id: 'feat-apple',
    merchant: 'Apple BKC & Online Store',
    category: 'Shopping & Technology',
    badge: 'Tailored for you',
    pointsReq: 24000,
    pointsPrompt: 'What you can get for 24,000 pts',
    benefitDescription: '₹12,000 Apple Store Voucher — Instant credit for AirPods, Apple Watch, or accessories.',
    merchantOffer: '5X Points Multiplier + ₹5,000 Instant Credit on Mac/iPhone',
    logo: '🍎',
    partnerKey: 'rew-apple',
  },
  {
    id: 'feat-restaurant',
    merchant: 'ITC Hotels & Luxury Dining',
    category: 'Fine Dining & Culinary',
    badge: '25% Off Dining',
    pointsReq: 10000,
    pointsPrompt: 'What you can get for 10,000 pts',
    benefitDescription: '25% Off Total Dining Bill + ₹5,000 Dining Voucher at Bukhara, Dum Pukht & partner restaurants.',
    merchantOffer: '25% Instant Savings & VIP Priority Table Reservations',
    logo: '🍽️',
    partnerKey: 'rew-taj',
  },
];

export const RewardsScreen: React.FC = () => {
  const { member, transactions, setSelectedTxForPoints, showToast } = useApp();
  const [selectedReward, setSelectedReward] = useState<RewardOption | null>(null);
  
  // In-app redemption transfer states
  const [transferAmount, setTransferAmount] = useState<number>(50000);
  const [membershipId, setMembershipId] = useState<string>('MB-849204918');
  const [isTransferring, setIsTransferring] = useState<boolean>(false);
  const [transferSuccess, setTransferSuccess] = useState<boolean>(false);

  const positivePointsTransactions = transactions.filter(t => t.pointsEarned > 0);

  const handleOpenRedemption = (reward: RewardOption) => {
    setSelectedReward(reward);
    setTransferAmount(Math.min(reward.pointsRequired, member.pointsBalance));
    if (reward.partnerName?.toLowerCase().includes('marriott')) {
      setMembershipId('MB-849204918');
    } else if (reward.partnerName?.toLowerCase().includes('singapore') || reward.partnerName?.toLowerCase().includes('krisflyer')) {
      setMembershipId('SQ-901428512');
    } else if (reward.partnerName?.toLowerCase().includes('taj')) {
      setMembershipId('TC-392019481');
    } else {
      setMembershipId('LY-772910482');
    }
    setTransferSuccess(false);
  };

  const handleExecuteTransfer = () => {
    if (transferAmount > member.pointsBalance) {
      showToast('Insufficient points balance for this transfer amount.');
      return;
    }
    if (!membershipId.trim()) {
      showToast('Please enter your partner membership account number.');
      return;
    }

    setIsTransferring(true);

    setTimeout(() => {
      setIsTransferring(false);
      setTransferSuccess(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#007AFF', '#34C759', '#FFD700', '#FFFFFF'],
      });
      showToast(`Successfully transferred ${transferAmount.toLocaleString('en-IN')} points to ${selectedReward?.partnerName || 'Partner'}!`);
    }, 1200);
  };

  // Helper to calculate partner points / conversion outcome according to ratio
  const calculatePartnerCurrencyOutcome = (reward: RewardOption, pts: number) => {
    if (reward.id === 'rew-marriott') {
      // 1:1 conversion
      return `${pts.toLocaleString('en-IN')} Marriott Bonvoy Points`;
    } else if (reward.category === 'Airlines') {
      // 2:1 conversion (e.g. 50k MR -> 25k Miles)
      const miles = Math.floor(pts / 2);
      return `${miles.toLocaleString('en-IN')} KrisFlyer Miles`;
    } else if (reward.category === 'Vouchers') {
      // INSTA Voucher (e.g. 24,000 pts -> ₹12,000 Voucher value)
      const voucherVal = Math.floor(pts * 0.5);
      return `₹${voucherVal.toLocaleString('en-IN')} INSTA Voucher`;
    } else if (reward.category === 'Statement') {
      // Direct Statement Credit at 0.25 rate (Use X points for Y statement credit)
      const creditVal = Math.floor(pts * 0.25);
      return `₹${creditVal.toLocaleString('en-IN')} Statement Credit`;
    }
    return reward.partnerCurrencyValue;
  };

  return (
    <div className="w-full pb-10 px-4 pt-1 select-none bg-[#000000] text-white">
      {/* Clean Authentic Membership Rewards Header (Matching Screenshot Layout) */}
      <div className="text-center py-5 px-4 mb-6 bg-gradient-to-b from-[#1C1C1E] to-[#121214] rounded-2xl border border-[#2C2C2E] shadow-sm">
        <span className="text-xs text-[#8E8E93] font-medium block">
          American Express Membership Rewards
        </span>
        <div className="text-4xl font-extrabold text-white tracking-tight my-1.5 font-mono">
          {member.pointsBalance.toLocaleString('en-IN')}
        </div>
        <span className="text-xs text-[#8E8E93] block mb-4">
          Available balance
        </span>
        <button
          onClick={() => {
            const el = document.getElementById('points-ledger-section');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            } else {
              showToast('Viewing Membership Rewards activity history');
            }
          }}
          className="inline-flex items-center justify-center px-7 py-2.5 rounded-xl bg-[#007AFF] hover:bg-[#0066D6] active:scale-95 text-white font-bold text-xs tracking-wide shadow-md transition-all cursor-pointer"
        >
          View Activity
        </button>
      </div>

      {/* FEATURED BENEFITS: Points Prompts */}
      <div className="mb-6">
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

        <div className="space-y-3">
          {FEATURED_BENEFITS.map((feat) => {
            const partnerReward = REWARD_OPTIONS.find(r => r.id === feat.partnerKey) || REWARD_OPTIONS[0];

            return (
              <div
                key={feat.id}
                className="bg-gradient-to-br from-[#1C1C1E] to-[#252528] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm hover:border-[#3A3A3C] transition-all"
              >
                {/* Header with Merchant & Badge */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#2C2C2E] border border-white/10 flex items-center justify-center text-xl flex-shrink-0">
                      {feat.logo}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-white truncate">
                        {feat.merchant}
                      </h3>
                      <span className="text-[10px] text-[#8E8E93] block">
                        {feat.category}
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-[#007AFF] bg-[#007AFF]/10 px-2 py-0.5 rounded-full border border-[#007AFF]/20 whitespace-nowrap">
                    {feat.badge}
                  </span>
                </div>

                {/* Specific Prompt: "What you can get for X points - featured benefit" */}
                <div className="bg-[#002D62]/40 border border-[#007AFF]/40 rounded-xl p-3 mb-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-[#007AFF] flex items-center gap-1">
                      <Zap className="w-3 h-3 text-amber-400" />
                      {feat.pointsPrompt}
                    </span>
                    <span className="text-[10px] text-white/70 font-semibold">
                      {feat.pointsReq.toLocaleString('en-IN')} pts
                    </span>
                  </div>
                  <p className="text-xs text-white font-medium leading-relaxed">
                    {feat.benefitDescription}
                  </p>
                </div>

                {/* Merchant Enrolled Offer Details & Action */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/5 text-[11px]">
                  <div className="flex items-center gap-1.5 text-[#8E8E93] min-w-0 truncate">
                    <Tag className="w-3 h-3 text-[#007AFF] flex-shrink-0" />
                    <span className="truncate text-[10.5px]">{feat.merchantOffer}</span>
                  </div>

                  <button
                    onClick={() => handleOpenRedemption(partnerReward)}
                    className="flex items-center gap-1 text-[11px] font-bold text-[#007AFF] hover:text-white bg-[#007AFF]/10 hover:bg-[#007AFF] px-2.5 py-1 rounded-lg border border-[#007AFF]/30 transition-all flex-shrink-0 cursor-pointer"
                  >
                    Redeem <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* REDEEM REWARDS SECTION (4 Options: Marriott Best Value, Singapore Airlines transfer, INSTA Voucher, Statement Credit at 0.25 rate) */}
      <div className="mb-6">
        <div className="mb-2.5 px-1">
          <h2 className="text-xs font-bold text-white uppercase tracking-wider">
            Redeem Rewards
          </h2>
        </div>

        <div className="space-y-2.5">
          {REWARD_OPTIONS.map((reward) => (
            <div
              key={reward.id}
              onClick={() => handleOpenRedemption(reward)}
              className="p-3.5 rounded-2xl border border-[#2C2C2E] bg-[#1C1C1E] hover:border-[#007AFF]/60 transition-all cursor-pointer relative shadow-sm group"
            >
              {/* Marriott Bonvoy Best Value Badge */}
              {reward.badge === 'BEST VALUE' && (
                <div className="absolute top-3 right-3 bg-[#007AFF] text-white text-[8.5px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                  <Sparkles className="w-2.5 h-2.5" />
                  BEST VALUE
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2C2C2E] border border-white/5 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-105 transition-transform">
                  {reward.partnerLogo || '🎁'}
                </div>

                <div className="flex-1 min-w-0 pr-16">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-white truncate">
                      {reward.title}
                    </h3>
                  </div>

                  {/* Partner / Conversion Value */}
                  <div className="text-xs font-bold text-[#007AFF] mt-1">
                    {reward.partnerCurrencyValue}
                  </div>

                  <p className="text-[10px] text-[#8E8E93] mt-0.5 line-clamp-2 leading-relaxed">
                    {reward.description}
                  </p>
                </div>
              </div>

              {/* Bottom Redemption Action Footer */}
              <div className="mt-2.5 pt-2 border-t border-[#2C2C2E] flex items-center justify-between text-[11px]">
                <span className="text-[#8E8E93]">
                  {reward.pointsRequired.toLocaleString('en-IN')} pts required
                </span>
                <span className="font-bold text-[#007AFF] group-hover:underline flex items-center gap-0.5">
                  {reward.category === 'Statement' || reward.category === 'Vouchers' ? 'Redeem' : 'Transfer'} <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Points Activity Logs */}
      <div id="points-ledger-section" className="scroll-mt-4">
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-xs font-bold text-[#8E8E93] uppercase tracking-wider">
            Points Ledger & Recent Accruals
          </h3>
          <span className="text-[10px] text-[#8E8E93]">Filtered to active accruals</span>
        </div>

        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl divide-y divide-[#2C2C2E] overflow-hidden shadow-sm">
          {positivePointsTransactions.map(tx => (
            <div
              key={tx.id}
              className="p-3.5 flex items-center justify-between hover:bg-[#2C2C2E]/60 transition-colors"
            >
              <div className="min-w-0">
                <span className="font-bold text-white text-xs block truncate">
                  {tx.merchant}
                </span>
                <span className="text-[10px] text-[#8E8E93]">
                  {tx.date} · ₹{tx.amount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="text-right flex items-center gap-2">
                <span className="text-xs font-bold text-[#007AFF]">+{tx.pointsEarned} pts</span>
                {tx.canCoverWithPoints && !tx.isCoveredWithPoints && (
                  <button
                    onClick={() => setSelectedTxForPoints(tx)}
                    className="text-[10px] font-bold text-[#007AFF] bg-[#002D62] px-2 py-0.5 rounded-lg border border-[#007AFF]/30 hover:bg-[#003B80] cursor-pointer"
                  >
                    Use
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* IN-APP REDEMPTION & PARTNER TRANSFER MODAL */}
      <AnimatePresence>
        {selectedReward && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setSelectedReward(null)} />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="relative z-10 w-full max-w-[420px] bg-[#1C1C1E] rounded-t-3xl p-6 border-t border-[#2C2C2E] select-none shadow-2xl max-h-[92vh] overflow-y-auto text-white"
            >
              <div className="w-10 h-1 bg-[#3A3A3C] rounded-full mx-auto mb-4" />

              {!transferSuccess ? (
                <>
                  <div className="text-center mb-5">
                    <span className="text-3xl block mb-2">{selectedReward.partnerLogo || '🎁'}</span>
                    <h3 className="text-lg font-bold text-white">{selectedReward.title}</h3>
                    <p className="text-xs text-[#8E8E93] mt-1">{selectedReward.description}</p>
                  </div>

                  {/* Summary Card with Partner Currency Display */}
                  <div className="bg-[#2C2C2E] rounded-2xl p-4 space-y-3 text-xs mb-5 border border-white/5">
                    <div className="flex justify-between items-center text-[#8E8E93]">
                      <span>Loyalty Program</span>
                      <span className="font-bold text-white">{selectedReward.partnerName || 'Partner Network'}</span>
                    </div>

                    <div className="flex justify-between items-center text-[#8E8E93]">
                      <span>Partner Currency Value</span>
                      <span className="font-bold text-[#007AFF]">
                        {calculatePartnerCurrencyOutcome(selectedReward, transferAmount)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[#8E8E93]">
                      <span>Available Points Balance</span>
                      <span className="font-bold text-[#007AFF]">
                        {member.pointsBalance.toLocaleString('en-IN')} pts
                      </span>
                    </div>
                  </div>

                  {/* Partner / Program Membership Input (only if partner transfer) */}
                  {selectedReward.category !== 'Statement' && selectedReward.category !== 'Vouchers' ? (
                    <div className="mb-4">
                      <label className="text-[11px] font-bold text-[#8E8E93] uppercase block mb-1.5">
                        {selectedReward.partnerName || 'Partner'} Membership / Account Number
                      </label>
                      <input
                        type="text"
                        value={membershipId}
                        onChange={(e) => setMembershipId(e.target.value)}
                        placeholder="e.g. MB-849204918"
                        className="w-full bg-[#141416] border border-[#2C2C2E] focus:border-[#007AFF] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#8E8E93] outline-none font-mono"
                      />
                    </div>
                  ) : selectedReward.category === 'Vouchers' ? (
                    <div className="mb-4 p-3 bg-[#2C2C2E]/60 rounded-xl border border-white/5 text-xs text-[#8E8E93]">
                      <span className="text-white font-semibold block mb-0.5">Instant Voucher Delivery</span>
                      Voucher code with instant PIN will be sent to your registered email & SMS upon redemption.
                    </div>
                  ) : (
                    <div className="mb-4 p-3 bg-[#2C2C2E]/60 rounded-xl border border-white/5 text-xs text-[#8E8E93]">
                      <span className="text-white font-semibold block mb-0.5">Card Statement Credit</span>
                      Statement credit will be credited directly to your Primary Card ending in {member.cardNumberMasked}.
                    </div>
                  )}

                  {/* Transfer Points Quantity Slider / Selector */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[11px] font-bold text-[#8E8E93] uppercase">
                        Points to Transfer
                      </label>
                      <span className="text-xs font-bold text-white">
                        {transferAmount.toLocaleString('en-IN')} pts
                      </span>
                    </div>

                    <input
                      type="range"
                      min={10000}
                      max={member.pointsBalance}
                      step={5000}
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(Number(e.target.value))}
                      className="w-full h-1.5 bg-[#2C2C2E] rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
                    />

                    {/* Quick Presets */}
                    <div className="grid grid-cols-4 gap-1.5 mt-3">
                      {[10000, 25000, 50000, member.pointsBalance].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setTransferAmount(preset)}
                          className={`py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                            transferAmount === preset
                              ? 'bg-[#007AFF] text-white border-[#007AFF]'
                              : 'bg-[#2C2C2E] text-[#8E8E93] border-[#3A3A3C] hover:text-white'
                          }`}
                        >
                          {preset === member.pointsBalance ? 'All Pts' : `${preset / 1000}k`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleExecuteTransfer}
                    disabled={isTransferring}
                    className="w-full py-3.5 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] text-white font-bold text-sm shadow-md transition-all active:scale-98 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isTransferring ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Initiating Direct Transfer...
                      </>
                    ) : (
                      `Transfer ${transferAmount.toLocaleString('en-IN')} Points`
                    )}
                  </button>

                  <button
                    onClick={() => setSelectedReward(null)}
                    className="w-full py-2.5 text-xs text-[#8E8E93] hover:text-white mt-1 font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-[#002D62] text-[#007AFF] flex items-center justify-center mx-auto mb-3 border border-[#007AFF]/40">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">Transfer Initiated</h3>
                  <p className="text-xs text-[#8E8E93] mb-4">
                    Your {transferAmount.toLocaleString('en-IN')} Membership Rewards points have been submitted for transfer to {selectedReward.partnerName}.
                  </p>

                  <div className="bg-[#2C2C2E] rounded-xl p-3 text-xs text-left space-y-1.5 mb-5 font-mono text-[#8E8E93]">
                    <div className="flex justify-between">
                      <span>Account ID:</span>
                      <span className="text-white">{membershipId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Credit Value:</span>
                      <span className="text-[#007AFF]">
                        {calculatePartnerCurrencyOutcome(selectedReward, transferAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Reference:</span>
                      <span className="text-white">AMX-PT-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedReward(null);
                      setTransferSuccess(false);
                    }}
                    className="w-full py-3 rounded-xl bg-[#007AFF] text-white font-bold text-xs"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
