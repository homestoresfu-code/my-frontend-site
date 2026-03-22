import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, User, Phone, Loader2, Sparkles } from "lucide-react";

const API_BASE_URL = "https://home-store.in/api";
// 🔥 UPDATED: Ab folder path direct domain ke baad user-image hai
const IMAGE_BASE_URL = "https://home-store.in/user-image/";

export default function UpdateProfileModal({ isOpen, onClose, onProfileUpdated }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const fetchUser = async () => {
      try {
        setFetching(true);
        const authData = JSON.parse(localStorage.getItem("auth") || "{}");
        const token = authData?.token;
        if (!token) {
          toast.error("Session expired.");
          onClose();
          return;
        }

        const res = await axios.get(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setFullName(res.data.fullName || "");
        setPhone(res.data.phone || "");
        
        // ✅ IMAGE LOGIC: Dashboard ki tarah yahan bhi sync rakha hai
        const imgName = res.data.image || (res.data.userId ? `${res.data.userId}.jpg` : null);
        setPreview(
          imgName ? `${IMAGE_BASE_URL}${imgName}?t=${new Date().getTime()}` : null
        );
      } catch (err) {
        toast.error("Failed to load profile");
        onClose();
      } finally {
        setFetching(false);
      }
    };

    fetchUser();
  }, [isOpen, onClose]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image size should be less than 2MB");
        return;
      }
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const authData = JSON.parse(localStorage.getItem("auth") || "{}");
      const token = authData?.token;
      
      const formData = new FormData();
      if (fullName) formData.append("fullName", fullName);
      if (phone) formData.append("phone", phone);
      if (imageFile) formData.append("image", imageFile);

      const res = await axios.put(`${API_BASE_URL}/auth/update`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(res.data.message || "Profile Updated!");
      if (onProfileUpdated) onProfileUpdated();
      setTimeout(onClose, 1000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <Toaster position="top-center" />
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white border border-white rounded-[32px] shadow-2xl max-w-[360px] w-full relative overflow-hidden flex flex-col p-6 max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <button onClick={onClose} className="absolute top-5 right-5 p-1.5 bg-slate-100 text-slate-400 rounded-full z-10">
            <X size={16} />
          </button>

          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mx-auto mb-2 shadow-inner">
              <Sparkles size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Edit <span className="text-amber-600">Profile</span>
            </h2>
          </div>

          {fetching ? (
            <div className="py-20 flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              <p className="text-[9px] font-black text-slate-400 uppercase">Fetching Details...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 overflow-y-auto scrollbar-hide">
              {/* Profile Image Upload */}
              <div className="flex flex-col items-center">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden bg-slate-100">
                    {preview ? (
                      <img 
                        src={preview} 
                        alt="Profile" 
                        className="w-full h-full object-cover" 
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=User'; }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">
                        <User size={40} />
                      </div>
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-slate-900 text-white p-2 rounded-full cursor-pointer shadow-lg hover:bg-amber-600 transition-colors border-2 border-white">
                    <Camera size={14} />
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </label>
                </div>
                <p className="text-[9px] font-black text-slate-400 uppercase mt-3 tracking-widest">Profile Picture</p>
              </div>

              {/* Input Fields */}
              <div className="space-y-4">
                <div className="relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-4 mb-1 block tracking-widest">Full Name</label>
                  <div className="flex items-center bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 focus-within:border-amber-200 transition-all">
                    <User size={16} className="text-slate-300 mr-3" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="bg-transparent w-full text-xs font-bold text-slate-700 outline-none"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-4 mb-1 block tracking-widest">Mobile Number</label>
                  <div className="flex items-center bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 focus-within:border-amber-200 transition-all">
                    <Phone size={16} className="text-slate-300 mr-3" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-transparent w-full text-xs font-bold text-slate-700 outline-none"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                type="submit"
                className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl shadow-slate-200 uppercase text-[11px] tracking-[0.2em] flex items-center justify-center gap-2 mt-2 disabled:bg-slate-400"
              >
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save Changes</span>
                )}
              </motion.button>
            </form>
          )}

          <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em] text-center mt-6">Secure Profile Management</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}