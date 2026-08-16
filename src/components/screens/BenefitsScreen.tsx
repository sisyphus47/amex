import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Benefit, BenefitDomain } from '../../types';
import { 
  Clock, 
  Search,
  Sparkles,
  Plane,
  Building2,
  Utensils,
  HeartPulse,
  ShoppingBag,
  Film,
  Coins,
  CreditCard,
  ShieldCheck,
  Smartphone,
  Layers,
  ChevronRight,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  'ALL': <Layers className="w-3.5 h-3.5" />,
  'TRAVEL': <Plane className="w-3.5 h-3.5" />,
  'HOTELS': <Building2 className="w-3.5 h-3.5" />,
  'DINING': <Utensils className="w-3.5 h-3.5" />,
  'HEALTHCARE & WELLNESS': <HeartPulse className="w-3.5 h-3.5" />,
  'SHOPPING': <ShoppingBag className="w-3.5 h-3.5" />,
  'ENTERTAINMENT & LIFESTYLE': <Film className="w-3.5 h-3.5" />,
  'PROTECTION': <ShieldCheck className="w-3.5 h-3.5" />,
  'DIGITAL': <Smartphone className="w-3.5 h-3.5" />,
};

export const BenefitsScreen: React.FC = () => {
  const { 
    benefits, 
    member, 
    setSelectedBenefit, 
  } = useApp();

  const [activeDomainFilter, setActiveDomainFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const domains: string[] = [
    'ALL',
    'TRAVEL',
    'HOTELS',
    'DINING',
    'HEALTHCARE & WELLNESS',
    'SHOPPING',
    'ENTERTAINMENT & LIFESTYLE',
    'PROTECTION',
    'DIGITAL',
  ];

  const filteredBenefits = useMemo(() => {
    return benefits.filter(b => {
      // Exclude irrelevant domains if any were tagged
      if (b.domain === 'PAYMENT FLEXIBILITY' || b.domain === 'STRUCTURAL ADVANTAGES' || b.domain === 'REWARDS') return false;
      if (activeDomainFilter !== 'ALL' && b.domain !== activeDomainFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          b.title.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          (b.usageText && b.usageText.toLowerCase().includes(q)) ||
          (b.domain && b.domain.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [benefits, activeDomainFilter, searchQuery]);

  const totalCalculatedRealised = useMemo(() => {
    return benefits.reduce((acc, curr) => acc + (curr.valueRealised || 0), 0);
  }, [benefits]);

  const totalCalculatedPotential = useMemo(() => {
    return benefits.reduce((acc, curr) => acc + (curr.totalValue || curr.valueRealised || 0), 0);
  }, [benefits]);

  const progressPercent = Math.min(100, Math.round((totalCalculatedRealised / member.annualFee) * 100));

  const getCategoryIcon = (iconName: string, domain?: BenefitDomain) => {
    switch (iconName) {
      case 'Plane':
      case 'Compass':
        return '✈️';
      case 'Utensils':
      case 'UtensilsCrossed':
        return '🍽️';
      case 'Crown':
      case 'Award':
      case 'Star':
        return '👑';
      case 'Globe':
        return '🌍';
      case 'Hotel':
      case 'Building':
      case 'Home':
        return '🏨';
      case 'Flag':
        return '⛳';
      case 'HeartPulse':
      case 'Activity':
      case 'Heart':
      case 'Cross':
      case 'FlaskConical':
        return '🩺';
      case 'Dumbbell':
        return '🏋️';
      case 'ShoppingBag':
      case 'Gem':
      case 'Shirt':
      case 'Zap':
        return '🛍️';
      case 'Film':
      case 'Ticket':
      case 'Tv':
      case 'Headphones':
        return '🎟️';
      case 'Coins':
      case 'Trophy':
      case 'Gift':
      case 'Repeat':
        return '💎';
      case 'Shield':
      case 'ShieldCheck':
      case 'ShieldAlert':
        return '🛡️';
      case 'Smartphone':
      case 'BellRing':
      case 'BarChart3':
        return '📱';
      default:
        return '✨';
    }
  };

  return (
    <div className="w-full pb-10 select-none bg-[#000000] text-white">
      {/* Top Header Card */}
      <div className="p-5 bg-gradient-to-b from-[#1C1C1E] to-[#121214] border-b border-[#2C2C2E] rounded-b-3xl shadow-lg mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#007AFF] flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Premier Card Benefit Vault
          </span>
          <h1 className="text-xl font-extrabold tracking-tight text-white mt-0.5">Card Privileges & Rewards</h1>
        </div>

        {/* Search Bar */}
        <div className="mt-4 relative">
          <Search className="w-4 h-4 text-[#8E8E93] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 40+ premier benefits & partners..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#2C2C2E] border border-white/5 rounded-xl text-xs text-white placeholder-[#8E8E93] focus:outline-none focus:border-[#007AFF] transition-all"
          />
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Domain Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {domains.map(domain => {
            const count = domain === 'ALL' 
              ? benefits.filter(b => b.domain !== 'PAYMENT FLEXIBILITY' && b.domain !== 'STRUCTURAL ADVANTAGES').length 
              : benefits.filter(b => b.domain === domain).length;

            return (
              <button
                key={domain}
                onClick={() => setActiveDomainFilter(domain)}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeDomainFilter === domain
                    ? 'bg-[#007AFF] text-white shadow-sm'
                    : 'bg-[#1C1C1E] text-[#8E8E93] hover:text-white border border-[#2C2C2E]'
                }`}
              >
                {DOMAIN_ICONS[domain]}
                <span>{domain === 'ALL' ? 'All Benefits' : domain}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeDomainFilter === domain ? 'bg-white/20 text-white' : 'bg-[#2C2C2E] text-[#8E8E93]'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between text-xs text-[#8E8E93] px-1">
          <span>Showing {filteredBenefits.length} privileges</span>
        </div>

        {/* BENEFITS LIST */}
        <div className="space-y-3">
          <AnimatePresence>
            {filteredBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.3) }}
                onClick={() => setSelectedBenefit(benefit)}
                className="p-4 rounded-2xl border bg-[#1C1C1E] border-[#2C2C2E] hover:border-[#3A3A3C] transition-all cursor-pointer shadow-sm relative overflow-hidden group"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 bg-[#2C2C2E] border border-white/5">
                    {getCategoryIcon(benefit.iconName, benefit.domain)}
                  </div>

                  <div className="flex-1 min-w-0 pr-6">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-bold text-[#007AFF] uppercase tracking-wider">
                        {benefit.domain || 'LIFESTYLE'}
                      </span>
                      {benefit.expiryDate && (
                        <span className="text-[10px] text-[#8E8E93]">· {benefit.expiryDate}</span>
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-white leading-snug group-hover:text-[#007AFF] transition-colors">
                      {benefit.title}
                    </h3>

                    <p className="text-xs text-[#A1A1A6] mt-1 line-clamp-2 leading-relaxed">
                      {benefit.usageText || benefit.description}
                    </p>

                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-[#8E8E93]">
                          Complimentary Card Privilege
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-xs font-semibold text-[#007AFF] group-hover:translate-x-0.5 transition-transform">
                        <span>{benefit.actionText || 'View Details'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredBenefits.length === 0 && (
            <div className="p-8 text-center bg-[#1C1C1E] rounded-2xl border border-[#2C2C2E]">
              <p className="text-sm text-[#8E8E93]">No privileges found matching your filter or search query.</p>
              <button
                onClick={() => { setActiveDomainFilter('ALL'); setSearchQuery(''); }}
                className="mt-3 text-xs text-[#007AFF] font-bold underline"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
