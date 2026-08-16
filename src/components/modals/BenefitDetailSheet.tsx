import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle, QrCode, Sparkles, Clock, Shield } from 'lucide-react';

export const BenefitDetailSheet: React.FC = () => {
  const { selectedBenefit, setSelectedBenefit, showToast } = useApp();
  const [showQrCode, setShowQrCode] = useState(false);

  if (!selectedBenefit) return null;

  const handleAction = () => {
    if (selectedBenefit.id === 'ben-1' || selectedBenefit.id === 'ben-9') {
      setShowQrCode(true);
      showToast('Digital Lounge Pass QR generated');
    } else if (selectedBenefit.id === 'ben-5') {
      showToast('Connecting to 24x7 Amex Platinum Concierge for VIP table booking');
    } else if (selectedBenefit.id === 'ben-6') {
      showToast('Redirecting to Amex Fine Hotels + Resorts with ₹15,000 credit');
    } else if (selectedBenefit.id === 'ben-7') {
      showToast('Golf portal opened — 6 complimentary rounds available');
    } else if (selectedBenefit.id === 'ben-10') {
      showToast('Amazon ₹2,500 Gift Card Code: AMX-PLT-9824-Q3X9 (Copied!)');
    } else {
      showToast(`Action started for ${selectedBenefit.title}`);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
        <div className="absolute inset-0" onClick={() => setSelectedBenefit(null)} />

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
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  selectedBenefit.category === 'USED'
                    ? 'bg-[#002D62] text-[#007AFF] border border-[#007AFF]/40'
                    : selectedBenefit.category === 'EXPIRING'
                    ? 'bg-amber-950/50 text-amber-400 border border-amber-800/40'
                    : 'bg-[#002D62] text-[#007AFF] border border-[#007AFF]/30'
                }`}
              >
                {selectedBenefit.category === 'USED'
                  ? 'Realised Benefit'
                  : selectedBenefit.category === 'EXPIRING'
                  ? 'Expiring Soon'
                  : 'Available Privilege'}
              </span>
            </div>
            <button
              onClick={() => setSelectedBenefit(null)}
              className="p-1.5 rounded-full hover:bg-[#2C2C2E] text-[#8E8E93] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3 className="text-xl font-bold text-white leading-tight mb-1">
            {selectedBenefit.title}
          </h3>

          <p className="text-xs font-bold text-[#007AFF] mb-4 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {selectedBenefit.usageText}
          </p>

          {/* Description */}
          <p className="text-xs text-[#8E8E93] leading-relaxed mb-4">
            {selectedBenefit.description}
          </p>

          {/* QR Code Pass display if requested */}
          {showQrCode && (
            <div className="bg-[#2C2C2E] text-white rounded-2xl p-4 text-center my-4 border border-white/5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#007AFF] block mb-2">
                Amex Platinum Digital Pass
              </span>
              <div className="w-36 h-36 bg-white p-2 rounded-xl mx-auto flex items-center justify-center shadow-inner">
                {/* SVG QR Code */}
                <div className="grid grid-cols-6 gap-1 w-full h-full p-1 bg-slate-950">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-xs ${
                        (i % 2 === 0 && i % 3 === 0) || i === 0 || i === 5 || i === 30 || i === 35
                          ? 'bg-white'
                          : 'bg-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs font-mono text-slate-300 mt-2">PASS ID: AMX-IND-7719-VIP</p>
              <p className="text-[10px] text-[#8E8E93] mt-0.5">Valid for Lounge Reception Scanning</p>
            </div>
          )}

          {/* How to use */}
          <div className="bg-[#2C2C2E] border border-white/5 rounded-2xl p-4 mb-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#007AFF]" /> How to Access
            </h4>
            <p className="text-xs text-[#8E8E93] leading-relaxed">
              {selectedBenefit.howToUse}
            </p>
          </div>

          {/* Key Terms */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
              Privilege Details
            </h4>
            <ul className="space-y-1.5 text-xs text-[#8E8E93]">
              {selectedBenefit.terms.map((term, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#007AFF] flex-shrink-0 mt-0.5" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action CTA */}
          <div className="flex flex-col gap-2">
            <button
              onClick={handleAction}
              className="w-full py-3.5 px-4 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
            >
              {selectedBenefit.category === 'EXPIRING' ? (
                <>
                  <Clock className="w-4 h-4" />
                  <span>{selectedBenefit.actionText || 'Claim Before Expiry'}</span>
                </>
              ) : selectedBenefit.category === 'AVAILABLE' ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{selectedBenefit.actionText || 'Use Privilege Now'}</span>
                </>
              ) : (
                <>
                  <QrCode className="w-4 h-4" />
                  <span>Show Digital Pass / Voucher</span>
                </>
              )}
            </button>

            <button
              onClick={() => setSelectedBenefit(null)}
              className="w-full py-2.5 px-4 rounded-xl text-[#8E8E93] hover:text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
