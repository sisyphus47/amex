import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, Check, Sparkles, Info } from 'lucide-react';

const AVAILABLE_CATEGORIES = [
  { id: 'Dining', name: 'Dining & Restaurants', icon: '🍽️', desc: '2x Points + ₹1,000 monthly credit at 400+ restaurants' },
  { id: 'Groceries', name: 'Groceries & Supermarkets', icon: '🛒', desc: '2x Points + instant credit at BigBasket, Nature\'s Basket' },
  { id: 'Travel', name: 'Travel & Airlines', icon: '✈️', desc: '3x Points on flights and hotels + ₹15,000 FHR credit' },
  { id: 'Online Shopping', name: 'Online Shopping', icon: '🛍️', desc: '2x Points on Amazon, Flipkart, Apple, Zara' },
  { id: 'Electronics', name: 'Electronics & Gadgets', icon: '📱', desc: 'Instant EMI discounts & extended warranty' },
  { id: 'Wellness', name: 'Wellness & Spas', icon: '🧘', desc: '20% privilege at Jiva, Quan, and luxury retreats' },
];

export const CategorySelectorModal: React.FC = () => {
  const { isCategoryModalOpen, setIsCategoryModalOpen, selectedTopCategories, setSelectedTopCategories, showToast } = useApp();
  const [selected, setSelected] = useState<string[]>(selectedTopCategories);

  if (!isCategoryModalOpen) return null;

  const toggleCategory = (catId: string) => {
    if (selected.includes(catId)) {
      if (selected.length > 1) {
        setSelected(selected.filter(c => c !== catId));
      } else {
        showToast('You must select at least 2 top categories');
      }
    } else {
      if (selected.length < 2) {
        setSelected([...selected, catId]);
      } else {
        // Replace second one
        setSelected([selected[0], catId]);
      }
    }
  };

  const handleSave = () => {
    setSelectedTopCategories(selected);
    setIsCategoryModalOpen(false);
    showToast(`Active credit categories updated to: ${selected.join(' & ')}`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-xs">
        <div className="absolute inset-0" onClick={() => setIsCategoryModalOpen(false)} />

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
              <Sparkles className="w-4 h-4 text-[#007AFF]" />
              <span className="text-xs font-bold text-[#8E8E93] uppercase tracking-wider">
                Quarterly Personalisation
              </span>
            </div>
            <button
              onClick={() => setIsCategoryModalOpen(false)}
              className="p-1.5 rounded-full hover:bg-[#2C2C2E] text-[#8E8E93] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3 className="text-lg font-bold text-white leading-tight">
            Choose Your Top 2 Value Categories
          </h3>
          <p className="text-xs text-[#8E8E93] mt-1">
            Your monthly statement credits and accelerator points activate automatically where you spend the most.
          </p>

          {/* Notice */}
          <div className="bg-[#002D62]/40 border border-[#007AFF]/30 rounded-xl p-3 text-[11px] text-[#007AFF] my-3 flex items-start gap-2">
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>You can switch your two active bonus categories once every calendar quarter. Active for Q3 2026.</span>
          </div>

          {/* Category List */}
          <div className="space-y-2 mb-5">
            {AVAILABLE_CATEGORIES.map(cat => {
              const isSelected = selected.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#007AFF] bg-[#002D62]/40 ring-1 ring-[#007AFF]/50'
                      : 'border-[#2C2C2E] bg-[#2C2C2E]/40 hover:border-[#3A3A3C]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{cat.icon}</span>
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-2">
                        <span>{cat.name}</span>
                        {isSelected && (
                          <span className="text-[10px] bg-[#007AFF] text-white px-1.5 py-0.5 rounded font-bold">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#8E8E93] mt-0.5">{cat.desc}</p>
                    </div>
                  </div>

                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                      isSelected
                        ? 'bg-[#007AFF] border-[#007AFF] text-white'
                        : 'border-[#3A3A3C]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2">
            <button
              onClick={handleSave}
              disabled={selected.length !== 2}
              className="w-full py-3.5 px-4 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] disabled:bg-[#3A3A3C] disabled:text-[#8E8E93] text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              Confirm 2 Selected Categories ({selected.length}/2)
            </button>
            <button
              onClick={() => setIsCategoryModalOpen(false)}
              className="w-full py-2.5 text-xs font-semibold text-[#8E8E93] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
