import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  MILESTONE_LADDER, 
  MONTHLY_SPEND_HISTORY 
} from '../../data/mockData';
import { 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  Lock, 
  ChevronRight, 
  BarChart3, 
  Target,
  Award
} from 'lucide-react';

export const SpendMilestonesScreen: React.FC = () => {
  const { 
    member, 
    selectedMonthlyOffers,
    setIsMonthlyOfferModalOpen 
  } = useApp();
  const [selectedMonth, setSelectedMonth] = useState<number | null>(11);

  // Monthly Spend Target Constants
  const monthlyTarget = 35000;
  const currentMonthlySpend = 22500;
  const remainingMonthlySpend = Math.max(0, monthlyTarget - currentMonthlySpend);
  const monthlyProgressPercent = Math.min(100, Math.round((currentMonthlySpend / monthlyTarget) * 100));
  const targetDeadline = '31 Aug';

  // Milestone Unlocked Calculation
  const unlockedMilestonePoints = MILESTONE_LADDER
    .filter(t => t.status === 'ACHIEVED')
    .reduce((acc, t) => acc + t.rewardAmount, 0);

  return (
    <div className="w-full pb-10 px-4 pt-1 select-none bg-[#000000] text-white">
      {/* Top Header */}
      <h1 className="text-2xl font-bold text-white mb-4 tracking-tight">
        Spend & Milestones
      </h1>

      <div className="space-y-4">
        {/* YTD Spend Header */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-wider">
              Year-to-date Spend
            </span>
            <span className="text-[10px] font-bold bg-[#002D62] text-[#007AFF] px-2 py-0.5 rounded-full border border-[#007AFF]/30">
              Platinum
            </span>
          </div>

          <div className="text-3xl font-bold text-white tracking-tight my-1">
            ₹{member.annualSpend.toLocaleString('en-IN')}
          </div>

          <p className="text-xs text-[#8E8E93] flex items-center gap-1.5 mt-1">
            <Target className="w-3.5 h-3.5 text-[#007AFF]" />
            <span>Tracking toward Tier 2 milestone (₹7.5 Lakhs)</span>
          </p>
        </div>

        {/* MONTHLY SPEND TARGET TRACKER (₹35,000 Target for Category Credits) - Clickable to Open Opt-In */}
        <div 
          onClick={() => setIsMonthlyOfferModalOpen(true)}
          className="bg-gradient-to-br from-[#1C1C1E] to-[#252528] border border-[#007AFF]/30 hover:border-[#007AFF]/60 rounded-2xl p-4 shadow-sm relative overflow-hidden cursor-pointer group transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#007AFF]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Monthly Spend Bonus Target
              </h3>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-[#007AFF] group-hover:underline">
              <span>View Offers</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Progress Bar & Numerical stats */}
          <div className="my-2.5">
            <div className="flex justify-between items-baseline text-xs mb-1.5">
              <span className="font-bold text-white text-sm">
                ₹{currentMonthlySpend.toLocaleString('en-IN')}{' '}
                <span className="text-[11px] font-normal text-[#8E8E93]">
                  / ₹{monthlyTarget.toLocaleString('en-IN')}
                </span>
              </span>
              <span className="text-xs font-bold text-[#007AFF]">
                {monthlyProgressPercent}% Reached
              </span>
            </div>

            <div className="h-2 w-full bg-[#2C2C2E] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#007AFF] to-sky-400 rounded-full transition-all duration-500"
                style={{ width: `${monthlyProgressPercent}%` }}
              />
            </div>
          </div>

          {/* Explicit User-Requested Prompt Text under Tracker */}
          <div className="mt-3 p-3 bg-[#002D62]/40 border border-[#007AFF]/40 rounded-xl">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs font-semibold text-white leading-relaxed">
                Spend INR {remainingMonthlySpend.toLocaleString('en-IN')} by {targetDeadline} to get upto 3000 rupee spending credits in categories of your choice.
              </p>
            </div>
          </div>

          {/* Category Choice Tags */}
          <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-white/5 text-center">
            {/* Dining */}
            <div className={`p-2 rounded-xl border transition-all ${
              selectedMonthlyOffers.includes('dining')
                ? 'bg-[#002D62]/60 border-[#007AFF] text-sky-200'
                : 'bg-[#2C2C2E]/60 border-white/5 text-[#8E8E93]'
            }`}>
              <span className="text-sm block">🍽️</span>
              <span className="text-[10px] font-bold block mt-0.5">Dining</span>
              <span className={`text-[9px] block ${selectedMonthlyOffers.includes('dining') ? 'text-[#007AFF] font-semibold' : 'text-[#8E8E93]'}`}>
                ₹1,500 credit
              </span>
            </div>

            {/* Entertainment */}
            <div className={`p-2 rounded-xl border transition-all ${
              selectedMonthlyOffers.includes('entertainment')
                ? 'bg-[#002D62]/60 border-[#007AFF] text-sky-200'
                : 'bg-[#2C2C2E]/60 border-white/5 text-[#8E8E93]'
            }`}>
              <span className="text-sm block">🎟️</span>
              <span className="text-[10px] font-bold block mt-0.5">Entertainment</span>
              <span className={`text-[9px] block ${selectedMonthlyOffers.includes('entertainment') ? 'text-[#007AFF] font-semibold' : 'text-[#8E8E93]'}`}>
                ₹1,500 credit
              </span>
            </div>

            {/* Retail Shopping */}
            <div className={`p-2 rounded-xl border transition-all ${
              selectedMonthlyOffers.includes('shopping')
                ? 'bg-[#002D62]/60 border-[#007AFF] text-sky-200'
                : 'bg-[#2C2C2E]/60 border-white/5 text-[#8E8E93]'
            }`}>
              <span className="text-sm block">🛍️</span>
              <span className="text-[10px] font-bold block mt-0.5">Retail Shopping</span>
              <span className={`text-[9px] block ${selectedMonthlyOffers.includes('shopping') ? 'text-[#007AFF] font-semibold' : 'text-[#8E8E93]'}`}>
                ₹1,500 credit
              </span>
            </div>
          </div>
        </div>

        {/* ANNUAL MILESTONES LADDER */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[#007AFF]" />
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Annual Spend Milestones
                </h3>
                <span className="text-[10px] text-[#8E8E93] block">
                  Earn bonus Membership Rewards points on annual spend
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#007AFF] font-bold block">
                {unlockedMilestonePoints.toLocaleString('en-IN')} pts
              </span>
              <span className="text-[9px] text-[#8E8E93]">unlocked</span>
            </div>
          </div>

          <div className="relative pl-5 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#2C2C2E]">
            {MILESTONE_LADDER.map((tier) => {
              const isAchieved = tier.status === 'ACHIEVED';
              const isInProgress = tier.status === 'IN_PROGRESS';
              const isLocked = tier.status === 'LOCKED';

              // Calculate progress within current tier
              const prevThreshold = tier.tierNumber === 1 ? 0 : MILESTONE_LADDER[tier.tierNumber - 2].threshold;
              const tierSpan = tier.threshold - prevThreshold;
              const progressInTier = Math.max(0, Math.min(100, Math.round(((member.annualSpend - prevThreshold) / tierSpan) * 100)));
              const remainingAmount = Math.max(0, tier.threshold - member.annualSpend);

              return (
                <div key={tier.tierNumber} className="relative">
                  <div
                    className={`absolute -left-5 top-1 w-4 h-4 rounded-full flex items-center justify-center text-white ring-2 ring-[#1C1C1E] ${
                      isAchieved
                        ? 'bg-[#007AFF]'
                        : isInProgress
                        ? 'bg-[#007AFF]'
                        : 'bg-[#3A3A3C]'
                    }`}
                  >
                    {isAchieved ? (
                      <CheckCircle2 className="w-2.5 h-2.5 stroke-[3]" />
                    ) : isInProgress ? (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    ) : (
                      <Lock className="w-2 h-2 text-[#8E8E93]" />
                    )}
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border transition-all ${
                      isInProgress
                        ? 'bg-[#002D62]/40 border-[#007AFF]/50 shadow-sm'
                        : isAchieved
                        ? 'bg-[#2C2C2E]/60 border-[#3A3A3C]'
                        : 'bg-[#1C1C1E] border-dashed border-[#2C2C2E] opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">
                          Tier {tier.tierNumber} ({tier.thresholdFormatted})
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-[#007AFF] block">
                          +{tier.rewardFormatted}
                        </span>
                      </div>
                    </div>

                    {isInProgress ? (
                      <div>
                        <div className="h-1.5 w-full bg-[#2C2C2E] rounded-full overflow-hidden my-2">
                          <div
                            className="h-full bg-gradient-to-r from-[#007AFF] to-sky-400 rounded-full"
                            style={{ width: `${progressInTier}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-[#007AFF] font-semibold block">
                          ₹{remainingAmount.toLocaleString('en-IN')} remaining to unlock {tier.rewardFormatted}
                        </span>
                      </div>
                    ) : isAchieved ? (
                      <p className="text-[11px] text-sky-200 font-medium">
                        ✓ {tier.description}
                      </p>
                    ) : (
                      <p className="text-[11px] text-[#8E8E93]">
                        {tier.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Milestone spend accelerator nudge */}
          <div className="mt-4 p-3 bg-amber-950/30 border border-amber-800/40 rounded-xl flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-amber-200/90 leading-snug">
              Milestone Accelerator: Spend <strong>₹1,08,000 more</strong> to unlock Tier 2 (3,000 pts).
            </p>
          </div>
        </div>

        {/* 12-Month Bar Chart */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-[#007AFF]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                12-Month Spend Trend
              </h3>
            </div>
            <span className="text-[10px] text-[#8E8E93]">Avg ₹53.5K</span>
          </div>

          <div className="h-28 flex items-end justify-between gap-1 pt-3 pb-1 border-b border-[#2C2C2E]">
            {MONTHLY_SPEND_HISTORY.map((item, idx) => {
              const maxSpend = 85000;
              const heightPercent = (item.spend / maxSpend) * 100;
              const isSelected = selectedMonth === idx;

              return (
                <div
                  key={item.month}
                  onClick={() => setSelectedMonth(idx)}
                  className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group"
                >
                  <div
                    className={`w-full max-w-[16px] rounded-t-sm transition-all ${
                      item.isCurrent
                        ? 'bg-[#007AFF]'
                        : isSelected
                        ? 'bg-white'
                        : 'bg-[#3A3A3C] group-hover:bg-[#48484A]'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span
                    className={`text-[8px] mt-1.5 ${
                      item.isCurrent
                        ? 'font-bold text-[#007AFF]'
                        : isSelected
                        ? 'font-bold text-white'
                        : 'text-[#8E8E93]'
                    }`}
                  >
                    {item.month.split(' ')[0]}
                  </span>
                </div>
              );
            })}
          </div>

          {selectedMonth !== null && (
            <div className="mt-2.5 pt-2 flex items-center justify-between text-xs">
              <span className="text-[#8E8E93] font-medium">
                {MONTHLY_SPEND_HISTORY[selectedMonth].month}
              </span>
              <span className="font-bold text-white">
                ₹{MONTHLY_SPEND_HISTORY[selectedMonth].spend.toLocaleString('en-IN')} (
                <span className="text-[#007AFF]">
                  +{MONTHLY_SPEND_HISTORY[selectedMonth].points} pts
                </span>
                )
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
