import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, Target, TrendingUp, Star } from "lucide-react";

const LevelDetailsModal = ({ open, onClose, currentLevel = 0 }) => {
  const levelData = useMemo(() => ({
    1: { leftPts: 1, rightPts: 1, selfPts: 0, income: 500 },
    2: { leftPts: 3, rightPts: 3, selfPts: 0, income: 1500 },
    3: { leftPts: 7, rightPts: 7, selfPts: 0, income: 3500 },
    4: { leftPts: 15, rightPts: 15, selfPts: 1, income: 7500 },
    5: { leftPts: 31, rightPts: 31, selfPts: 1, income: 15500 },
    6: { leftPts: 63, rightPts: 63, selfPts: 2, income: 31500 },
    7: { leftPts: 127, rightPts: 127, selfPts: 4, income: 63500 },
    8: { leftPts: 255, rightPts: 255, selfPts: 8, income: 127500 },
    9: { leftPts: 511, rightPts: 511, selfPts: 16, income: 255500 },
    10: { leftPts: 1023, rightPts: 1023, selfPts: 32, income: 511500 },
    11: { leftPts: 2047, rightPts: 2047, selfPts: 64, income: 1023500 },
    12: { leftPts: 4095, rightPts: 4095, selfPts: 128, income: 2027500 },
    13: { leftPts: 8191, rightPts: 8191, selfPts: 256, income: 4095500 },
    14: { leftPts: 16383, rightPts: 16383, selfPts: 512, income: 8191500 },
    15: { leftPts: 32767, rightPts: 32767, selfPts: 1024, income: 16383500 },
  }), []);

  const levelNames = useMemo(() => [
    "New User", "Branch", "Star", "Silver", "Gold", "Platinum", "Diamond", 
    "Mini Leader", "Leader", "Senior Leader", "Master", "Legend", 
    "Smart Legend", "Meeting Mgmt", "Meeting Mgr", "State Manager",
  ], []);

  const currentLevelData = levelData[currentLevel] || { leftPts: 0, rightPts: 0, selfPts: 0, income: 0 };
  const nextLevel = currentLevel < 15 ? currentLevel + 1 : currentLevel;
  const nextLevelData = levelData[nextLevel] || currentLevelData;

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }} 
          animate={{ scale: 1, opacity: 1, y: 0 }} 
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          // Yahan max-height add kiya hai taaki screen se bahar na jaye
          className="bg-white/95 rounded-[32px] shadow-2xl max-w-[350px] w-full relative overflow-hidden flex flex-col p-4 border border-white/50 max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Compact */}
          <button onClick={onClose} className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 z-20">
            <X size={18} />
          </button>

          <div className="flex flex-col items-center mb-3">
             <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-500 mb-1">
                <Trophy size={22} strokeWidth={2} />
             </div>
             <h2 className="text-base font-black text-slate-800 uppercase tracking-tighter">
                Growth <span className="text-green-500">Roadmap</span>
             </h2>
          </div>

          {/* Current Status - Slimmer version */}
          <div className="bg-[#111827] rounded-[22px] p-4 text-white mb-3 shadow-lg relative overflow-hidden flex-shrink-0">
             <div className="flex justify-between items-center relative z-10">
                <div>
                   <p className="text-[7px] font-bold uppercase tracking-widest text-slate-400">Current Status</p>
                   <h3 className="text-sm font-black uppercase">{levelNames[currentLevel]}</h3>
                </div>
                <div className="text-right">
                   <p className="text-[7px] font-bold uppercase tracking-widest text-slate-400">Monthly Pay</p>
                   <p className="text-base font-black">₹{currentLevelData.income.toLocaleString()}</p>
                </div>
             </div>
             <TrendingUp size={60} className="absolute -right-2 -bottom-2 opacity-10 text-white" />
          </div>

          {/* Next Target - Slimmer version */}
          <div className="bg-green-50/50 rounded-[22px] p-3 border border-green-100/50 mb-3 flex-shrink-0">
             <div className="flex items-center gap-1.5 mb-2 px-1">
                <Target size={12} className="text-green-600" />
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Next Target: {levelNames[nextLevel]}</span>
             </div>
             <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Left", val: nextLevelData.leftPts },
                  { label: "Right", val: nextLevelData.rightPts },
                  { label: "Self", val: nextLevelData.selfPts }
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-lg py-1.5 shadow-sm border border-green-100/30 text-center">
                    <p className="text-[7px] font-bold text-slate-400 uppercase leading-none mb-1">{item.label}</p>
                    <p className="text-[10px] font-black text-slate-700 leading-none">{item.val} Pts</p>
                  </div>
                ))}
             </div>
          </div>

          {/* Rank List - Scrollable with Flex-1 */}
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
             <div className="flex justify-between px-2 mb-1.5">
                <span className="text-[8px] font-black text-slate-400 uppercase">Rank List</span>
                <Star size={8} className="text-slate-300" />
             </div>
             
             <div className="overflow-y-auto pr-1 space-y-1.5 scrollbar-hide flex-1 min-h-0">
                {Object.keys(levelData).map((level) => {
                  const num = parseInt(level);
                  const isCurrent = currentLevel === num;
                  const data = levelData[num];
                  
                  return (
                    <div key={level} className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${isCurrent ? 'bg-green-500 text-white' : 'bg-slate-50 text-slate-600 border border-slate-100/50'}`}>
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-black ${isCurrent ? 'bg-white/20' : 'bg-white text-slate-400 shadow-xs'}`}>
                          {num}
                        </div>
                        <div>
                          <p className={`text-[10px] font-black uppercase leading-tight ${isCurrent ? 'text-white' : 'text-slate-700'}`}>{levelNames[num]}</p>
                          <p className={`text-[8px] font-bold opacity-70 ${isCurrent ? 'text-white' : 'text-slate-400'}`}>
                            L:{data.leftPts} | R:{data.rightPts} | S:{data.selfPts}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-[10px] font-black ${isCurrent ? 'text-white' : 'text-green-600'}`}>₹{data.income.toLocaleString()}</p>
                      </div>
                    </div>
                  );
                })}
             </div>
          </div>

          {/* Minimal Footer */}
          <p className="text-[7px] font-bold text-slate-300 uppercase tracking-widest text-center mt-3 pt-2 border-t border-slate-50">
             Home-Store Level Mgmt
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LevelDetailsModal;