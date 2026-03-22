import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { X, Users, Phone, ShieldCheck, ShieldX, Loader2, ArrowRightCircle } from "lucide-react";

const API_BASE_URL = "https://home-store.in/api";

const RightUsersModal = ({ open, onClose, userId }) => {
  const [rightUsers, setRightUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRightUsers = useCallback(async () => {
    setLoading(true);
    const storedAuth = JSON.parse(localStorage.getItem("auth"));
    const token = storedAuth?.token;

    if (!token) {
      toast.error("Auth session expired.");
      onClose();
      return;
    }

    const config = { headers: { Authorization: `Bearer ${token}` } };

    try {
      const res = await axios.get(`${API_BASE_URL}/tree/downline/right-users/${userId}`, config);
      setRightUsers(res.data.users || []);
    } catch (error) {
      toast.error("Failed to load right downline");
      setRightUsers([]);
    } finally {
      setLoading(false);
    }
  }, [userId, onClose]);

  useEffect(() => {
    if (open) fetchRightUsers();
  }, [open, fetchRightUsers]);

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
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mx-auto mb-2 shadow-inner">
              <ArrowRightCircle size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Right <span className="text-orange-600">Downline</span>
            </h2>
          </div>

          <div className="overflow-y-auto scrollbar-hide flex-1 pr-1">
            {/* Summary Count Card */}
            <div className="bg-slate-900 rounded-[24px] p-5 text-white mb-4 shadow-xl relative overflow-hidden flex items-center justify-between">
               <div className="relative z-10">
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Network Strength</p>
                  <h3 className="text-2xl font-black">{rightUsers.length} <span className="text-xs text-orange-400 uppercase tracking-tighter">Members</span></h3>
               </div>
               <Users size={60} className="absolute -right-2 -bottom-2 opacity-10 text-white" />
            </div>

            {/* User List */}
            <div className="flex-1 flex flex-col min-h-0">
               <div className="flex justify-between items-center px-2 mb-2">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Member Directory</span>
               </div>

               {loading ? (
                  <div className="py-20 flex flex-col items-center gap-3">
                     <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
                     <p className="text-[9px] font-black text-slate-400 uppercase">Synchronizing...</p>
                  </div>
               ) : rightUsers.length === 0 ? (
                  <div className="bg-slate-50 rounded-[24px] p-10 text-center border border-dashed border-slate-200">
                     <p className="text-[10px] font-bold text-slate-400 uppercase">No users found on the right</p>
                  </div>
               ) : (
                  <div className="space-y-3 pb-2">
                     {rightUsers.map((user, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.03 }}
                          className="bg-white border border-slate-100 p-3 rounded-2xl shadow-sm hover:border-orange-100 transition-all active:scale-[0.98]"
                        >
                           <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                 <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center text-[10px] font-black text-orange-600">
                                    {index + 1}
                                 </div>
                                 <div>
                                    <p className="text-[11px] font-black text-slate-800 uppercase leading-none">{user.fullName}</p>
                                    <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase">ID: {user.userId}</p>
                                 </div>
                              </div>
                              {user.isActive ? (
                                 <div className="bg-green-50 text-green-600 px-2 py-1 rounded-lg flex items-center gap-1">
                                    <ShieldCheck size={10} />
                                    <span className="text-[8px] font-black uppercase">Active</span>
                                 </div>
                              ) : (
                                 <div className="bg-red-50 text-red-400 px-2 py-1 rounded-lg flex items-center gap-1">
                                    <ShieldX size={10} />
                                    <span className="text-[8px] font-black uppercase">Inactive</span>
                                 </div>
                              )}
                           </div>
                           
                           <div className="flex items-center gap-3 mt-2 pt-2 border-t border-slate-50">
                              <div className="flex items-center gap-1">
                                 <Phone size={10} className="text-slate-300" />
                                 <span className="text-[9px] font-bold text-slate-500">{user.phone}</span>
                              </div>
                           </div>
                        </motion.div>
                     ))}
                  </div>
               )}
            </div>
          </div>

          <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em] text-center mt-4">Home-Store Network Management</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RightUsersModal;