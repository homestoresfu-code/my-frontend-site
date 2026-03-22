import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { X, Calendar, User, Phone, CreditCard, ShieldCheck, Clock } from "lucide-react";

const API_BASE_URL = "https://home-store.in/api";

const AccountActivationModal = ({ open, onClose, userId, fullName, phone, upiId }) => {
  const [qrCode, setQrCode] = useState(null);
  const [formData, setFormData] = useState({ 
    userId: "", 
    fullName: "", 
    phone: "", 
    upiId: "", 
    paymentDate: "" 
  });
  const [status, setStatus] = useState("inactive");
  const [qrLoading, setQrLoading] = useState(false);

  useEffect(() => {
    if (fullName && phone && userId && upiId) {
      setFormData(prev => ({ ...prev, userId, fullName, phone, upiId }));
    }
  }, [fullName, phone, userId, upiId]);

  useEffect(() => {
    let qrURL;
    if (open && status === "inactive") {
      const fetchQR = async () => {
        setQrLoading(true);
        try {
          const res = await axios.get(`${API_BASE_URL}/admin/qr`, { responseType: "blob" });
          qrURL = URL.createObjectURL(res.data);
          setQrCode(qrURL);
        } catch (err) {
          console.error("QR fetch error:", err);
          setQrCode(null);
        } finally {
          setQrLoading(false);
        }
      };
      fetchQR();
    }
    return () => { if (qrURL) URL.revokeObjectURL(qrURL); };
  }, [open, status]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.userId || !formData.fullName || !formData.phone || !formData.upiId || !formData.paymentDate) {
      toast.error("Please fill all fields!");
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/activation/request`, formData);
      toast.success("Activation request submitted!");
      setStatus("pending");
    } catch (err) {
      toast.error(err.response?.data?.message || "Submission failed");
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/30 backdrop-blur-md flex items-center justify-center p-4 z-[9999]"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white/80 backdrop-blur-2xl border border-white/60 rounded-[40px] p-6 md:p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.1)] max-w-md w-full relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-500 rounded-full transition-all"
          >
            <X size={20} />
          </button>

          {status === "pending" ? (
            <div className="py-10 text-center">
              <div className="w-20 h-20 bg-yellow-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Clock className="text-yellow-600 animate-pulse" size={40} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Request Pending</h2>
              <p className="text-slate-500 text-sm mt-2 font-medium px-6">
                Bhai, aapki activation request review mein hai. Jaldi hi account active ho jayega.
              </p>
              <button onClick={onClose} className="mt-8 px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-widest">Understood</button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
                  Account <span className="text-green-600">Activation</span>
                </h2>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Upgrade your status</p>
              </div>

              {/* QR Section */}
              <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-inner mb-6">
                <div className="flex flex-col items-center">
                  <div className="w-40 h-40 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden mb-3">
                    {qrLoading ? (
                      <div className="animate-spin rounded-full h-8 w-8 border-2 border-green-600 border-t-transparent" />
                    ) : qrCode ? (
                      <img src={qrCode} alt="QR" className="w-full h-full object-contain p-2" />
                    ) : (
                      <span className="text-[10px] font-bold text-slate-400">QR NOT READY</span>
                    )}
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-black text-slate-900">Pay Amount: <span className="text-green-600 text-lg">₹1000</span></span>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1">Scan & Pay using any UPI app</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 gap-3">
                  {/* User ID */}
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      name="userId"
                      value={formData.userId}
                      onChange={handleChange}
                      placeholder="Enter User ID"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl text-xs font-bold text-slate-700 focus:ring-2 focus:ring-green-500/20 outline-none transition-all placeholder:text-slate-400"
                    />
                  </div>

                  {/* UPI ID */}
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      name="upiId"
                      value={formData.upiId}
                      onChange={handleChange}
                      placeholder="Your UPI ID (e.g. user@okaxis)"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl text-xs font-bold text-slate-700 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                    />
                  </div>

                  {/* Payment Date */}
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="date"
                      name="paymentDate"
                      value={formData.paymentDate}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl text-xs font-bold text-slate-700 focus:ring-2 focus:ring-green-500/20 outline-none transition-all appearance-none"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-green-600 text-white font-black py-4 rounded-2xl mt-4 uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <ShieldCheck size={16} /> Submit Activation
                </motion.button>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AccountActivationModal;