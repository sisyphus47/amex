import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RewardsScreen } from './RewardsScreen';
import { BenefitsScreen } from './BenefitsScreen';
import { SpendMilestonesScreen } from './SpendMilestonesScreen';
import { motion } from 'motion/react';

export const MembershipScreen: React.FC = () => {
  const { member } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'rewards' | 'benefits' | 'milestones'>('rewards');

  const progressPercent = Math.min(100, Math.round((member.valueRealisedThisYear / member.annualFee) * 100));

  return (
    <div className="w-full pb-10 select-none bg-[#000000] text-white">
      {/* Top Header Card */}
      <div className="p-5 bg-[#000000] border-b border-[#1C1C1E] mb-3">
        <div className="mb-1">
          <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest block">
            Membership Privileges
          </span>
        </div>

        <h1 className="text-2xl font-bold text-white tracking-tight">
          Membership Rewards
        </h1>

        {/* Sub-tab Pill Switcher */}
        <div className="flex items-center gap-2 mt-4 p-1 bg-[#1C1C1E] rounded-xl border border-[#2C2C2E]">
          <button
            onClick={() => setActiveSubTab('rewards')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'rewards'
                ? 'bg-[#2C2C2E] text-white shadow-sm'
                : 'text-[#8E8E93] hover:text-white'
            }`}
          >
            Redeem Points
          </button>

          <button
            onClick={() => setActiveSubTab('benefits')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'benefits'
                ? 'bg-[#2C2C2E] text-white shadow-sm'
                : 'text-[#8E8E93] hover:text-white'
            }`}
          >
            Card Benefits
          </button>

          <button
            onClick={() => setActiveSubTab('milestones')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'milestones'
                ? 'bg-[#2C2C2E] text-white shadow-sm'
                : 'text-[#8E8E93] hover:text-white'
            }`}
          >
            Milestones
          </button>
        </div>
      </div>

      {/* Render selected sub-view */}
      <div>
        {activeSubTab === 'rewards' && <RewardsScreen />}
        {activeSubTab === 'benefits' && <BenefitsScreen />}
        {activeSubTab === 'milestones' && <SpendMilestonesScreen />}
      </div>
    </div>
  );
};
