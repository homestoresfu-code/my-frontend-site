import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserCheck, FaUserTimes, FaClock, FaIdBadge, FaPhone, FaArrowDown } from 'react-icons/fa';

const API_BASE_URL = "https://home-store.in/api";

const toastStyle = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  color: '#0f172a',
  borderRadius: '16px',
  fontWeight: '600',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
};

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export default function ActivationRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(10);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/admin/activation-requests`); 
      setRequests(res.data);
    } catch (err) {
      toast.error("Failed to fetch requests", { style: toastStyle });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + 10);
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`${API_BASE_URL}/admin/activation-requests/${id}/approve`);
      toast.success("User activated ✅", { style: toastStyle });
      fetchRequests(); 
    } catch (err) {
      toast.error("Approval failed", { style: toastStyle });
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`${API_BASE_URL}/admin/activation-requests/${id}/reject`);
      toast.error("Request rejected ❌", { style: toastStyle });
      fetchRequests(); 
    } catch (err) {
      toast.error("Rejection failed", { style: toastStyle });
    }
  };

  if (loading && requests.length === 0) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-xl border border-slate-50 overflow-hidden">
      <Toaster position="top-right" />
      
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
          <FaClock className="text-xl" />
        </div>
        <div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Pending Activations</h2>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Action Required: {requests.length}</p>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">No pending requests found</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-3xl border border-slate-100">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-black">
                <tr>
                  <th className="px-6 py-4 text-left">User Details</th>
                  <th className="px-6 py-4 text-left">Contact & UPI</th>
                  <th className="px-6 py-4 text-left">Payment Date</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <AnimatePresence>
                  {requests.slice(0, visibleCount).map((req) => (
                    <motion.tr 
                      key={req._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black">
                            {req.userId?.slice(-2) || '??'}
                          </div>
                          <div>
                            <p className="font-black text-slate-800 uppercase text-xs">{req.fullName}</p>
                            <p className="text-[10px] font-bold text-slate-400">UID: {req.userId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="flex items-center gap-1.5 text-slate-600 font-bold text-xs">
                            <FaPhone className="text-[10px] text-slate-400" /> {req.phone}
                          </p>
                          <p className="flex items-center gap-1.5 text-slate-400 font-medium text-xs">
                            <FaIdBadge className="text-[10px]" /> {req.upiId || 'N/A'}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-slate-600 uppercase">
                          {formatDate(req.paymentDate)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleApprove(req._id)}
                            className="p-2.5 bg-green-100 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm"
                            title="Approve"
                          >
                            <FaUserCheck />
                          </button>
                          <button
                            onClick={() => handleReject(req._id)}
                            className="p-2.5 bg-red-100 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                            title="Reject"
                          >
                            <FaUserTimes />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {visibleCount < requests.length && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleLoadMore}
                className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-600 transition-all shadow-xl active:scale-95"
              >
                Load More Requests
                <FaArrowDown className="group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}