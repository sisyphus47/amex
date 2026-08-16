import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { calculateEmiOptions } from '../../data/mockData';
import { X, Check, ArrowRight } from 'lucide-react';

export const EmiConversionSheet: React.FC = () => {
  const { selectedTxForEmi, setSelectedTxForEmi, convertTransactionToEmi } = useApp();
  const [selectedTenure, setSelectedTenure] = useState<number>(6);

  if (!selectedTxForEmi) return null;

  const emiPlans = calculateEmiOptions(selectedTxForEmi.amount);
  const activePlan = emiPlans.find(p => p.months === selectedTenure) || emiPlans[1];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
        <div className="absolute inset-0" onClick={() => setSelectedTxForEmi(null)} />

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
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#007AFF] uppercase tracking-wider bg-[#002D62] px-2.5 py-0.5 rounded-full border border-[#007AFF]/30">
                Amex Smart EMI
              </span>
            </div>
            <button
              onClick={() => setSelectedTxForEmi(null)}
              className="p-1.5 rounded-full hover:bg-[#2C2C2E] text-[#8E8E93] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3 className="text-lg font-bold text-white leading-tight">
            Convert Purchase to EMI
          </h3>
          <p className="text-xs text-[#8E8E93] mt-0.5">
            Split high-value transactions into comfortable monthly installments.
          </p>

          {/* Transaction Summary */}
          <div className="bg-[#2C2C2E] border border-white/5 rounded-2xl p-3.5 my-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selectedTxForEmi.logo}</span>
              <div>
                <h4 className="font-bold text-white text-sm">
                  {selectedTxForEmi.merchant}
                </h4>
                <p className="text-xs text-[#8E8E93]">{selectedTxForEmi.date} · {selectedTxForEmi.category}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#8E8E93] block">Original</span>
              <span className="font-bold text-base text-white">
                ₹{selectedTxForEmi.amount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Tenure Selection Cards */}
          <div className="mb-4">
            <label className="text-xs font-bold text-[#8E8E93] uppercase tracking-wider block mb-2">
              Select Tenure
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {emiPlans.map(plan => {
                const isSelected = plan.months === selectedTenure;
                return (
                  <button
                    key={plan.months}
                    onClick={() => setSelectedTenure(plan.months)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#007AFF] bg-[#002D62]/40 shadow-sm ring-1 ring-[#007AFF]/50'
                        : 'border-[#2C2C2E] bg-[#2C2C2E]/40 hover:border-[#3A3A3C]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">
                        {plan.months} Months
                      </span>
                      {isSelected && (
                        <div className="w-4 h-4 rounded-full bg-[#007AFF] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </div>
                    <div className="text-base font-bold text-[#007AFF]">
                      ₹{plan.monthlyAmount.toLocaleString('en-IN')}
                      <span className="text-[10px] font-normal text-[#8E8E93]">/mo</span>
                    </div>
                    <div className="text-[10px] text-[#8E8E93] mt-1">
                      Total: ₹{plan.totalCost.toLocaleString('en-IN')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transparent Cost Breakdown */}
          <div className="bg-[#2C2C2E] border border-white/5 rounded-2xl p-4 text-xs space-y-2 mb-5">
            <div className="flex items-center justify-between text-[#8E8E93]">
              <span>Interest Rate</span>
              <span className="font-bold text-white">14.0% p.a. Reducing</span>
            </div>
            <div className="flex items-center justify-between text-[#8E8E93]">
              <span>Monthly Installment</span>
              <span className="font-bold text-[#007AFF]">
                ₹{activePlan.monthlyAmount.toLocaleString('en-IN')} × {activePlan.months} mos
              </span>
            </div>
            <div className="flex items-center justify-between text-[#8E8E93]">
              <span>Interest Component</span>
              <span className="font-bold text-white">
                ₹{activePlan.totalInterest.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#8E8E93]">
              <span>One-time Processing Fee</span>
              <span className="font-bold text-white">₹{activePlan.processingFee} + GST</span>
            </div>
            <div className="border-t border-[#3A3A3C] pt-2 flex items-center justify-between font-bold text-white">
              <span>Total Repayment Amount</span>
              <span className="text-base font-bold text-emerald-400">
                ₹{activePlan.totalCost.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5">
            <button
              id="confirm-emi-conversion-btn"
              onClick={() => convertTransactionToEmi(selectedTxForEmi.id, activePlan.months, activePlan.monthlyAmount)}
              className="w-full py-3.5 px-4 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Confirm {activePlan.months}-Month Plan (₹{activePlan.monthlyAmount.toLocaleString('en-IN')}/mo)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setSelectedTxForEmi(null)}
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
