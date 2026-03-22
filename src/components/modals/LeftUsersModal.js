import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { X, Users, UserCheck, ShieldCheck, Phone, Hash } from "lucide-react";

const API_BASE_URL = "https://home-store.in/api";

const LeftUsersModal = ({ open, onClose, userId }) => {
  const [leftUsers, setLeftUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeftUsers = useCallback(async () => {
    setLoading(true);
    const storedAuth = JSON.parse(localStorage.getItem("auth"));
    const token = storedAuth?.token;

    if (!token) {
        toast.error("Session expired. Please login again.");
        onClose();
        return;
    }

    const config = { headers: { 'Authorization': `Bearer ${token}` } };

    try {
      const res = await axios.get(`${API_BASE_URL}/tree/downline/left-users/${userId}`, config);
      setLeftUsers(res.data.users || []);
    } catch (error) {
        const errorMessage = error.response?.data?.message || "Failed to fetch left users";
        toast.error(errorMessage);
        setLeftUsers([]);
    } finally {
        setLoading(false);
    }
  }, [userId, onClose]);

  useEffect(() => {
    if (open) fetchLeftUsers();
  }, [open, fetchLeftUsers]);

  if (!open) return null;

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
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white border border-white rounded-[32px] shadow-2xl max-w-[350px] w-full relative overflow-hidden flex flex-col p-5"
          onClick={(e) => e.stopPropagation()} 
        >
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-1.5 bg-slate-100 text-slate-400 rounded-full z-10"
          >
            <X size={16} />
          </button>

          {/* Header */}
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-2 shadow-inner">
              <Users size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Left <span className="text-red-600">Downline</span>
            </h2>
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Direct & Indirect Network</p>
          </div>

          {/* Stats Card - Counter Style */}
          <div className="bg-slate-900 rounded-[22px] p-4 text-white mb-4 shadow-lg relative overflow-hidden">
             <div className="absolute right-[-10px] top-[-10px] opacity-10">
                <ShieldCheck size={80} />
             </div>
             <p className="text-[8px] font-black uppercase tracking-[0.2em] text-red-400 mb-1">Total Team Size</p>
             <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black tracking-tight">{leftUsers.length}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Members</span>
             </div>
          </div>

          {/* Users List Container */}
          <div className="bg-slate-50 rounded-[24px] p-1.5 border border-slate-100">
             <div className="px-3 py-2 border-b border-slate-100 flex justify-between items-center">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Members</span>
                <UserCheck size={10} className="text-slate-400" />
             </div>
             
             <div className="max-h-[280px] overflow-y-auto px-1 py-1 space-y-2 scrollbar-hide">
                {loading ? (
                  <div className="py-10 text-center flex flex-col items-center">
                    <div className="w-6 h-6 border-2 border-red-500 border-t-transparent rounded-full animate-spin mb-2" />
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Scanning Network...</p>
                  </div>
                ) : leftUsers.length > 0 ? (
                  leftUsers.map((user, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white p-3 rounded-xl shadow-sm border border-slate-50 flex flex-col gap-1.5"
                    >
                      <div className="flex justify-between items-start">
                        <div className="min-w-0">
                          <p className="text-[11px] font-black text-slate-900 leading-none uppercase truncate">{user.fullName}</p>
                          <div className="flex items-center gap-1 mt-1">
                             <Hash size={8} className="text-slate-400" />
                             <p className="text-[9px] font-bold text-slate-400">{user.userId}</p>
                          </div>
                        </div>
                        <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase ${user.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 pt-1 border-t border-slate-50">
                        <div className="flex items-center gap-1">
                          <Phone size={8} className="text-slate-400" />
                          <p className="text-[9px] font-bold text-slate-600">{user.phone}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-10 text-center">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">No Left Network Found</p>
                  </div>
                )}
             </div>
          </div>

          {/* Footer */}
          <div className="mt-4 text-center">
             <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em]">Home-Store Tree Management</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LeftUsersModal;