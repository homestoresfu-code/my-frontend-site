import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";
import { Copy, X, Users, Gift, Loader2, ArrowUpRight, UserCheck } from "lucide-react";

const API_BASE_URL = "https://home-store.in/api";

const ReferralBonusModal = ({ open, userId, onClose }) => {
  const [referralUsers, setReferralUsers] = useState([]);
  const [totalEarned, setTotalEarned] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(userId);
      toast.success("Code copied!", {
        style: { borderRadius: '10px', background: '#333', color: '#fff', fontSize: '12px' }
      });
    } catch (err) {
      toast.error("Failed to copy.");
    }
  };

  useEffect(() => {
    if (!open) return;
    const fetchReferralUsers = async () => {
      try {
        setLoading(true);
        const storedAuth = JSON.parse(localStorage.getItem("auth"));
        const token = storedAuth?.token;
        if (!token) { onClose(); return; }

        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get(`${API_BASE_URL}/referral-bonus-users`, config);

        setReferralUsers(res.data.users || []);
        setTotalEarned(res.data.totalEarned || 0);
        setMessage(res.data.message || "");
      } catch (err) {
        toast.error("Network Error");
      } finally {
        setLoading(false);
      }
    };
    fetchReferralUsers();
  }, [open, onClose]);

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3"
        onClick={onClose}
      >
        <Toaster position="top-center" />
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
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-2 shadow-inner">
              <Gift size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Referral <span className="text-indigo-600">Rewards</span>
            </h2>
          </div>

          <div className="overflow-y-auto scrollbar-hide flex-1 pr-1">
            {/* Share Code Card */}
            <div className="bg-indigo-600 rounded-[24px] p-4 text-white mb-4 shadow-xl relative overflow-hidden">
               <p className="text-[8px] font-black uppercase tracking-widest text-indigo-200 mb-1">Your Unique Code</p>
               <div className="flex justify-between items-center relative z-10">
                  <h3 className="text-xl font-black tracking-wider">{userId}</h3>
                  <button 
                    onClick={copyReferralCode}
                    className="bg-white/20 hover:bg-white/30 p-2 rounded-xl backdrop-blur-md transition-all active:scale-90"
                  >
                    <Copy size={18} />
                  </button>
               </div>
               <Users size={80} className="absolute -right-4 -bottom-4 opacity-10 text-white" />
            </div>

            {/* Total Earnings Summary */}
            <div className="bg-slate-900 rounded-[24px] p-4 text-white mb-4 shadow-lg flex items-center justify-between">
                <div>
                   <p className="text-[8px] font-black uppercase tracking-widest text-slate-400">Total Earnings</p>
                   <p className="text-2xl font-black text-green-400">₹{totalEarned.toLocaleString()}</p>
                </div>
                <div className="bg-green-500/10 p-2 rounded-full">
                   <ArrowUpRight size={20} className="text-green-400" />
                </div>
            </div>

            {/* Message if any */}
            {message && (
              <p className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-tighter mb-4 italic">"{message}"</p>
            )}

            {/* Referrals List Section */}
            <div className="flex-1 flex flex-col min-h-0">
               <div className="flex justify-between items-center px-2 mb-2">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Referrals</span>
                  <UserCheck size={10} className="text-slate-300" />
               </div>

               {loading ? (
                  <div className="py-10 flex flex-col items-center gap-2">
                     <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
                     <p className="text-[9px] font-black text-slate-400 uppercase">Loading Data...</p>
                  </div>
               ) : referralUsers.length === 0 ? (
                  <div className="bg-slate-50 rounded-2xl p-8 text-center border border-dashed border-slate-200">
                     <p className="text-[10px] font-bold text-slate-400 uppercase">No active referrals yet</p>
                  </div>
               ) : (
                  <div className="space-y-2">
                     {referralUsers.map((user, index) => (
                        <div key={index} className="bg-white border border-slate-100 p-3 rounded-2xl flex items-center justify-between shadow-sm hover:border-indigo-100 transition-colors">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center text-[10px] font-black text-slate-400">
                                 {index + 1}
                              </div>
                              <div>
                                 <p className="text-[10px] font-black text-slate-800 uppercase leading-none">{user.fullName}</p>
                                 <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">ID: {user.userId}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-[10px] font-black text-green-600">+ ₹{user.bonus}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               )}
            </div>
          </div>

          <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em] text-center mt-4">Home-Store Affiliate Program</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ReferralBonusModal;