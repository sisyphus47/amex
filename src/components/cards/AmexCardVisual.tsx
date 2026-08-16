import React from 'react';
import { CardState } from '../../types';

interface AmexCardVisualProps {
  card: CardState;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export const AmexCardVisual: React.FC<AmexCardVisualProps> = ({
  card,
  size = 'md',
  className = '',
  onClick,
}) => {
  const isTravel = card.cardType === 'platinum_travel';
  const isRewards = card.cardType === 'mr_gold';
  const isPlatinum = !isTravel && !isRewards;

  if (size === 'sm') {
    return (
      <div
        onClick={onClick}
        className={`relative w-[114px] h-[72px] rounded-lg overflow-hidden select-none flex-shrink-0 shadow-md border ${
          isRewards
            ? 'bg-gradient-to-br from-[#F5D77F] via-[#DFB15B] to-[#9E7321] border-amber-300/40 text-amber-950'
            : isTravel
            ? 'bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1] border-slate-200 text-slate-900'
            : 'bg-gradient-to-br from-[#B0BEC5] via-[#90A4AE] to-[#607D8B] border-slate-400 text-slate-950 shadow-slate-950/40'
        } ${className}`}
      >
        {/* Subtle Sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/15 via-white/25 to-transparent pointer-events-none" />

        {isPlatinum ? (
          /* PLATINUM CARD (Iconic Centurion Circle Center + Ornate Frame) */
          <div className="relative w-full h-full p-1.5 flex flex-col justify-between">
            {/* Ornate Card Frame */}
            <div className="absolute inset-1 border-[1.2px] border-slate-900/60 rounded-xs pointer-events-none" />
            <div className="absolute inset-[3px] border border-slate-800/30 rounded-2xs pointer-events-none" />

            {/* Top Bar: AMERICAN EXPRESS Header */}
            <div className="flex justify-center items-center z-10 pt-0.5">
              <span className="text-[6px] font-black tracking-[0.18em] text-slate-950 uppercase font-sans">
                AMERICAN EXPRESS
              </span>
            </div>

            {/* Middle: EMV Chip on Left, Circular Centurion in Center, Contactless + 7997 on Right */}
            <div className="flex items-center justify-between px-0.5 z-10 -mt-1">
              {/* EMV Chip (Silver) */}
              <div className="w-3.5 h-2.5 rounded-[2px] bg-gradient-to-br from-slate-200 to-slate-400 border border-slate-600/70 flex items-center justify-center">
                <div className="w-2 h-1.5 border border-slate-700/50 rounded-2xs" />
              </div>

              {/* Centurion Profile in Perfect Circle Medallion */}
              <div className="w-6.5 h-6.5 rounded-full border border-slate-950/70 bg-gradient-to-b from-slate-200/90 to-slate-300/90 flex items-center justify-center shadow-xs">
                <svg viewBox="0 0 100 100" className="w-5 h-5 text-slate-950 fill-current">
                  <path d="M50 8 C32 8 20 20 18 34 L24 36 C25 26 34 16 50 16 C66 16 75 26 76 36 L82 34 C80 20 68 8 50 8 Z" />
                  <path d="M48 18 C36 18 28 26 26 38 C24 46 26 54 30 62 C36 74 44 82 50 84 C56 82 64 74 70 62 C74 54 76 46 74 38 C72 26 64 18 48 18 Z" />
                  <path d="M54 42 C52 42 48 46 48 52 C48 58 52 62 56 62 C60 62 64 58 64 52 C64 46 60 42 54 42 Z" />
                </svg>
              </div>

              {/* Contactless + 7997 */}
              <div className="flex items-center gap-0.5 text-[5px] font-mono font-black text-slate-950">
                <span>•)))</span>
                <span>7997</span>
              </div>
            </div>

            {/* Bottom Bar: Name on Left, Amex on Right */}
            <div className="flex justify-between items-end z-10 px-0.5 text-[5px] font-bold text-slate-950 tracking-wider">
              <span className="truncate max-w-[65px] uppercase font-mono font-black">{card.cardholderName || 'ADITYA KAUL'}</span>
              <span className="text-[4px] font-mono opacity-80">© AMEX</span>
            </div>
          </div>
        ) : (
          /* PLATINUM TRAVEL & MEMBERSHIP REWARDS (Centurion on Left + Logo on Right) */
          <div className="relative w-full h-full p-1.5 flex flex-col justify-between">
            {/* Top Right Logo Header */}
            <div className="flex justify-between items-start z-10">
              <div className="w-6" />
              <div className="text-right leading-none">
                <span className="text-[5.5px] font-black tracking-wider block">
                  AMERICAN EXPRESS
                </span>
                <span className="text-[4.5px] font-bold tracking-widest block opacity-90 mt-0.2">
                  {isTravel ? 'TRAVEL' : 'REWARDS'}
                </span>
              </div>
            </div>

            {/* Middle: Centurion on Left, Chip over neck, Contactless on Right */}
            <div className="flex items-center justify-between px-0.5 z-10">
              <div className="relative flex items-center">
                {/* Centurion Bust Silhouette */}
                <div className="w-8 h-8 rounded-full border border-black/20 bg-black/5 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 48 48" className={`w-7 h-7 ${isRewards ? 'text-amber-950' : 'text-slate-800'} fill-current`}>
                    <path d="M22 6 C16 6 12 10 10 15 C9 18 8 22 9 26 L12 25 C11 21 12 17 15 14 C18 11 22 10 26 11 L27 8 C25 7 23 6 22 6 Z" />
                    <path d="M26 11 C21 11 17 14 15 19 C14 21 14 24 15 27 C17 31 20 34 24 35 C28 36 32 34 34 31 C36 28 36 24 35 20 C33 15 30 11 26 11 Z" />
                    <path d="M28 20 C27 20 25 21 24 23 C23 25 24 27 26 28 C28 28 29 27 30 25 C31 23 30 21 28 20 Z" />
                    <path d="M14 28 C16 33 20 37 26 38 C32 38 37 34 39 28 L36 26 C34 31 30 34 25 34 C21 34 17 31 15 27 Z" />
                  </svg>
                </div>

                {/* EMV Chip overlapping (Silver) */}
                <div className="absolute -bottom-1 -right-2 w-3.5 h-2.5 rounded-[2px] bg-gradient-to-br from-slate-200 to-slate-400 border border-slate-600/70 flex items-center justify-center shadow-xs">
                  <div className="w-2 h-1.5 border border-slate-700/50 rounded-2xs" />
                </div>
              </div>

              {/* Contactless + 7997 */}
              <div className="flex items-center gap-0.5 text-[5px] font-mono font-bold">
                <span>•)))</span>
                <span>7997</span>
              </div>
            </div>

            {/* Bottom Bar: Name on Left */}
            <div className="flex justify-between items-end z-10 px-0.5 text-[5px] font-bold tracking-wider">
              <span className="truncate max-w-[65px] uppercase">
                {card.cardholderName || 'ADITYA KAUL'}
              </span>
              <span className="text-[4.5px] font-bold tracking-widest opacity-80">
                {isTravel ? 'PLATINUM TRAVEL' : 'MR GOLD'}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Large / Medium Full Fidelity Card (HomeScreen Carousel & Controls)
  return (
    <div
      onClick={onClick}
      className={`relative w-full rounded-2xl overflow-hidden select-none shadow-2xl border transition-all duration-300 cursor-pointer ${
        size === 'lg' ? 'h-52' : 'h-48'
      } ${
        isRewards
          ? 'bg-gradient-to-br from-[#F5D880] via-[#DFB15B] to-[#9E7321] border-amber-300/60 text-amber-950 shadow-amber-950/20'
          : isTravel
          ? 'bg-gradient-to-br from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] border-slate-300 text-slate-900 shadow-slate-900/30'
          : 'bg-gradient-to-br from-[#CFD8DC] via-[#B0BEC5] to-[#78909C] border-slate-400 text-slate-950 shadow-2xl shadow-slate-950/40 ring-1 ring-slate-500/40'
      } ${className}`}
    >
      {/* Metallic Brushed Texture & Specular Highlight */}
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/15 via-white/40 to-transparent pointer-events-none" />

      {isPlatinum ? (
        /* ================= AUTHENTIC AMEX PLATINUM CHARGE CARD (Clean, Sleek & Darker Platinum) ================= */
        <div className="relative w-full h-full p-4 flex flex-col justify-between z-10">
          {/* Subtle Precision Outer & Inner Border */}
          <div className="absolute inset-2 border-[1.5px] border-slate-900/70 rounded-xl pointer-events-none" />
          <div className="absolute inset-[9px] border border-slate-800/40 rounded-lg pointer-events-none" />
          
          {/* Micro Guilloché Security Texture */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:8px_8px] pointer-events-none" />

          {/* Top Centered: AMERICAN EXPRESS Header */}
          <div className="relative flex justify-center items-center z-20 pt-0.5">
            <span className="text-[13px] font-black tracking-[0.22em] text-slate-950 uppercase font-sans drop-shadow-xs">
              AMERICAN EXPRESS
            </span>
          </div>

          {/* Center Section: Silver EMV Chip (Left) + Centered Clean Centurion + Contactless/7997 (Right) */}
          <div className="relative flex items-center justify-between px-3 -mt-1 z-20">
            {/* Clean Silver Brushed Smart EMV Chip */}
            <div className="w-10 h-8 rounded-md bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 border border-slate-600/70 shadow-sm flex flex-col justify-between p-0.5">
              <div className="h-2.5 border-b border-slate-600/40 flex justify-between">
                <div className="w-2 border-r border-slate-600/40" />
                <div className="w-2 border-l border-slate-600/40" />
              </div>
              <div className="h-2.5 flex justify-between">
                <div className="w-2 border-r border-slate-600/40" />
                <div className="w-2 border-l border-slate-600/40" />
              </div>
            </div>

            {/* Central Circular Centurion Medallion (Crisp, High-Resolution Centurion Bust) */}
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border-[1.8px] border-slate-950/80 bg-gradient-to-b from-slate-200/95 via-slate-300/90 to-slate-400/95 p-1 flex items-center justify-center shadow-md aspect-square">
                <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-950 fill-current drop-shadow-xs">
                  {/* Helmet Plume */}
                  <path d="M50 6 C32 6 20 18 16 34 L22 36 C25 24 35 14 50 14 C65 14 75 24 78 36 L84 34 C80 18 68 6 50 6 Z" />
                  {/* Helmet Crown & Crest Profile */}
                  <path d="M48 18 C34 18 24 28 20 42 C18 52 20 62 24 72 C30 84 40 92 50 94 C60 92 70 84 76 72 C80 62 82 52 80 42 C76 28 66 18 48 18 Z" />
                  {/* Visor Cut */}
                  <path d="M30 44 L70 44 L66 49 L34 49 Z" />
                  {/* Centurion Face Profile */}
                  <path d="M52 50 C46 50 42 56 42 63 C42 70 47 75 54 75 C61 75 66 70 66 63 C66 56 60 50 52 50 Z" />
                  {/* Toga Neckline */}
                  <path d="M28 80 C34 90 42 96 50 99 C58 96 66 90 72 80 L66 76 C61 84 56 89 50 92 C44 89 39 84 34 76 Z" />
                </svg>
              </div>
            </div>

            {/* Right side: Contactless Indicator & 7997 */}
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1.5 text-xs font-mono font-black text-slate-950">
                <span className="text-sm font-bold tracking-tighter">)))</span>
                <span className="text-xs">7997</span>
              </div>
              <div className="text-[11px] font-mono font-black text-slate-900 tracking-wider mt-0.5">
                {card.cardNumberMasked}
              </div>
            </div>
          </div>

          {/* Bottom Row: Cardholder Name on Left & Official Amex Branding on Right */}
          <div className="relative flex justify-between items-end px-2 z-20 text-slate-950">
            <div>
              <span className="text-xs font-black tracking-[0.18em] uppercase block font-sans">
                {card.cardholderName || 'ADITYA KAUL'}
              </span>
            </div>
            <div className="text-[8.5px] font-bold font-mono tracking-wider text-slate-900 opacity-90">
              © AMEX
            </div>
          </div>
        </div>
      ) : (
        /* ================= PLATINUM TRAVEL & MEMBERSHIP REWARDS ARTWORK ================= */
        <div className="relative w-full h-full p-4 flex flex-col justify-between z-10">
          {/* Top Bar: Logo on Top Right */}
          <div className="flex justify-between items-start">
            <div className="w-8" />
            <div className="text-right">
              <span className="text-[11px] font-black tracking-[0.15em] block leading-tight">
                AMERICAN EXPRESS
              </span>
              <span className={`text-[8.5px] font-extrabold tracking-[0.25em] block opacity-90 ${
                isRewards ? 'text-amber-900' : 'text-slate-700'
              }`}>
                {isTravel ? 'TRAVEL' : 'REWARDS'}
              </span>
            </div>
          </div>

          {/* Center: Large Centurion Bust on Left, Chip over Neck, Contactless + 7997 on Right */}
          <div className="flex items-center justify-between px-1">
            <div className="relative flex items-center">
              {/* Centurion Bust Profile on Left */}
              <div className={`w-20 h-20 rounded-full border-2 ${
                isRewards ? 'border-amber-950/30 bg-amber-200/30' : 'border-slate-700/30 bg-slate-200/40'
              } flex items-center justify-center overflow-hidden shadow-inner`}>
                <svg viewBox="0 0 100 100" className={`w-18 h-18 ${
                  isRewards ? 'text-amber-950' : 'text-slate-800'
                } fill-current drop-shadow-xs`}>
                  <path d="M45 8 C30 8 20 15 15 25 C13 29 12 34 13 39 L19 37 C18 33 19 28 23 23 C28 18 36 16 45 17 L47 11 C43 9 40 8 45 8 Z" />
                  <path d="M47 14 C37 14 29 20 25 30 C23 34 23 40 25 46 C29 54 35 60 43 62 C51 64 59 60 63 54 C67 48 67 40 65 34 C61 24 55 14 47 14 Z" />
                  <path d="M49 32 C47 32 43 34 41 38 C39 42 41 46 45 48 C49 48 51 46 53 42 C55 38 53 34 49 32 Z" />
                  <path d="M25 46 C29 56 37 64 49 66 C61 66 71 58 75 46 L69 42 C65 52 57 58 47 58 C39 58 31 52 27 44 Z" />
                  <path d="M21 62 L27 60 C31 70 40 76 51 76 C62 76 71 70 75 60 L81 62 C76 74 65 82 51 82 C37 82 26 74 21 62 Z" />
                </svg>
              </div>

              {/* EMV Chip over collar/neck (Silver) */}
              <div className="absolute -bottom-2 -right-3 w-9 h-7 rounded-md bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400 border border-slate-600/70 shadow-md flex flex-col justify-between p-0.5 z-20">
                <div className="h-2 border-b border-slate-600/40 flex justify-between">
                  <div className="w-1.5 border-r border-slate-600/40" />
                  <div className="w-1.5 border-l border-slate-600/40" />
                </div>
                <div className="h-2 flex justify-between">
                  <div className="w-1.5 border-r border-slate-600/40" />
                  <div className="w-1.5 border-l border-slate-600/40" />
                </div>
              </div>
            </div>

            {/* Right side: Contactless Symbol + 7997 + Card Number */}
            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1 text-xs font-mono font-bold">
                <span>•)))</span>
                <span>7997</span>
              </div>
              <div className="text-[12px] font-mono font-bold tracking-wider">
                {card.cardNumberMasked}
              </div>
            </div>
          </div>

          {/* Bottom Bar: Name on Left, Card Label on Right */}
          <div className="flex justify-between items-end px-1">
            <span className="text-[11px] font-bold tracking-widest uppercase block font-mono">
              {card.cardholderName || 'ADITYA KAUL'}
            </span>
            <span className="text-[9.5px] font-bold font-mono tracking-wider opacity-90">
              {isTravel ? 'PLATINUM TRAVEL' : 'MEMBERSHIP REWARDS'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

