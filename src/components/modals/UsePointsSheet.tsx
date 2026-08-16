import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';

export const UsePointsSheet: React.FC = () => {
  const { selectedTxForPoints, setSelectedTxForPoints, member, redeemPointsForTransaction } = useApp();

  if (!selectedTxForPoints) return null;

  const pointsRequired = selectedTxForPoints.pointsRequiredToCover || Math.round(selectedTxForPoints.amount * 4);
  const remainingPoints = member.pointsBalance - pointsRequired;
  const canAfford = member.pointsBalance >= pointsRequired;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={() => setSelectedTxForPoints(null)} />

        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="relative z-10 w-full max-w-[390px] bg-[#1C1C1E] rounded-t-3xl shadow-2xl p-6 border-t border-[#2C2C2E] select-none max-h-[90vh] overflow-y-auto text-white"
        >
          {/* iOS Grab Handle */}
          <div className="w-12 h-1.5 bg-[#3A3A3C] rounded-full mx-auto mb-4" />

          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#002D62] text-[#007AFF] flex items-center justify-center border border-[#007AFF]/20">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#8E8E93] uppercase tracking-wider">
                Instant Cover with Points
              </span>
            </div>
            <button
              onClick={() => setSelectedTxForPoints(null)}
              className="p-1.5 rounded-full hover:bg-[#2C2C2E] text-[#8E8E93] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Transaction Summary Card */}
          <div className="bg-[#2C2C2E] border border-white/5 rounded-2xl p-4 mb-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{selectedTxForPoints.logo}</span>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {selectedTxForPoints.merchant}
                  </h4>
                  <span className="text-xs text-[#8E8E93]">{selectedTxForPoints.date} · {selectedTxForPoints.category}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-base text-white">
                  ₹{selectedTxForPoints.amount.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>

          {/* Core Question Headline */}
          <div className="text-center my-4">
            <h3 className="text-lg font-bold text-white leading-snug">
              Cover this <span className="text-[#007AFF]">₹{selectedTxForPoints.amount.toLocaleString('en-IN')}</span> with{' '}
              <span className="text-[#007AFF]">{pointsRequired.toLocaleString('en-IN')} points</span>?
            </h3>
            <p className="text-xs text-[#8E8E93] mt-1">
              Your points will instantly erase this charge from your unbilled activity.
            </p>
          </div>

          {/* Points Breakdown */}
          <div className="space-y-2.5 bg-[#002D62]/40 border border-[#007AFF]/20 rounded-2xl p-4 text-xs mb-5">
            <div className="flex items-center justify-between text-[#8E8E93]">
              <span>Current points balance</span>
              <span className="font-bold text-white">{member.pointsBalance.toLocaleString('en-IN')} pts</span>
            </div>
            <div className="flex items-center justify-between text-[#8E8E93]">
              <span>Points to redeem (₹0.25/pt standard)</span>
              <span className="font-bold text-rose-400">
                - {pointsRequired.toLocaleString('en-IN')} pts
              </span>
            </div>
            <div className="border-t border-[#007AFF]/30 pt-2 flex items-center justify-between font-bold text-white">
              <span>Remaining balance</span>
              <span className="text-[#007AFF]">{Math.max(0, remainingPoints).toLocaleString('en-IN')} pts</span>
            </div>
          </div>

          {/* Value insight notice */}
          <div className="flex items-start gap-2 bg-amber-950/30 border border-amber-800/40 rounded-xl p-3 text-[11px] text-amber-200 mb-6">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p>
              <strong className="font-semibold">Pro-tip:</strong> Transferring points to Marriott Bonvoy or airline partners yields up to <strong className="font-bold text-[#007AFF]">₹0.85 per point</strong> (3.4x more value than statement cover).
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5">
            <button
              id="confirm-points-redemption-btn"
              disabled={!canAfford}
              onClick={() => redeemPointsForTransaction(selectedTxForPoints.id, pointsRequired, selectedTxForPoints.amount)}
              className="w-full py-3.5 px-4 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] disabled:bg-[#3A3A3C] disabled:text-[#8E8E93] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Confirm Redemption</span>
            </button>

            <button
              onClick={() => setSelectedTxForPoints(null)}
              className="w-full py-3 px-4 rounded-xl bg-[#2C2C2E] hover:bg-[#3A3A3C] text-[#8E8E93] hover:text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
