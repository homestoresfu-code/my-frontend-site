import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Trophy, Star, CheckCircle2 } from "lucide-react";

const giftData = {
  1: "Company Plan Book", 2: "Water Bottle", 3: "T-Shirt", 4: "Bag",
  5: "Short-Pant", 6: "Power Bank", 7: "Headphone", 8: "Coat-Pant",
  9: "Fridge", 10: "Trip to Nepal", 11: "iPhone", 12: "Laptop",
  13: "Bullet Bike", 14: "Insurance", 15: "Car",
};

export default function GiftBoxModal({ open, onClose, currentLevel }) {
  if (!open) return null;

  const currentGift = giftData[currentLevel] || "Unlock Level 1 for Gifts!";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, y: 10, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 10, opacity: 0 }}
          className="bg-white border border-white rounded-[32px] shadow-2xl max-w-[340px] w-full relative overflow-hidden flex flex-col p-5"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button - Compact */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-1.5 bg-slate-100 text-slate-400 rounded-full z-10"
          >
            <X size={16} />
          </button>

          {/* Header - Compact */}
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-2 shadow-inner">
              <Gift size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">Level <span className="text-green-600">Rewards</span></h2>
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Gifts awarded once per level</p>
          </div>

          {/* Current Achievement Section - Optimized Height */}
          <div className="mb-4">
            <div className="bg-slate-900 rounded-[22px] p-4 text-white relative overflow-hidden group shadow-lg">
               <div className="absolute -right-2 -bottom-2 opacity-10 group-hover:scale-110 transition-transform">
                  <Trophy size={70} />
               </div>
               <p className="text-[8px] font-black uppercase tracking-widest text-green-400 mb-0.5">Your Achievement</p>
               <h3 className="text-xl font-black leading-tight">Level {currentLevel}</h3>
               <div className="h-[1px] bg-white/10 my-2" />
               <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Active Reward</p>
               <p className="text-sm font-black text-green-400 truncate">{currentGift}</p>
            </div>
          </div>

          {/* Gift Chart (Scrollable) - Adjusted Height for Screen Fit */}
          <div className="bg-slate-50 rounded-[24px] p-1.5 border border-slate-100">
             <div className="px-3 py-2 border-b border-slate-100 flex justify-between items-center">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Gift Roadmap</span>
                <Star size={10} className="text-yellow-500 fill-yellow-500" />
             </div>
             <div className="max-h-[180px] overflow-y-auto px-1 py-1 space-y-1 custom-scrollbar scrollbar-hide">
                {Object.entries(giftData).map(([level, gift]) => {
                  const isCurrent = parseInt(level) === currentLevel;
                  const isAchieved = parseInt(level) < currentLevel;

                  return (
                    <div
                      key={level}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                        isCurrent 
                        ? "bg-green-600 text-white shadow-md shadow-green-100" 
                        : isAchieved ? "bg-white/60 text-slate-300" : "bg-white text-slate-600 shadow-sm"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`text-[9px] font-black ${isCurrent ? 'text-green-200' : 'text-slate-400'}`}>L{level}</span>
                        <span className="text-[11px] font-black uppercase tracking-tight truncate">{gift}</span>
                      </div>
                      <div className="flex-shrink-0 ml-2">
                        {isAchieved && <CheckCircle2 size={12} className="text-green-500" />}
                        {isCurrent && <Trophy size={12} className="text-yellow-300" />}
                      </div>
                    </div>
                  );
                })}
             </div>
          </div>

          {/* Footer Branding - Minimal */}
          <div className="mt-4 text-center">
             <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em]">Home-Store Exclusive</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}