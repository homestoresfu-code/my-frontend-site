import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FaUserCheck, FaGift, FaStar, FaBoxOpen, FaHandshake, FaRupeeSign, FaMoneyBillWave, FaTree, FaHistory, FaTimes, FaCopy, FaGifts } from 'react-icons/fa';
import { IoIosPeople, IoMdCard } from 'react-icons/io';

// Modals
import AccountActivationModal from "./components/modals/AccountActivationModal";
import ActiveUsersModal from "./components/modals/ActiveUsersModal";
import BankKYCModal from "./components/modals/BankKYCModal";
import GiftBoxModal from "./components/modals/GiftBoxModal";
import LeftUsersModal from "./components/modals/LeftUsersModal";
import RightUsersModal from "./components/modals/RightUsersModal";
import UpdateProfileModal from "./components/modals/UpdateProfileModal";
import TreeDataModal from "./components/modals/TreeDataModal";
import PackageModal from "./components/modals/PackageModal";
import LevelInfoModal from "./components/modals/LevelInfoModal";
import ReferralBonusModal from "./components/modals/ReferralBonusModal";
import CurrentPointsModal from "./components/modals/CurrentPointsModal";
import MonthlyIncomeModal from "./components/modals/MonthlyIncomeModal";
import MarriageSupportModal from "./components/modals/MarriageSupportModal";
import ShoppingModal from "./components/modals/ShoppingModal";
import HistoryModal from "./components/modals/HistoryModal";
import CutieChat from './components/CutieChat';

const API_BASE_URL = "https://home-store.in/api";
// ✅ UPDATED: Ab ye direct user-image folder ko point kar raha hai
const IMAGE_BASE_URL = "https://home-store.in/user-image/";

