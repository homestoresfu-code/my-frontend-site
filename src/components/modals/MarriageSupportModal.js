import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { X, Heart, ShieldAlert, Calendar, Info, Send } from "lucide-react";

const MarriageSupportModal = ({ open, onClose, user }) => {
  const [requestType, setRequestType] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // --- LOGIC (UNTOUCHED) ---
  const userLevel = user?.level || 0;
  const userStartDate = user?.activationDate 
    ? new Date(user.activationDate) 
    : user?.createdAt ? new Date(user.createdAt) : null;
  
  const twoYearsInDays = 365 * 2;
  const daysSinceStart = userStartDate 
    ? (new Date() - userStartDate) / (1000 * 60 * 60 * 24) 
    : 0;
    
  const isTwoYearsCompleted = daysSinceStart >= twoYearsInDays;
  const isEligibleForMarriage = userLevel >= 7 && isTwoYearsCompleted;
  const isEligibleForEmergency = isTwoYearsCompleted;
  
  const isSubmitDisabled = 
    (requestType === 'Marriage' && !isEligibleForMarriage) ||
    (requestType === 'Emergency Medical' && !isEligibleForEmergency) ||
    !requestType || !message || loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log("Submitting...", { requestType, message, userId: user.userId });
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Request submitted successfully.");
      onClose();
    } catch (error) {
      toast.error("Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
          className="bg-white border border-white rounded-[32px] shadow-2xl max-w-[360px] w-full relative overflow-hidden flex flex-col p-5 max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 bg-slate-100 text-slate-400 rounded-full z-10">
            <X size={16} />
          </button>

          {/* Header */}
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-2 shadow-inner">
              <Heart size={24} strokeWidth={2.5} fill="currentColor" className="opacity-80" />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Marriage <span className="text-red-500">& Support</span>
            </h2>
          </div>

          <div className="overflow-y-auto scrollbar-hide flex-1 pr-1">
            {/* Status Check Card */}
            <div className="bg-slate-900 rounded-[24px] p-4 text-white mb-4 shadow-xl relative overflow-hidden">
               <div className="flex justify-between items-start relative z-10">
                  <div className="space-y-2">
                     <div>
                        <p className="text-[7px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Activation Date</p>
                        <p className="text-[10px] font-bold text-red-400">{userStartDate ? userStartDate.toLocaleDateString('en-GB') : 'N/A'}</p>
                     </div>
                     <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${isTwoYearsCompleted ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></span>
                        <p className="text-[9px] font-black uppercase tracking-tight">2 Years Term: {isTwoYearsCompleted ? 'PASSED' : 'PENDING'}</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-[7px] font-black uppercase tracking-widest text-slate-400 mb-0.5">Current Level</p>
                     <p className="text-xl font-black text-white">{userLevel}</p>
                  </div>
               </div>
               <ShieldAlert size={70} className="absolute -right-4 -bottom-4 opacity-10 text-white" />
            </div>

            {/* Terms Summary - Compact */}
            <div className="bg-blue-50/50 rounded-[22px] p-3 border border-blue-100 mb-4">
              <div className="flex items-center gap-1.5 mb-2">
                <Info size={12} className="text-blue-600" />
                <span className="text-[9px] font-black uppercase text-blue-800">Key Benefits</span>
              </div>
              <ul className="space-y-1.5">
                <li className="flex items-start gap-2 text-[9px] font-bold text-slate-600">
                  <span className="text-blue-500">•</span> Amount: ₹1.0L to ₹5.0L Support
                </li>
                <li className="flex items-start gap-2 text-[9px] font-bold text-slate-600">
                  <span className="text-blue-500">•</span> Door-step Verification required
                </li>
              </ul>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 px-1">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-1 block">Request Type</label>
                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  required
                >
                  <option value="">-- Choose Category --</option>
                  <option value="Marriage" disabled={!isEligibleForMarriage}>Marriage Support {!isEligibleForMarriage && '🔒'}</option>
                  <option value="Emergency Medical" disabled={!isEligibleForEmergency}>Emergency Medical {!isEligibleForEmergency && '🔒'}</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-1 block">Description</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-3 text-xs font-bold text-slate-700 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  placeholder="Explain your situation here..."
                  required
                ></textarea>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitDisabled}
                whileTap={{ scale: isSubmitDisabled ? 1 : 0.95 }}
                className={`w-full py-3.5 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                  isSubmitDisabled ? 'bg-slate-100 text-slate-300' : 'bg-red-500 text-white shadow-lg shadow-red-200 hover:bg-red-600'
                }`}
              >
                {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={14} /> Submit Request</>}
              </motion.button>
            </form>
          </div>

          <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em] text-center mt-4">Home-Store Welfare Fund</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MarriageSupportModal;