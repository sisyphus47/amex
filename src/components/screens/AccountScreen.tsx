import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STRUCTURED_SPEND_CATEGORIES } from '../../data/mockData';
import { 
  Bell, 
  Headphones, 
  ChevronRight, 
  ChevronDown,
  CreditCard,
  PieChart,
  ListOrdered,
  TrendingUp,
  Sparkles,
  Plane,
  Wine,
  Zap,
  Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AccountScreen: React.FC = () => {
  const { 
    member, 
    transactions,
    setCurrentTab, 
    setSelectedTxForEmi,
    showToast 
  } = useApp();

  const [activeSegment, setActiveSegment] = useState<'activity' | 'categories'>('activity');
  const [expandedGroup, setExpandedGroup] = useState<string | null>('grp-travel');

  const toggleGroup = (groupId: string) => {
    setExpandedGroup(prev => prev === groupId ? null : groupId);
  };

  const getGroupIcon = (id: string) => {
    switch (id) {
      case 'grp-travel':
        return <Plane className="w-4 h-4 text-[#007AFF]" />;
      case 'grp-lifestyle':
        return <Wine className="w-4 h-4 text-[#34C759]" />;
      case 'grp-utilities':
        return <Zap className="w-4 h-4 text-[#FF9500]" />;
      default:
        return <Package className="w-4 h-4 text-[#8E8E93]" />;
    }
  };

  return (
    <div className="w-full pb-12 px-4 pt-2 select-none bg-[#000000] text-white">
      {/* Top Header */}
      <div className="mb-4">
        <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest block">
          Membership Account
        </span>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Account & Activity
        </h1>
      </div>

      <div className="space-y-4">
        {/* Profile Card */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] border border-slate-400 flex items-center justify-center font-bold text-base text-slate-800 shadow-sm">
              AK
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">{member.name}</h3>
                <span className="text-[9px] font-bold bg-[#002D62] text-[#007AFF] px-2 py-0.5 rounded-full border border-[#007AFF]/30">
                  PLATINUM
                </span>
              </div>
              <p className="text-xs text-[#8E8E93] mt-0.5">Card ending in 48291 · Member Since {member.memberSince}</p>
            </div>
          </div>
        </div>

        {/* Segmented Switcher: Recent Activity vs Category-wise Spending */}
        <div className="bg-[#1C1C1E] p-1 rounded-xl flex border border-[#2C2C2E]">
          <button
            onClick={() => setActiveSegment('activity')}
            className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSegment === 'activity'
                ? 'bg-[#2C2C2E] text-white shadow-sm'
                : 'text-[#8E8E93] hover:text-white'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Recent Activity</span>
          </button>
          <button
            onClick={() => setActiveSegment('categories')}
            className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSegment === 'categories'
                ? 'bg-[#2C2C2E] text-white shadow-sm'
                : 'text-[#8E8E93] hover:text-white'
            }`}
          >
            <PieChart className="w-3.5 h-3.5" />
            <span>Category Spending</span>
          </button>
        </div>

        {/* TAB 1: RECENT ACTIVITY */}
        {activeSegment === 'activity' && (
          <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Recent Transactions
              </h3>
              <span className="text-[10px] text-[#8E8E93] font-medium">Latest {transactions.length} items</span>
            </div>

            <div className="divide-y divide-[#2C2C2E]">
              {transactions.map((tx) => (
                <div key={tx.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#2C2C2E] border border-white/5 flex items-center justify-center text-base flex-shrink-0">
                      {tx.logo}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{tx.merchant}</p>
                      <p className="text-[10px] text-[#8E8E93] mt-0.5">{tx.date} · {tx.category}</p>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className="text-xs font-bold text-white block font-mono">
                      {tx.amount < 0 ? `-₹${Math.abs(tx.amount).toLocaleString('en-IN')}` : `₹${tx.amount.toLocaleString('en-IN')}`}
                    </span>
                    {tx.isEligibleForEmi && (
                      <button
                        onClick={() => setSelectedTxForEmi(tx)}
                        className="text-[10px] font-bold text-[#007AFF] hover:underline"
                      >
                        Convert to EMI
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CATEGORY WISE SPENDING */}
        {activeSegment === 'categories' && (
          <div className="space-y-3">
            {/* Summary Banner */}
            <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-wider">
                  Annual Spend Breakdown
                </span>
                <span className="text-[10px] font-bold text-emerald-400">
                  ₹6,42,000 Total
                </span>
              </div>

              {/* Multi-segment progress bar */}
              <div className="w-full h-2.5 bg-[#2C2C2E] rounded-full overflow-hidden flex my-3">
                {STRUCTURED_SPEND_CATEGORIES.map(group => (
                  <div 
                    key={group.id}
                    className="h-full first:rounded-l-full last:rounded-r-full"
                    style={{ 
                      width: `${group.percentage}%`,
                      backgroundColor: group.color 
                    }}
                    title={`${group.name}: ${group.percentage}%`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                {STRUCTURED_SPEND_CATEGORIES.map(group => (
                  <div key={group.id} className="flex items-center gap-2">
                    <span 
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: group.color }}
                    />
                    <span className="text-[#8E8E93] truncate">{group.name}</span>
                    <span className="font-bold text-white ml-auto">{group.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hierarchical Category Cards */}
            {STRUCTURED_SPEND_CATEGORIES.map((group) => {
              const isExpanded = expandedGroup === group.id;

              return (
                <div 
                  key={group.id}
                  className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl overflow-hidden shadow-sm transition-all"
                >
                  {/* Category Header (Click to expand subcategories) */}
                  <button
                    onClick={() => toggleGroup(group.id)}
                    className="w-full p-4 flex items-center justify-between hover:bg-[#2C2C2E]/40 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-9 h-9 rounded-xl flex items-center justify-center border"
                        style={{ 
                          backgroundColor: `${group.color}15`,
                          borderColor: `${group.color}30`
                        }}
                      >
                        {getGroupIcon(group.id)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{group.name}</h4>
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#2C2C2E] text-[#8E8E93]">
                            {group.percentage}%
                          </span>
                        </div>
                        <span className="text-[11px] text-[#8E8E93] mt-0.5 block">
                          {group.subcategories.map(s => s.name).join(' · ')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-right">
                      <div>
                        <span className="text-sm font-bold text-white block font-mono">
                          ₹{group.amount.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-[#8E8E93]">
                          {group.subcategories.reduce((acc, s) => acc + s.transactionsCount, 0)} txns
                        </span>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-[#8E8E93]" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#8E8E93]" />
                      )}
                    </div>
                  </button>

                  {/* Sub-categories Accordion Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-[#2C2C2E] bg-[#000000]/40 px-4 py-3 space-y-3"
                      >
                        {group.subcategories.map((sub) => (
                          <div key={sub.name} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-medium">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-white">{sub.name}</span>
                                <span className="text-[10px] text-[#8E8E93]">
                                  ({sub.transactionsCount} txns)
                                </span>
                              </div>
                              <div className="text-right">
                                <span className="font-bold text-white font-mono">
                                  ₹{sub.amount.toLocaleString('en-IN')}
                                </span>
                                <span className="text-[10px] text-[#8E8E93] ml-1.5 font-normal">
                                  {sub.percentage}%
                                </span>
                              </div>
                            </div>

                            {/* Subcategory Progress Bar */}
                            <div className="w-full h-1.5 bg-[#2C2C2E] rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full"
                                style={{ 
                                  width: `${sub.percentage}%`,
                                  backgroundColor: group.color 
                                }}
                              />
                            </div>

                            <p className="text-[10px] text-[#8E8E93] truncate">
                              {sub.highlightMerchant}
                            </p>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}

        {/* Card Management & Security Links */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-2xl p-4 shadow-sm">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
            Card Controls & Preferences
          </h3>

          <div className="divide-y divide-[#2C2C2E]">
            {/* Virtual Card & Limits */}
            <button
              onClick={() => setCurrentTab('card')}
              className="w-full py-3 flex items-center justify-between hover:bg-[#2C2C2E]/60 rounded-xl transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#002D62] text-[#007AFF] flex items-center justify-center border border-[#007AFF]/20">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    Card Controls & Dynamic CVV
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    Freeze card, rotate security code & set limits
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8E93]" />
            </button>

            {/* Notifications */}
            <button
              onClick={() => setCurrentTab('notifications')}
              className="w-full py-3 flex items-center justify-between hover:bg-[#2C2C2E]/60 rounded-xl transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-950/50 text-emerald-400 flex items-center justify-center border border-emerald-800/30">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    Notification Settings
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    Real-time spend notifications & reward alerts
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8E93]" />
            </button>

            {/* Concierge */}
            <button
              onClick={() => showToast('Connecting to Platinum Concierge (1800-419-1264)')}
              className="w-full py-3 flex items-center justify-between hover:bg-[#2C2C2E]/60 rounded-xl transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-950/50 text-purple-400 flex items-center justify-center border border-purple-800/30">
                  <Headphones className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    24/7 Platinum Concierge
                  </span>
                  <span className="text-[10px] text-[#8E8E93]">
                    Dedicated travel, dining & VIP event bookings
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8E8E93]" />
            </button>
          </div>
        </div>

        {/* Member Since Ribbon Footer */}
        <div className="pt-4 pb-2 flex flex-col items-center justify-center text-center">
          <div className="border border-[#2C2C2E] px-3.5 py-1 rounded-full text-[9px] font-bold tracking-widest text-[#8E8E93] uppercase">
            MEMBER SINCE {member.memberSince}
          </div>
        </div>
      </div>
    </div>
  );
};
