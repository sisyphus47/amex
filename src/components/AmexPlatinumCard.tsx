import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Copy, Lock, RefreshCw, Eye, EyeOff, Radio, Sparkles } from 'lucide-react';

interface AmexPlatinumCardProps {
  showFlipControls?: boolean;
  interactive?: boolean;
}

export const AmexPlatinumCard: React.FC<AmexPlatinumCardProps> = ({
  showFlipControls = true,
  interactive = true,
}) => {
  const {
    member,
    isVirtualCardFlipped,
    setIsVirtualCardFlipped,
    isVirtualCardFrozen,
    setIsVirtualCardFrozen,
    virtualCardNumber,
    generateNewVirtualCardNumber,
    showToast,
  } = useApp();

  const handleCopyCard = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText?.(virtualCardNumber.replace(/\s+/g, ''));
    showToast('Virtual card number copied to clipboard');
  };

  const handleToggleFreeze = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVirtualCardFrozen(prev => !prev);
    showToast(isVirtualCardFrozen ? 'Virtual card unfrozen' : 'Virtual card temporarily frozen');
  };

  const handleRegenerate = (e: React.MouseEvent) => {
    e.stopPropagation();
    generateNewVirtualCardNumber();
  };

  return (
    <div className="w-full select-none">
      {/* 3D Card Container */}
      <div
        className="relative w-full aspect-[1.586/1] perspective-1000 cursor-pointer"
        onClick={() => interactive && setIsVirtualCardFlipped(prev => !prev)}
      >
        <motion.div
          animate={{ rotateY: isVirtualCardFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="relative w-full h-full transform-style-preserve-3d shadow-xl rounded-2xl"
        >
          {/* FRONT OF CARD - AMEX PLATINUM METAL */}
          <div
            className={`absolute inset-0 w-full h-full rounded-2xl p-5 flex flex-col justify-between backface-hidden overflow-hidden border border-white/40 shadow-xl ${
              isVirtualCardFrozen
                ? 'bg-gradient-to-br from-slate-400 via-slate-500 to-slate-600 grayscale'
                : 'bg-gradient-to-br from-[#d1d5db] via-[#e5e7eb] to-[#9ca3af]'
            }`}
            style={{
              backgroundImage: isVirtualCardFrozen
                ? undefined
                : 'radial-gradient(ellipse at top left, #ffffff 0%, #d1d5db 40%, #9ca3af 100%)',
            }}
          >
            {/* Subtle Metallic brushed grid lines & Centurion silhouette watermark */}
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px]" />

            {/* Top Row: Amex Brand & Contactless */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Amex Blue Box Logo */}
                <div className="w-9 h-7 bg-[#006FCF] rounded flex items-center justify-center shadow-sm">
                  <span className="text-white text-[9px] font-black tracking-tighter">AMEX</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold tracking-widest text-[#14213D] uppercase">
                    American Express
                  </span>
                  <span className="text-[9px] font-semibold text-slate-600 tracking-wider">
                    PLATINUM
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[#14213D]">
                <Radio className="w-4 h-4 rotate-90 opacity-70" />
                <span className="text-[10px] font-mono font-bold bg-[#14213D]/10 px-1.5 py-0.5 rounded text-[#14213D]">
                  CID 3712
                </span>
              </div>
            </div>

            {/* Centurion Cameo Watermark & EMV Chip */}
            <div className="relative z-10 flex items-center justify-between my-auto">
              {/* EMV Chip (Silver) */}
              <div className="w-11 h-8 rounded bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 border border-slate-500/70 p-1 flex flex-col justify-between shadow-inner">
                <div className="w-full h-0.5 bg-slate-600/40 rounded-full" />
                <div className="flex justify-between">
                  <div className="w-2 h-2 rounded-full border border-slate-600/40" />
                  <div className="w-2 h-2 rounded-full border border-slate-600/40" />
                </div>
                <div className="w-full h-0.5 bg-slate-600/40 rounded-full" />
              </div>

              {/* Centurion Gladiator Silhouette */}
              <div className="w-14 h-14 rounded-full border border-[#14213D]/20 flex items-center justify-center bg-white/20 backdrop-blur-xs">
                <span className="text-xl">🛡️</span>
              </div>
            </div>

            {/* Bottom Row: Card Number, Member Name & Member Since */}
            <div className="relative z-10 flex items-end justify-between">
              <div>
                <div className="font-mono text-sm font-semibold tracking-widest text-[#14213D] drop-shadow-xs flex items-center gap-2">
                  <span>••••</span>
                  <span>••••</span>
                  <span>••••</span>
                  <span className="text-base font-bold text-[#006FCF]">3712</span>
                </div>
                <div className="text-[11px] font-semibold text-[#14213D] tracking-wider uppercase mt-1">
                  {member.name}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[8px] text-slate-500 font-semibold uppercase tracking-wider">
                  MEMBER SINCE
                </div>
                <div className="text-xs font-mono font-bold text-[#14213D]">
                  {member.memberSince}
                </div>
              </div>
            </div>

            {/* Frozen Overlay */}
            {isVirtualCardFrozen && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-20">
                <div className="bg-white/90 text-slate-900 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                  <Lock className="w-3.5 h-3.5 text-rose-600" />
                  CARD TEMPORARILY FROZEN
                </div>
              </div>
            )}
          </div>

          {/* BACK OF CARD - VIRTUAL CARD FOR SECURE ONLINE USE */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl p-5 flex flex-col justify-between rotate-y-180 backface-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0A1128] text-white border border-slate-700 shadow-2xl overflow-hidden"
          >
            {/* Magnetic Stripe */}
            <div className="absolute top-4 -left-2 -right-2 h-9 bg-slate-950/90 border-y border-slate-800" />

            <div className="relative z-10 pt-9 flex items-center justify-between text-xs">
              <span className="text-[10px] text-sky-400 font-semibold tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> DYNAMIC VIRTUAL CARD
              </span>
              <span className="text-[10px] text-slate-400">EXP 09/29</span>
            </div>

            {/* Virtual Number & CVV Display */}
            <div className="relative z-10 bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/60 my-auto">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-slate-400">Virtual Card Number (Online Use)</span>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-semibold px-1.5 py-0.5 rounded">
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between font-mono">
                <span className="text-sm sm:text-base font-bold text-sky-300 tracking-wider">
                  {virtualCardNumber}
                </span>
                <button
                  onClick={handleCopyCard}
                  className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors"
                  title="Copy Number"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-700/60 text-[11px]">
                <span className="text-slate-400">4-Digit Security CID</span>
                <span className="font-mono font-bold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                  8492
                </span>
              </div>
            </div>

            {/* Bottom info */}
            <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-400">
              <span>Physical card number remains 100% private</span>
              <span className="text-sky-400 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Auto-Rotates
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Card Quick Action Pills */}
      {showFlipControls && (
        <div className="mt-3 flex items-center justify-between gap-2 px-1">
          <button
            id="flip-card-btn"
            onClick={() => setIsVirtualCardFlipped(prev => !prev)}
            className="flex-1 py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            {isVirtualCardFlipped ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-[#006FCF]" />}
            <span>{isVirtualCardFlipped ? 'Show Metal Front' : 'View Virtual Card'}</span>
          </button>

          <button
            id="copy-card-btn"
            onClick={handleCopyCard}
            className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Copy className="w-3.5 h-3.5 text-slate-600" />
            <span>Copy</span>
          </button>

          <button
            id="freeze-card-btn"
            onClick={handleToggleFreeze}
            className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
              isVirtualCardFrozen
                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
            }`}
          >
            <Lock className={`w-3.5 h-3.5 ${isVirtualCardFrozen ? 'text-rose-600' : 'text-slate-600'}`} />
            <span>{isVirtualCardFrozen ? 'Unfreeze' : 'Freeze'}</span>
          </button>

          <button
            id="regenerate-card-btn"
            onClick={handleRegenerate}
            className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            title="Generate new virtual card number"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#006FCF]" />
            <span className="hidden sm:inline">New No.</span>
          </button>
        </div>
      )}
    </div>
  );
};
