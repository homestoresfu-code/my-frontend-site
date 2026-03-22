import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet, TrendingUp, Star, ArrowUpRight } from "lucide-react";

const MonthlyIncomeModal = ({ open, onClose, currentLevel = 0 }) => {
  const incomes = useMemo(
    () => [0, 500, 1500, 3500, 7500, 15500, 31500, 63500, 127500, 255500, 511500, 1023500, 2027500, 4095500, 8191500, 16383500],
    []
  );

  const levelDetails = useMemo(
    () => ({
      0: { name: "New User", desc: "Pay to activate." },
      1: { name: "Branch", desc: "First level achieved!" },
      2: { name: "Star", desc: "Team is growing!" },
      3: { name: "Silver", desc: "Income increasing." },
      4: { name: "Gold", desc: "You are valuable." },
      5: { name: "Platinum", desc: "Team is strong." },
      6: { name: "Diamond", desc: "Reaching the top." },
      7: { name: "Mini Leader", desc: "Great performance." },
      8: { name: "Leader", desc: "Inspiring leadership." },
      9: { name: "Senior", desc: "Pillar of team." },
      10: { name: "Master", desc: "Expertise unmatched." },
      11: { name: "Legend", desc: "True inspiration." },
      12: { name: "Smart Legend", desc: "Unparalleled success." },
      13: { name: "Meeting Mgmt", desc: "Strategic success." },
      14: { name: "Meeting Mgr", desc: "Rich rewards." },
      15: { name: "State Manager", desc: "Millionaire status." },
    }),
    []
  );

  const currentIncome = incomes[currentLevel] || 0;
  const levelsDataArray = incomes.slice(1);

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white border border-white rounded-[32px] shadow-2xl max-w-[360px] w-full relative overflow-hidden flex flex-col p-5 max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 bg-slate-100 text-slate-400 rounded-full z-10">
            <X size={16} />
          </button>

          {/* Header */}
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-2 shadow-inner">
              <Wallet size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Monthly <span className="text-green-600 font-extrabold">Income</span>
            </h2>
          </div>

          {/* Current Status Card - Super Sleek */}
          <div className="bg-slate-900 rounded-[24px] p-5 text-white mb-4 shadow-xl relative overflow-hidden flex-shrink-0">
             <div className="flex justify-between items-center relative z-10">
                <div>
                   <p className="text-[8px] font-black uppercase tracking-widest text-green-400 mb-1">Your Rank</p>
                   <h3 className="text-lg font-black uppercase leading-none">{levelDetails[currentLevel]?.name}</h3>
                   <p className="text-[10px] font-bold text-slate-400 mt-1">Level {currentLevel}</p>
                </div>
                <div className="text-right">
                   <p className="text-[8px] font-black uppercase tracking-widest text-green-400 mb-1">Current Pay</p>
                   <p className="text-xl font-black text-white leading-none">₹{currentIncome.toLocaleString()}</p>
                </div>
             </div>
             <TrendingUp size={80} className="absolute -right-4 -bottom-4 opacity-10 text-white" />
          </div>

          {/* Rank List - Fixed Height with Scroll */}
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
             <div className="flex justify-between items-center px-2 mb-2">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Income Roadmap</span>
                <Star size={10} className="text-slate-300" />
             </div>
             
             <div className="overflow-y-auto pr-1 space-y-2 scrollbar-hide flex-1 min-h-0 pb-2">
                {levelsDataArray.map((income, idx) => {
                  const num = idx + 1;
                  const isCurrent = currentLevel === num;
                  
                  return (
                    <motion.div 
                      key={num}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex items-center justify-between p-3 rounded-2xl transition-all ${
                        isCurrent 
                        ? 'bg-green-600 text-white shadow-lg scale-[1.02]' 
                        : 'bg-slate-50 text-slate-600 border border-slate-100/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-black ${
                          isCurrent ? 'bg-white/20' : 'bg-white text-slate-400 shadow-sm border border-slate-100'
                        }`}>
                          {num}
                        </div>
                        <div>
                          <p className={`text-[10px] font-black uppercase tracking-tight ${isCurrent ? 'text-white' : 'text-slate-700'}`}>
                            {levelDetails[num]?.name}
                          </p>
                          <p className={`text-[8px] font-bold opacity-70 ${isCurrent ? 'text-white' : 'text-slate-400'}`}>
                            {levelDetails[num]?.desc}
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-1">
                        <p className={`text-[11px] font-black ${isCurrent ? 'text-white' : 'text-green-600'}`}>
                          ₹{income >= 100000 ? (income/100000).toFixed(1)+'L' : income.toLocaleString()}
                        </p>
                        {isCurrent && <ArrowUpRight size={10} className="text-white" />}
                      </div>
                    </motion.div>
                  );
                })}
             </div>
          </div>

          <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em] text-center mt-3 pt-3 border-t border-slate-50">
             Home-Store Network Rewards
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MonthlyIncomeModal;