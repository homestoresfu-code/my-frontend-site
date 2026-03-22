import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { toast, Toaster } from "react-hot-toast";
import { CheckCircle, XCircle, Loader2, X, User, Phone, Users, Zap, ArrowLeft, ShieldCheck, Sparkles } from "lucide-react"; 

import { Button } from "./ui/button"; 
import { Label } from "./ui/label"; 
import indianStates from "../data/indianStates";
import homeStoreLogo from "../assets/logo.png"; 

const API_BASE_URL = "https://home-store.in/api";

const PrivacyPolicyModal = ({ onClose }) => {
    return (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md"
        >
            <motion.div 
                initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
                className="w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100"
            >
                <div className="flex justify-between items-center p-6 bg-green-50/50 border-b border-slate-100">
                    <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                        <ShieldCheck className="text-green-600" size={22} /> Privacy & Terms
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-red-500">
                        <X size={24} />
                    </button>
                </div>
                <div className="p-8 text-slate-700 space-y-4 text-sm font-semibold leading-relaxed">
                    <p>1. Aapka data MLM structure ke verification ke liye use hoga.</p>
                    <p>2. Sponsor ID aapke upline ko connect karne ke liye mandatory hai.</p>
                    <p>3. KYC details valid Government ID ke hisaab se honi chahiye.</p>
                </div>
                <div className="p-6">
                    <Button onClick={onClose} className="w-full h-14 bg-green-600 hover:bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest transition-all">
                        AGREE & CONTINUE
                    </Button>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    seniorId: "", referralCode: "", fullName: "", phone: "",
    password: "", confirmPassword: "", side: "", dob: "",
    gender: "", state: "", district: "", pincode: "",
  });

  const [consentGiven, setConsentGiven] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false); 
  const [districts, setDistricts] = useState([]);
  const [seniorValid, setSeniorValid] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatSeniorId = (id) => id ? id.toString().padStart(3, "0") : "";

  useEffect(() => {
    const fetchSenior = async () => {
      const id = formData.seniorId.trim();
      if (!id) { setSeniorValid(null); return; }
      try {
        const res = await axios.get(`${API_BASE_URL}/sponsor/check/${formatSeniorId(id)}`);
        setSeniorValid(res.data.exists);
      } catch { setSeniorValid(false); }
    };
    const timeoutId = setTimeout(fetchSenior, 500);
    return () => clearTimeout(timeoutId);
  }, [formData.seniorId]);

  useEffect(() => {
    if (formData.state) {
      setDistricts(indianStates[formData.state] || []);
      setFormData(prev => ({ ...prev, district: "" })); 
    } else {
      setDistricts([]);
    }
  }, [formData.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.state || !formData.district || !formData.seniorId || !formData.side || !formData.password) {
        toast.error("Please fill all required fields!");
        return;
    }

    if (formData.password !== formData.confirmPassword) {
        toast.error("Passwords do not match!");
        return;
    }

    if (!consentGiven) {
        toast.error("Please agree to the Terms & Conditions");
        return;
    }

    setIsSubmitting(true);
    try {
      const submissionData = {
        ...formData,
        seniorId: formatSeniorId(formData.seniorId)
      };

      const res = await axios.post(`${API_BASE_URL}/auth/register`, submissionData);

      if (res.data) {
        const authInfo = {
            token: res.data.token,
            user: res.data.user
        };
        
        // 🌟 SUCCESS LOGIC: LocalStorage set for Dashboard
        localStorage.setItem("auth", JSON.stringify(authInfo));
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("showFirstTimePopup", "true"); 

        const newId = res.data.user?.userId || "Success";
        toast.success(`Registered Successfully! ID: ${newId}`, { duration: 5000 });

        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      }
    } catch (error) {
      console.error("Signup Error Details:", error.response?.data);
      const errorMessage = error.response?.data?.message || "Registration Failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-10 bg-[#f8fafc] relative overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      <Toaster position="top-center" />
      
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-green-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[800px] bg-white/80 backdrop-blur-xl rounded-[3.5rem] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.08)] border border-white relative z-10 overflow-hidden"
      >
        <div className="p-8 md:p-12 pb-0 flex flex-col items-center">
            <div className="w-full flex justify-between items-start mb-6">
                <button type="button" onClick={() => navigate("/login")} className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-widest hover:text-green-600 transition-all">
                   <ArrowLeft size={18} /> Back
                </button>
                <img src={homeStoreLogo} alt="Logo" className="h-10 md:h-12" />
                <div className="w-10" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight text-center">
                New <span className="text-green-600">Partner</span>
            </h2>
            <div className="h-1.5 w-16 bg-green-500 mt-4 rounded-full" />
        </div>

        <form className="p-8 md:p-12 space-y-8" onSubmit={handleRegister}>
          {/* Section 1: Personal Identity */}
          <div className="space-y-5">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-500" /> Personal Identity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Full Name</Label>
                <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={20} />
                    <input name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Enter Full Name" className="w-full h-14 pl-12 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Mobile Number</Label>
                <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={20} />
                    <input type="number" name="phone" value={formData.phone} onChange={handleChange} required placeholder="10 Digit Number" className="w-full h-14 pl-12 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none transition-all" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Network Info */}
          <div className="space-y-5">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-500" /> Network Info
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Sponsor ID</Label>
                <div className="relative group">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600" size={20} />
                    <input name="seniorId" value={formData.seniorId} onChange={handleChange} required placeholder="ID (e.g. 1)" className="w-full h-14 pl-12 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none transition-all" />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {seniorValid === true && <CheckCircle className="text-green-600" size={22} />}
                        {seniorValid === false && <XCircle className="text-red-500" size={22} />}
                    </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Referral Code</Label>
                <div className="relative group">
                    <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600" size={20} />
                    <input name="referralCode" value={formData.referralCode} onChange={handleChange} placeholder="Optional Code" className="w-full h-14 pl-12 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none transition-all" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Credentials */}
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Create Password</Label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="••••••••" className="w-full h-14 px-4 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Confirm Password</Label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required placeholder="••••••••" className="w-full h-14 px-4 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none transition-all" />
              </div>
            </div>
          </div>

          {/* Section 4: Selections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Side</Label>
                <select name="side" value={formData.side} onChange={handleChange} required className="w-full h-14 px-4 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none">
                    <option value="">Select Side</option>
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Birth Date</Label>
                {/* 🌟 DATE FIX FOR DESKTOP: Added onClick to force picker */}
                <input 
                    type="date" 
                    name="dob" 
                    value={formData.dob} 
                    onChange={handleChange} 
                    onClick={(e) => e.target.showPicker?.()}
                    className="w-full h-14 px-4 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none cursor-pointer" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[12px] font-bold text-slate-700 ml-1 uppercase">Gender</Label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full h-14 px-4 bg-white border border-slate-200 focus:border-green-500 rounded-2xl font-bold text-slate-900 shadow-sm outline-none">
                    <option value="">Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>
              </div>
          </div>

          {/* Section 5: Location Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <select name="state" value={formData.state} onChange={handleChange} required className="h-14 px-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-900 shadow-sm outline-none focus:border-green-500">
                <option value="">Select State</option>
                {Object.keys(indianStates).map(s => <option key={s} value={s}>{s}</option>)}
              </select>

              <select 
                name="district" 
                value={formData.district} 
                onChange={handleChange} 
                required
                disabled={!formData.state}
                className="h-14 px-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-900 shadow-sm outline-none focus:border-green-500 disabled:opacity-50"
              >
                <option value="">{formData.state ? "Select District" : "District"}</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>

              <input 
                type="number" 
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Pincode" 
                className="h-14 px-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-900 shadow-sm outline-none focus:border-green-500" 
              />
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col items-center space-y-6">
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="consent" 
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
                className="w-6 h-6 accent-green-600 rounded-md cursor-pointer" 
              />
              <label htmlFor="consent" className="text-xs font-bold text-slate-600 uppercase tracking-wide cursor-pointer">
                I agree to the <span onClick={() => setShowPrivacyModal(true)} className="text-green-600 underline cursor-pointer">Terms & Partner Policy</span>
              </label>
            </div>

            <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full h-20 bg-slate-900 hover:bg-green-600 text-white rounded-[2rem] font-black text-xl uppercase tracking-[0.2em] transition-all shadow-2xl flex items-center justify-center gap-4 group disabled:opacity-70"
            >
                {isSubmitting ? <Loader2 className="animate-spin" /> : <>REGISTER NOW <Zap size={24} className="group-hover:fill-yellow-400 transition-colors" /></>}
            </Button>
          </div>
        </form>
      </motion.div>

      <AnimatePresence>
        {showPrivacyModal && <PrivacyPolicyModal onClose={() => setShowPrivacyModal(false)} />}
      </AnimatePresence>
    </div>
  );
}