import React, { useState, useEffect } from "react"; 
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, X, Calendar, Package, Gift, Loader2 } from "lucide-react"; 
import axios from 'axios'; 

const packageMonths = [1, 2, 3, 4, 5, 6];

const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
        const date = new Date(dateString);
        if (isNaN(date)) return dateString; 
        return date.toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric',
        });
    } catch (e) { return dateString; }
};

const PackageModal = ({ open, onClose, userId }) => {
  const [packageStatus, setPackageStatus] = useState({}); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let timer;
    if (open && userId) {
      const fetchPackageData = async () => {
        setLoading(true);
        setError(null);
        try {
          const API_URL = `https://home-store.in/api/packages/${userId}`; 
          const response = await axios.get(API_URL);
          const data = response.data.packageStatus || response.data;
          setPackageStatus(data); 
        } catch (err) {
          setError("Failed to load status.");
          setPackageStatus({});
        } finally {
          timer = setTimeout(() => setLoading(false), 500); 
        }
      };
      fetchPackageData();
    } else if (!open) {
        setPackageStatus({});
        setLoading(true);
    }
    return () => clearTimeout(timer);
  }, [open, userId]);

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
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-2 shadow-inner">
              <Package size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Package <span className="text-blue-600">Timeline</span>
            </h2>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2">Status for User: {userId}</p>
          </div>

          <div className="overflow-y-auto scrollbar-hide flex-1 px-1">
            {loading ? (
              <div className="py-20 flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fetching data...</p>
              </div>
            ) : error ? (
              <div className="py-20 text-center text-red-500 font-bold text-xs">{error}</div>
            ) : (
              <div className="space-y-3 relative">
                {/* Visual Line connecting months */}
                <div className="absolute left-6 top-5 bottom-5 w-0.5 bg-slate-100 -z-10" />

                {packageMonths.map((month, idx) => {
                  const statusData = packageStatus[String(month)];
                  const isPurchased = statusData?.status === true;
                  const isGift = month === 6;

                  return (
                    <motion.div
                      key={month}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`relative flex items-center gap-4 p-3 rounded-2xl border transition-all ${
                        isGift 
                          ? 'bg-amber-50 border-amber-200' 
                          : isPurchased 
                            ? 'bg-white border-slate-100 shadow-sm' 
                            : 'bg-slate-50 border-slate-100 opacity-80'
                      }`}
                    >
                      {/* Month Indicator Icon */}
                      <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center flex-shrink-0 z-10 ${
                        isGift ? 'bg-amber-500 text-white' : isPurchased ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'
                      }`}>
                        <span className="text-[8px] font-black uppercase leading-none">Mon</span>
                        <span className="text-lg font-black leading-none">{month}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1">
                          <p className={`text-[11px] font-black uppercase tracking-tight ${isGift ? 'text-amber-700' : 'text-slate-800'}`}>
                            {isGift ? "Mega Reward" : `Package ${month}`}
                          </p>
                          {isGift ? (
                            <Gift size={14} className="text-amber-500 animate-bounce" />
                          ) : isPurchased ? (
                            <CheckCircle2 size={14} className="text-green-500" />
                          ) : (
                            <XCircle size={14} className="text-slate-300" />
                          )}
                        </div>
                        
                        <div className="flex items-center gap-1.5">
                          <Calendar size={10} className="text-slate-400" />
                          <p className="text-[9px] font-bold text-slate-500 truncate">
                            {isGift ? "Free after Month 5" : statusData?.date ? formatDate(statusData.date) : "Pending Activation"}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="mt-4 pt-3 border-t border-slate-50 text-center">
             <p className="text-[8px] font-black text-slate-400 uppercase leading-relaxed">
                Buy <span className="text-blue-600">5 Packages</span> to unlock <br/> 
                <span className="text-amber-500">6th Month FREE</span> automatically
             </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PackageModal;