import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, TrendingUp, Calendar, Hash } from "lucide-react";

const CurrentPointsModal = ({ open, onClose, fullName, userId }) => {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totals, setTotals] = useState({ ldp: 0, rdp: 0, sdp: 0, leftPts: 0, rightPts: 0, selfPts: 0 });

  useEffect(() => {
    if (open && userId) {
      setLoading(true);
      axios.get(`https://home-store.in/api/points/${userId}`)
        .then((res) => {
          const points = res.data.points || [];
          setProductData(points);
          const cumulativeTotals = points.reduce((acc, item) => {
            acc.ldp += Number(item.leftDiscountPrice || 0);
            acc.rdp += Number(item.rightDiscountPrice || 0);
            acc.sdp += Number(item.selfDiscountPrice || 0);
            acc.leftPts += Number(item.leftPoint || 0);
            acc.rightPts += Number(item.rightPoint || 0);
            acc.selfPts += Number(item.selfPoint || 0);
            return acc;
          }, { ldp: 0, rdp: 0, sdp: 0, leftPts: 0, rightPts: 0, selfPts: 0 });
          setTotals(cumulativeTotals);
        })
        .catch(() => {
          setProductData([]);
          setTotals({ ldp: 0, rdp: 0, sdp: 0, leftPts: 0, rightPts: 0, selfPts: 0 });
        })
        .finally(() => setLoading(false));
    }
  }, [open, userId]);

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="bg-white border border-white rounded-[35px] shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden relative flex flex-col"
          initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Section */}
          <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-white">
            <div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <Star className="text-green-600 fill-green-600" size={20} />
                Current <span className="text-green-600">Points</span>
              </h2>
              <div className="flex gap-3 mt-1">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{fullName}</span>
                <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">ID: {userId}</span>
              </div>
            </div>
            <button onClick={onClose} className="p-2 bg-slate-50 text-slate-400 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Points Table Section */}
          <div className="flex-1 overflow-auto p-4 md:p-6 scrollbar-hide">
            {loading ? (
              <div className="py-20 text-center flex flex-col items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-green-600 border-t-transparent mb-3" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Loading History...</p>
              </div>
            ) : (
              <div className="min-w-full inline-block align-middle">
                <div className="overflow-hidden border border-slate-100 rounded-2xl">
                  <table className="min-w-full divide-y divide-slate-100">
                    <thead className="bg-slate-50">
                      <tr>
                        {["Product", "LDP", "RDP", "SDP", "Left Pts", "Right Pts", "Self Pts", "Date"].map((head) => (
                          <th key={head} className="px-4 py-3 text-center text-[9px] font-black text-slate-400 uppercase tracking-wider">{head}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-50 text-center">
                      {productData.length > 0 ? (
                        <>
                          {productData.map((product, index) => (
                            <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                              <td className="px-4 py-3 text-[11px] font-bold text-slate-700 truncate max-w-[120px]">{product.productName}</td>
                              <td className="px-4 py-3 text-[11px] font-mono font-bold text-slate-500">{product.leftDiscountPrice}</td>
                              <td className="px-4 py-3 text-[11px] font-mono font-bold text-slate-500">{product.rightDiscountPrice}</td>
                              <td className="px-4 py-3 text-[11px] font-mono font-bold text-slate-500">{product.selfDiscountPrice}</td>
                              <td className="px-4 py-3 text-[11px] font-black text-green-600">{product.leftPoint}</td>
                              <td className="px-4 py-3 text-[11px] font-black text-green-600">{product.rightPoint}</td>
                              <td className="px-4 py-3 text-[11px] font-black text-green-600">{product.selfPoint}</td>
                              <td className="px-4 py-3 text-[11px] font-bold text-slate-400">
                                {product.date ? new Date(product.date).toLocaleDateString('en-GB') : "N/A"}
                              </td>
                            </tr>
                          ))}
                          {/* ✅ Highlighted Total Row */}
                          <tr className="bg-green-600 text-white font-black shadow-lg">
                            <td className="px-4 py-4 text-[10px] uppercase tracking-widest rounded-bl-xl">GRAND TOTAL</td>
                            <td className="px-4 py-4 text-xs font-mono">{totals.ldp}</td>
                            <td className="px-4 py-4 text-xs font-mono">{totals.rdp}</td>
                            <td className="px-4 py-4 text-xs font-mono">{totals.sdp}</td>
                            <td className="px-4 py-4 text-xs">{totals.leftPts}</td>
                            <td className="px-4 py-4 text-xs">{totals.rightPts}</td>
                            <td className="px-4 py-4 text-xs">{totals.selfPts}</td>
                            <td className="px-4 py-4 rounded-br-xl"><TrendingUp size={14} /></td>
                          </tr>
                        </>
                      ) : (
                        <tr>
                          <td colSpan="8" className="py-12 text-slate-400 font-bold text-sm">No points data available.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Footer Action */}
          <div className="p-6 bg-slate-50/50 border-t border-slate-50 text-center">
            <button 
              onClick={onClose}
              className="w-full md:w-48 py-3 bg-slate-900 text-white rounded-[20px] font-black text-[10px] uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-green-600 transition-all"
            >
              Back to Dashboard
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CurrentPointsModal;