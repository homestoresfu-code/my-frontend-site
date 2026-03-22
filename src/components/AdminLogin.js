import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast, Toaster } from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Sparkles, ShieldCheck } from "lucide-react"; 
import { motion } from "framer-motion";

const AdminLogin = () => {
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!adminId || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("https://home-store.in/api/admin/login", {
        adminId,
        password,
      });

      if (res.data.success) {
        toast.success("Login Successful 🎉");
        localStorage.setItem("adminToken", res.data.token);
        navigate("/admin");
      } else {
        toast.error(res.data.message || "Login failed");
      }
    } catch (error) {
      console.error(error);
      if (error.response && error.response.status === 404) {
        toast.error("Admin Login API not found.");
      } else {
        toast.error("Invalid credentials or server error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative bg-[#F7F9FC] font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden">
      <Toaster position="top-center" />

      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-green-100/50 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        {/* Back to Site */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-green-600 font-bold text-xs uppercase tracking-widest mb-8 transition-colors group">
          <div className="p-2 bg-white rounded-full shadow-sm group-hover:bg-green-50 transition-colors">
            <ArrowLeft size={16} />
          </div>
          Back to Website
        </Link>

        {/* Login Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-white shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] rounded-[40px] p-8 md:p-12 relative overflow-hidden">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-slate-200">
              <ShieldCheck className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">
              Admin <span className="text-green-600">Portal</span>
            </h1>
            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em] mt-2">
              Management Access Only
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Admin ID */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Admin ID</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500/20 focus:bg-white transition-all text-slate-900 font-bold placeholder:text-slate-300"
                  placeholder="Enter ID"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500/20 focus:bg-white transition-all text-slate-900 font-bold placeholder:text-slate-300"
                  placeholder="••••••••"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-16 bg-slate-900 hover:bg-green-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-slate-200 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-3 mt-4"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>Secure Login <ArrowLeft size={20} className="rotate-180" /></>
              )}
            </button>
          </form>

          {/* Footer Info */}
          <div className="mt-10 pt-8 border-t border-slate-50 text-center">
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-tight">
              Authorized personnel only. All access is logged.
            </p>
          </div>
        </div>
        
        {/* Help Link */}
        <p className="text-center mt-8">
          <Link to="/" className="text-slate-400 hover:text-green-600 font-black text-[10px] uppercase tracking-[0.3em] transition-colors">
            System Help Desk <Sparkles className="inline w-3 h-3 ml-1" />
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default AdminLogin;