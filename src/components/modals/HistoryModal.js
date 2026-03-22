import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet, History, Calendar, IndianRupee } from "lucide-react";

// Backend 'entries' bhej raha hai, isliye prop ka default value empty array rakha hai
const HistoryModal = ({ open, onClose, historyData = [], userId }) => {
  if (!open) return null;

  // Backend response format { history: entries[] } ke hisab se total calculate karein
  const totalIncome = historyData.reduce((total, item) => total + (Number(item.income) || 0), 0);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-3 z-[9999]"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white border border-white rounded-[28px] shadow-2xl max-w-[340px] w-full relative overflow-hidden flex flex-col p-4"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-3 right-3 p-1.5 bg-slate-50 text-slate-400 rounded-full z-10"
          >
            <X size={14} />
          </button>

          {/* Header */}
          <div className="text-center mb-3">
            <h2 className="text-base font-black text-slate-900 uppercase tracking-tight leading-none">
              Incentive <span className="text-green-600">History</span>
            </h2>
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest mt-1">User ID: {userId}</p>
          </div>

          {/* Lifetime Earnings Card */}
          <div className="bg-slate-900 rounded-[20px] p-3 text-white mb-3 shadow-lg relative overflow-hidden">
             <div className="absolute right-[-5px] top-[-5px] opacity-10">
                <Wallet size={60} />
             </div>
             <p className="text-[8px] font-black uppercase tracking-widest text-green-400">Lifetime Earnings</p>
             <div className="flex items-baseline gap-0.5 mt-0.5">
                <span className="text-[10px] font-bold text-green-400">₹</span>
                <span className="text-xl font-black tracking-tight">{totalIncome.toLocaleString('en-IN')}</span>
             </div>
          </div>

          {/* Transaction List mapping 'entries' from backend */}
          <div className="bg-slate-50 rounded-[22px] p-1 border border-slate-100">
             <div className="px-2 py-1.5 border-b border-slate-100 flex justify-between items-center">
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Transaction Log</span>
                <IndianRupee size={8} className="text-slate-400" />
             </div>
             
             <div className="max-h-[260px] overflow-y-auto px-1 py-1 space-y-1 scrollbar-hide">
                {historyData && historyData.length > 0 ? (
                  historyData.map((item, idx) => (
                    <div key={idx} className="bg-white p-2 rounded-xl shadow-sm border border-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-7 h-7 bg-slate-50 rounded-lg flex items-center justify-center text-[9px] font-black text-slate-400 flex-shrink-0">
                          {idx + 1}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-black text-slate-900 leading-none truncate uppercase">Level {item.level}</p>
                          <div className="flex items-center gap-1 text-slate-400 mt-0.5">
                             <Calendar size={7} />
                             <p className="text-[8px] font-bold">
                                {item.date ? new Date(item.date).toLocaleDateString('en-GB') : 'N/A'}
                             </p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-[11px] font-black text-green-600 leading-none">+₹{item.income}</p>
                        <p className="text-[7px] font-bold text-red-400 uppercase mt-0.5">Fee: ₹{item.adminCharge}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-10 text-center flex flex-col items-center">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">No History Found</p>
                  </div>
                )}
             </div>
          </div>

          {/* Footer */}
          <div className="mt-3 text-center border-t border-slate-50 pt-2">
             <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em]">Secure Transaction Ledger</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default HistoryModal;