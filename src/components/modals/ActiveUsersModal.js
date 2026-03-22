import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { X, Users, UserCheck, Phone, Fingerprint } from "lucide-react";

const API_BASE_URL = "https://home-store.in/api";

const ActiveUsersModal = ({ open, onClose, userId }) => {
  const [activeUsers, setActiveUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchActiveUsers = useCallback(async () => {
    setLoading(true);
    const storedAuth = JSON.parse(localStorage.getItem("auth"));
    const token = storedAuth?.token;

    if (!token) {
      toast.error("Session expired.");
      onClose();
      return;
    }

    try {
      const res = await axios.get(`${API_BASE_URL}/tree/downline/active-users/${userId}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      setActiveUsers(res.data.users); 
    } catch (error) {
        toast.error("Failed to fetch users");
        setActiveUsers([]);
    } finally {
        setLoading(false);
    }
  }, [userId, onClose]);

  useEffect(() => {
    if (open) fetchActiveUsers();
  }, [open, fetchActiveUsers]);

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
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white/90 backdrop-blur-xl border border-white rounded-[32px] p-5 shadow-2xl max-w-sm w-full relative overflow-hidden"
          onClick={(e) => e.stopPropagation()} 
        >
          {/* Compact Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-1.5 bg-slate-100 text-slate-500 rounded-full"
          >
            <X size={18} />
          </button>
          
          {/* Header - Compact */}
          <div className="mb-4">
            <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase leading-none">
              Active <span className="text-green-600">Downline</span>
            </h2>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
              Verified members
            </p>
          </div>

          {loading ? (
            <div className="py-12 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-green-600 border-t-transparent mx-auto mb-2" />
              <p className="text-slate-400 font-bold text-[10px] uppercase">Loading...</p>
            </div>
          ) : (
            <>
              {/* Compact Stats Card */}
              <div className="bg-green-600 rounded-[24px] p-4 text-white shadow-lg mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase opacity-80">Total Active</p>
                  <p className="text-2xl font-black">{activeUsers.length}</p>
                </div>
                <Users size={24} className="opacity-40" />
              </div>

              {activeUsers.length === 0 ? (
                <div className="bg-slate-50 rounded-2xl p-6 text-center border border-dashed border-slate-200">
                  <p className="text-slate-400 font-bold text-xs">No active users.</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar">
                  {activeUsers.map((user, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-white border border-slate-100 p-3.5 rounded-[20px] shadow-sm flex items-center gap-3"
                    >
                      <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0">
                        <UserCheck size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-black text-slate-900 truncate uppercase tracking-tight">
                          {user.fullName || user.name}
                        </h4>
                        <div className="flex gap-3 mt-0.5">
                          <div className="flex items-center gap-1 text-slate-400">
                            <Fingerprint size={10} />
                            <span className="text-[9px] font-black">ID: {user.userId}</span>
                          </div>
                          <div className="flex items-center gap-1 text-slate-400">
                            <Phone size={10} />
                            <span className="text-[9px] font-bold">{user.phone || user.mobile}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          )}

          <div className="mt-4 pt-3 border-t border-slate-100 text-center">
            <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Home-Store Network</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ActiveUsersModal;