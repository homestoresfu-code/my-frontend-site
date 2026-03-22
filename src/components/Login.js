import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";
import { Mail, Lock, ArrowLeft, Eye, EyeOff, Zap, ShieldCheck, User } from "lucide-react"; 

// UI Components & Assets
import { Button } from "./ui/button"; 
import { Input } from "./ui/input"; 
import { Label } from "./ui/label"; 
import homeStoreLogo from "../assets/logo.png"; 

const API_BASE_URL = "https://home-store.in/api"; 

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ userId: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.userId || !formData.password) {
      toast.error("Please enter both User ID and Password");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        userId: formData.userId,
        password: formData.password,
      });
      const { token, user } = response.data;
      if (token && user) {
        localStorage.setItem("auth", JSON.stringify({ token, user }));
        toast.success("Welcome back! 🎉");
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-0 md:p-4 relative bg-[#FAFBFC] font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden">
      <Toaster position="top-center" />

      {/* --- MINIMALIST BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-5%] right-[-5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-green-50 rounded-full blur-[80px] md:blur-[120px] opacity-60" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-blue-50 rounded-full blur-[80px] md:blur-[100px] opacity-60" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[420px] relative z-10 px-4 md:px-0"
      >
        {/* Back Button - Responsive Margin */}
        <button 
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-slate-500 hover:text-green-600 transition-all font-black text-[11px] uppercase tracking-widest mb-6 md:mb-8 ml-2"
        >
          <ArrowLeft size={16} />
          Back to Store
        </button>

        {/* --- LOGIN CARD: Responsive Rounding & Padding --- */}
        <div className="bg-white rounded-[30px] md:rounded-[40px] p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100/50 backdrop-blur-sm">
          
          {/* Header - Scaled for Mobile */}
          <div className="text-center mb-8 md:mb-10">
            <div className="inline-block p-3 md:p-4 bg-slate-50 rounded-2xl md:rounded-3xl mb-4 md:mb-6 shadow-inner">
              <img src={homeStoreLogo} alt="Logo" className="h-8 md:h-10 w-auto" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight uppercase">
              Welcome <span className="text-green-600">Back</span>
            </h2>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Secure Login Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            {/* User ID / Mobile */}
            <div className="space-y-1.5">
              <Label className="ml-1 text-[10px] font-black text-slate-500 uppercase tracking-widest">User ID</Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
                  <User size={18} strokeWidth={2.5} />
                </div>
                <Input
                  name="userId"
                  placeholder="Enter ID"
                  value={formData.userId}
                  onChange={handleChange}
                  className="h-12 md:h-14 pl-12 bg-slate-50 border-transparent focus:border-green-500/20 focus:bg-white rounded-xl md:rounded-2xl font-bold transition-all text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label className="ml-1 text-[10px] font-black text-slate-500 uppercase tracking-widest">Password</Label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
                  <Lock size={18} strokeWidth={2.5} />
                </div>
                <Input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="h-12 md:h-14 pl-12 pr-12 bg-slate-50 border-transparent focus:border-green-500/20 focus:bg-white rounded-xl md:rounded-2xl font-bold transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 p-1"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end px-1">
               <Link to="/forgot-password" size="sm" className="text-[10px] font-black text-green-600 hover:text-green-700 uppercase transition-colors">
                  Forgot Password?
               </Link>
            </div>

            {/* Submit Button - Taller for Easy Tapping on Mobile */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 md:h-14 bg-slate-900 hover:bg-green-600 text-white rounded-xl md:rounded-2xl font-black uppercase tracking-widest shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-3 mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <Zap size={16} className="fill-current" /></>
              )}
            </Button>
          </form>

          {/* Bottom Branding */}
          <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-slate-50 text-center">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight mb-4">
              New Here?{" "}
              <Link to="/signup" className="text-green-600 font-black hover:underline underline-offset-4">
                Create Account
              </Link>
            </p>
            <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-slate-400">
               <ShieldCheck size={12} className="text-green-600" />
               <span className="text-[8px] font-black uppercase tracking-widest">Encrypted</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;