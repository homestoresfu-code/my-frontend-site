import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";
import { CheckCircle, XCircle, ArrowLeft, KeyRound, Phone, User, ShieldCheck, Zap } from "lucide-react";

// UI Components (Using same style as Login)
import { Button } from "./ui/button"; 
import { Input } from "./ui/input"; 
import { Label } from "./ui/label"; 
import homeStoreLogo from "../assets/logo.png"; 

const API_BASE_URL = "https://home-store.in/api";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isUserVerified, setIsUserVerified] = useState(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerification = async (e) => {
    e.preventDefault();
    if (!userId && !phoneNumber) {
      toast.error("Please enter either User ID or Phone Number.");
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/verify-user`, {
        userId,
        phoneNumber,
      });
      if (response.data.isValid) {
        setIsUserVerified(true);
        setShowPasswordFields(true);
        toast.success("User verified! Reset your password.");
      } else {
        setIsUserVerified(false);
        toast.error("User not found.");
      }
    } catch (error) {
      setIsUserVerified(false);
      toast.error(error.response?.data?.message || "Verification failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
        userId,
        phoneNumber,
        newPassword: password,
      });
      toast.success(response.data.message || "Password updated!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Reset failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative bg-[#FAFBFC] font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden">
      <Toaster position="top-center" />

      {/* Subtle Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[450px] h-[450px] bg-yellow-50 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[400px] h-[400px] bg-green-50 rounded-full blur-[100px] opacity-60" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[420px] relative z-10"
      >
        {/* Back Button */}
        <button 
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 text-slate-400 hover:text-green-600 transition-all font-bold text-[10px] uppercase tracking-[0.2em] mb-8 ml-2 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Login
        </button>

        <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100/50 backdrop-blur-sm">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-block p-4 bg-slate-50 rounded-3xl mb-6 shadow-inner">
               <KeyRound className="text-slate-800" size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
              Reset <span className="text-green-600">Access</span>
            </h2>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">Recovery Module</p>
          </div>

          <AnimatePresence mode="wait">
            {!showPasswordFields ? (
              <motion.form 
                key="verify"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleVerification} 
                className="space-y-5"
              >
                {/* User ID Input */}
                <div className="space-y-2">
                  <Label className="ml-1 text-[9px] font-black text-slate-400 uppercase tracking-widest">User Identity</Label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-slate-50 rounded-lg group-focus-within:bg-green-50 transition-colors">
                      <User className="text-slate-400 group-focus-within:text-green-600 transition-colors" size={16} />
                    </div>
                    <Input
                      type="text"
                      value={userId}
                      onChange={(e) => { setUserId(e.target.value); setIsUserVerified(null); }}
                      placeholder="Enter User ID"
                      className="h-14 pl-14 bg-slate-50/50 border-transparent focus:bg-white focus:border-green-500/30 rounded-2xl font-bold transition-all"
                    />
                    {isUserVerified === true && <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />}
                    {isUserVerified === false && <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500" size={20} />}
                  </div>
                </div>

                {/* Phone Input */}
                <div className="space-y-2">
                  <Label className="ml-1 text-[9px] font-black text-slate-400 uppercase tracking-widest">Phone Number</Label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 bg-slate-50 rounded-lg group-focus-within:bg-green-50 transition-colors">
                      <Phone className="text-slate-400 group-focus-within:text-green-600 transition-colors" size={16} />
                    </div>
                    <Input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => { setPhoneNumber(e.target.value); setIsUserVerified(null); }}
                      placeholder="Registered Phone"
                      className="h-14 pl-14 bg-slate-50/50 border-transparent focus:bg-white focus:border-green-500/30 rounded-2xl font-bold transition-all"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading || (!userId && !phoneNumber)}
                  className="w-full h-15 bg-slate-900 hover:bg-green-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all active:scale-95"
                >
                  {isLoading ? "Verifying..." : "Verify Identity"}
                </Button>
              </motion.form>
            ) : (
              <motion.form 
                key="reset"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handlePasswordReset} 
                className="space-y-5"
              >
                <div className="space-y-2">
                  <Label className="ml-1 text-[9px] font-black text-slate-400 uppercase tracking-widest">New Secret Key</Label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-14 px-6 bg-slate-50/50 border-transparent focus:bg-white focus:border-green-500/30 rounded-2xl font-bold transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="ml-1 text-[9px] font-black text-slate-400 uppercase tracking-widest">Confirm Key</Label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-14 px-6 bg-slate-50/50 border-transparent focus:bg-white focus:border-green-500/30 rounded-2xl font-bold transition-all"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading || password !== confirmPassword}
                  className="w-full h-15 bg-green-600 hover:bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  {isLoading ? "Updating..." : <>Update Password <Zap size={16} fill="currentColor" /></>}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Footer */}
          <div className="mt-10 pt-8 border-t border-slate-50 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-4">
              Remembered your key?{" "}
              <Link to="/login" className="text-green-600 hover:underline decoration-2 underline-offset-4 transition-all">
                Login here
              </Link>
            </p>
            <div className="flex items-center justify-center gap-1.5 text-slate-300">
               <ShieldCheck size={12} />
               <span className="text-[8px] font-black uppercase tracking-[0.2em]">Secure Recovery Protocol</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;