// 🌟 NEW PRO WELCOME POPUP COMPONENT
const WelcomePopup = ({ user, onClose }) => {
  const copyToClipboard = (text, msg) => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast.success(msg);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden relative border-[6px] border-green-500"
      >
        <div className="p-8 text-center space-y-6 relative z-10">
          <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto rotate-3 shadow-lg shadow-green-100">
            <FaGifts className="text-green-600" size={40} />
          </div>

          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
              Aapka Swagat Hai! <br/>
              <span className="text-green-600">Home-Store Parivar</span>
            </h2>
            <p className="text-slate-500 font-bold text-[10px] mt-2 uppercase tracking-[0.2em]">Registration Successful ✅</p>
          </div>

          <div className="bg-slate-50 rounded-[2rem] p-6 text-left space-y-5 border-2 border-dashed border-slate-200">
            {/* ID Section */}
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Partner ID</p>
                <p className="text-2xl font-black text-slate-900 tracking-wider">{user?.userId || "N/A"}</p>
              </div>
              <button 
                onClick={() => copyToClipboard(user?.userId, "ID Copied!")}
                className="p-3 bg-white shadow-sm border border-slate-100 rounded-xl active:scale-90 transition-all text-green-600"
              >
                <FaCopy size={18} />
              </button>
            </div>

            {/* Password Section */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-200">
              <div>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Login Password</p>
                <p className="text-2xl font-black text-green-600 tracking-widest">
                  {user?.password || "******"}
                </p>
              </div>
              <button 
                onClick={() => copyToClipboard(user?.password, "Password Copied!")}
                className="p-3 bg-white shadow-sm border border-slate-100 rounded-xl active:scale-90 transition-all text-green-600"
              >
                <FaCopy size={18} />
              </button>
            </div>
          </div>

          {/* Friendly Note */}
          <div className="space-y-3">
             <p className="text-slate-600 text-sm font-bold italic leading-relaxed px-4">
               "Hum khush hain ki aap hamare sath jude hain. Milkar aapke har sapne ko pura karenge!"
             </p>
             <div className="bg-blue-50 py-2 px-6 rounded-full inline-flex items-center gap-2">
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">📸 Please Take a Screenshot</span>
             </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full h-16 bg-slate-900 hover:bg-green-600 text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl active:scale-95"
          >
            CHALIYE SHURU KARTE HAIN
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [modalState, setModalState] = useState({ isHistoryModalOpen: false });
  const [user, setUser] = useState(null);
  const [historyData, setHistoryData] = useState([]); 
  const [currentLevel, setCurrentLevel] = useState(0);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false); 
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const iconColors = {
    "Total Downline": "bg-blue-100 text-blue-600",
    "Active Users": "bg-green-100 text-green-600",
    "Left Downline": "bg-purple-100 text-purple-600",
    "Right Downline": "bg-indigo-100 text-indigo-600",
    "MARRIAGE & SUPPORT": "bg-rose-100 text-rose-600",
    "Current Point": "bg-amber-100 text-amber-600",
    "Referral Bonus": "bg-emerald-100 text-emerald-600",
    "Monthly Income": "bg-cyan-100 text-cyan-600",
    "Package Plan": "bg-orange-100 text-orange-600",
    "Gifts": "bg-red-100 text-red-600",
    "Your Level": "bg-violet-100 text-violet-600",
  };

  const fetchHistory = useCallback(async (uid) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/admin/user/${uid}/history`);
      setHistoryData(res.data.history || []);
    } catch (err) {
      console.error("History loading error", err);
      setHistoryData([]); 
    }
  }, []);

  const handleModalToggle = (modalName, isOpen) => {
    setModalState((prevState) => ({ ...prevState, [modalName]: isOpen }));
    if (modalName === "isHistoryModalOpen" && isOpen && user?.userId) {
      fetchHistory(user.userId);
    }
    if (isOpen) setShowMenu(false);
  };

  const handleLogout = useCallback(() => {
    localStorage.removeItem("auth");
    localStorage.removeItem("user");
    localStorage.removeItem("showFirstTimePopup");
    delete axios.defaults.headers.common["Authorization"];
    toast.success("Logged out!");
    navigate("/");
  }, [navigate]);
  
  const fetchUserProfile = useCallback(async () => {
    setLoading(true);
    const storedAuth = JSON.parse(localStorage.getItem("auth") || "null");
    const storedToken = storedAuth?.token || storedAuth?.accessToken;

    if (!storedToken) { handleLogout(); return; }

    setToken(storedToken);
    axios.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;

    try {
      const profileRes = await axios.get(`${API_BASE_URL}/auth/me`);
      const profileData = profileRes.data;
      
      // ✅ IMAGE LOGIC UPDATE: Ab ye aapke user-image folder ke names (.jpg/.jpeg/.png) ko priority dega
      const imageFile = profileData.image || (profileData.userId ? `${profileData.userId}.jpg` : null);
      
      const updatedUser = {
        ...profileData,
        // Cache busting (timestamp) lagaya gaya hai taki update ke baad purani photo na dikhe
        image: imageFile ? `${IMAGE_BASE_URL}${imageFile}?t=${new Date().getTime()}` : null,
        userId: profileData.userId || profileData.id || profileData._id,
        password: profileData.password || storedAuth?.user?.password || ""
      };
      
      setUser(updatedUser);
      setCurrentLevel(profileData.level || 0);

      const shouldShowPopup = localStorage.getItem("showFirstTimePopup");
      if (shouldShowPopup === "true") {
        setShowWelcomePopup(true);
      }

    } catch (err) { 
      console.error("Profile load error:", err);
      handleLogout(); 
    } finally { 
      setLoading(false); 
    }
  }, [handleLogout]);

  useEffect(() => { 
    fetchUserProfile(); 
  }, [fetchUserProfile]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target) && buttonRef.current && !buttonRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeWelcomePopup = () => {
    setShowWelcomePopup(false);
    localStorage.removeItem("showFirstTimePopup");
  };

  const levels = ["", "Branch", "Star", "Silver", "Gold", "Platinum", "Diamond", "Mini Leader", "Leader", "Senior Leader", "Master", "Legend", "Manager of Meetings"];

  const iconMap = {
    "Total Downline": <FaTree size={26} />,
    "Active Users": <FaUserCheck size={26} />,
    "Left Downline": <IoIosPeople size={26} />,
    "Right Downline": <IoIosPeople size={26} />,
    "MARRIAGE & SUPPORT": <FaHandshake size={26} />,
    "Current Point": <FaStar size={26} />,
    "Referral Bonus": <FaMoneyBillWave size={26} />,
    "Monthly Income": <FaRupeeSign size={26} />,
    "Package Plan": <FaBoxOpen size={26} />,
    "Gifts": <FaGift size={26} />,
    "Your Level": <IoMdCard size={26} />,
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#F7F9FC] text-green-600 font-black tracking-widest uppercase text-xs">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 p-4 md:p-8 relative overflow-x-hidden font-sans">
      <Toaster />

      <AnimatePresence>
        {showWelcomePopup && <WelcomePopup user={user} onClose={closeWelcomePopup} />}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col items-center mb-8 md:mb-12 text-center">
          <div className="relative inline-block">
            <motion.h1 
              className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter relative z-10"
              style={{
                background: "linear-gradient(90deg, #0f172a 0%, #16a34a 50%, #0f172a 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              <motion.span
                animate={{ backgroundPosition: ["0% center", "200% center"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ display: "inline-block", background: "inherit", WebkitBackgroundClip: "text" }}
              >
                HOME-STORE
              </motion.span>
            </motion.h1>
            <motion.div className="h-1 md:h-1.5 w-full bg-gradient-to-r from-transparent via-green-500 to-transparent absolute -bottom-1 left-0" />
          </div>
          
          <div className="mt-8 bg-white/50 backdrop-blur-xl border border-white/60 p-1.5 rounded-2xl shadow-xl flex gap-2">
            <button className="px-6 md:px-10 py-2.5 md:py-3 rounded-xl font-black text-xs md:text-sm bg-slate-900 text-white shadow-lg uppercase tracking-widest">DASHBOARD</button>
            <button onClick={() => handleModalToggle("isShoppingModalOpen", true)} className="px-6 md:px-10 py-2.5 md:py-3 rounded-xl font-black text-xs md:text-sm text-slate-500 uppercase tracking-widest">SHOPPING</button>
          </div>
        </header>

        {/* 👤 Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="relative z-50 bg-white border border-white rounded-[30px] md:rounded-[40px] p-4 md:p-8 shadow-2xl mb-8 flex flex-row items-center justify-between gap-4"
        >
          <div className="flex flex-row items-center gap-4 flex-1">
            <div className="relative flex-shrink-0">
               <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-black border-2 md:border-4 border-white text-lg overflow-hidden relative shadow-inner">
                  {user?.image ? (
                    <img 
                      src={user.image} 
                      alt="Profile" 
                      className="w-full h-full object-cover relative z-10 cursor-pointer" 
                      onClick={() => setIsImageModalOpen(true)}
                      onError={(e) => {
                        e.target.style.display = 'none'; 
                      }}
                    />
                  ) : null}
                  <span className="absolute inset-0 flex items-center justify-center uppercase font-black text-slate-300">
                    {user?.fullName?.charAt(0) || "HS"}
                  </span>
               </div>
            </div>

            <div className="text-left overflow-hidden">
              <h2 className="text-lg md:text-3xl font-black text-slate-900 leading-tight truncate">{user?.fullName}</h2>
              <div className="flex flex-row gap-2 mt-1">
                <span className="px-2 py-0.5 bg-slate-900 text-white rounded-md text-[8px] md:text-[10px] font-black uppercase tracking-wider">
                  UserID: {user?.userId || "Loading..."}
                </span>
                <span className={`px-2 py-0.5 rounded-md text-[8px] md:text-[10px] font-black uppercase border ${user?.isActive ? 'bg-green-100 text-green-600 border-green-200' : 'bg-red-100 text-red-600 border-red-200'}`}>
                  {user?.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
             <button 
                ref={buttonRef} 
                onClick={() => setShowMenu(!showMenu)}
                className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-white border border-slate-100 shadow-md flex items-center justify-center text-slate-900 active:scale-90 transition-all"
              >
               <svg className="w-5 h-5 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
             </button>

             <AnimatePresence>
              {showMenu && (
                <motion.div 
                  ref={menuRef}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-[115%] w-56 bg-white rounded-[24px] shadow-2xl border border-slate-50 p-2 z-[9999]"
                >
                  <button onClick={() => handleModalToggle("isUpdateProfileOpen", true)} className="w-full text-left px-5 py-3.5 text-[11px] font-black text-slate-700 hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest">Profile Edit</button>
                  <button onClick={() => handleModalToggle("isKYCOpen", true)} className="w-full text-left px-5 py-3.5 text-[11px] font-black text-slate-700 hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest">Bank KYC</button>
                  <button onClick={() => handleModalToggle("isActivationOpen", true)} className="w-full text-left px-5 py-3.5 text-[11px] font-black text-slate-700 hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest">Activation</button>
                  <button onClick={() => handleModalToggle("isHistoryModalOpen", true)} className="w-full text-left px-5 py-3.5 text-[11px] font-black text-slate-700 hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest flex items-center gap-2">
                    <FaHistory size={12} className="opacity-50" /> History
                  </button>
                  <div className="h-px bg-slate-50 my-1 mx-2" />
                  <button onClick={handleLogout} className="w-full text-left px-5 py-3.5 text-[11px] font-black text-red-500 hover:bg-red-50 rounded-xl transition-all uppercase tracking-widest">Logout</button>
                </motion.div>
              )}
             </AnimatePresence>
          </div>
        </motion.div>

        {/* 📦 BOXES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
          {[
            { title: "Total Downline", count: "View", modal: "isTreeDataOpen" },
            { title: "Active Users", count: "View", modal: "isActiveUsersOpen" },
            { title: "Left Downline", count: "View", modal: "isLeftUsersOpen" },
            { title: "Right Downline", count: "View", modal: "isRightUsersOpen" },
            { title: "Current Point", count: "Points", modal: "isCurrentPointsModalOpen" },
            { title: "Monthly Income", count: "Income", modal: "isMonthlyIncomeModalOpen" },
            { title: "Referral Bonus", count: "Earnings", modal: "isReferralBonusModalOpen" },
            { title: "Package Plan", count: "Status", modal: "isPackageModalOpen" },
            { title: "Gifts", count: `Gift Box`, modal: "isGiftModalOpen" },
            { title: "Your Level", count: levels[currentLevel] || "Newbie", modal: "isLevelModalOpen" },
            { title: "MARRIAGE & SUPPORT", count: "Details", modal: "isMarriageSupportModalOpen" },
          ].map((item, idx) => (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleModalToggle(item.modal, true)}
              className="bg-white border border-white rounded-[24px] md:rounded-[35px] p-6 md:p-8 shadow-lg flex flex-row md:flex-col items-center gap-4 md:gap-0 md:text-center group"
            >
              <div className={`p-4 md:p-5 rounded-2xl transition-all group-active:scale-95 ${iconColors[item.title] || 'bg-slate-50 text-slate-900'}`}>
                {iconMap[item.title] || <FaStar size={26} />}
              </div>
              <div className="flex-1 text-left md:text-center md:mt-4">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">{item.title}</h3>
                <p className="text-lg font-black text-slate-900 flex items-center md:justify-center gap-1">
                  {item.count} <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isImageModalOpen && user?.image && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsImageModalOpen(false)} className="fixed inset-0 z-[10000] flex items-center justify-center bg-slate-900/90 backdrop-blur-2xl p-4">
             <motion.img initial={{ scale: 0.8 }} animate={{ scale: 1 }} src={user?.image} className="max-w-full max-h-[80vh] rounded-[30px] border-2 border-white/20 shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {user && (
        <>
          <AccountActivationModal open={modalState.isActivationOpen} onClose={() => handleModalToggle("isActivationOpen", false)} userId={user._id} />
          <ActiveUsersModal open={modalState.isActiveUsersOpen} onClose={() => handleModalToggle("isActiveUsersOpen", false)} userId={user.userId} />
          <BankKYCModal open={modalState.isKYCOpen} onClose={() => handleModalToggle("isKYCOpen", false)} userId={user._id} />
          <GiftBoxModal open={modalState.isGiftModalOpen} onClose={() => handleModalToggle("isGiftModalOpen", false)} currentLevel={currentLevel} />
          <LeftUsersModal open={modalState.isLeftUsersOpen} onClose={() => handleModalToggle("isLeftUsersOpen", false)} userId={user.userId} />
          <LevelInfoModal open={modalState.isLevelModalOpen} onClose={() => handleModalToggle("isLevelModalOpen", false)} currentLevel={currentLevel} />
          <RightUsersModal open={modalState.isRightUsersOpen} onClose={() => handleModalToggle("isRightUsersOpen", false)} userId={user.userId} token={token} />
          <UpdateProfileModal isOpen={modalState.isUpdateProfileOpen} onClose={() => handleModalToggle("isUpdateProfileOpen", false)} userId={user._id} onProfileUpdated={fetchUserProfile} />
          <TreeDataModal isOpen={modalState.isTreeDataOpen} onClose={() => handleModalToggle("isTreeDataOpen", false)} userId={user.userId} />
          <PackageModal open={modalState.isPackageModalOpen} onClose={() => handleModalToggle("isPackageModalOpen", false)} userId={user?.userId} />
          <ReferralBonusModal open={modalState.isReferralBonusModalOpen} onClose={() => handleModalToggle("isReferralBonusModalOpen", false)} userId={user.userId} />
          <MonthlyIncomeModal open={modalState.isMonthlyIncomeModalOpen} onClose={() => handleModalToggle("isMonthlyIncomeModalOpen", false)} currentLevel={currentLevel} />
          <CurrentPointsModal open={modalState.isCurrentPointsModalOpen} onClose={() => handleModalToggle("isCurrentPointsModalOpen", false)} fullName={user?.fullName} userId={user?.userId} />
          <MarriageSupportModal open={modalState.isMarriageSupportModalOpen} onClose={() => handleModalToggle("isMarriageSupportModalOpen", false)} user={user} />
          <ShoppingModal open={modalState.isShoppingModalOpen} onClose={() => handleModalToggle("isShoppingModalOpen", false)} />
          
          <HistoryModal 
            open={modalState.isHistoryModalOpen} 
            onClose={() => handleModalToggle("isHistoryModalOpen", false)} 
            historyData={historyData} 
            userId={user?.userId} 
          />
        </>
      )}

      <CutieChat />
    </div>
  );
}