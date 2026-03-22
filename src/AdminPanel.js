import React, { useState, useEffect } from "react";
import AdminHeader from "./AdminHeader";
import UserSearch from "./UserSearch";
import ActivationRequests from "./ActivationRequests";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { FaUsers, FaCheckCircle, FaRupeeSign, FaQrcode, FaCloudUploadAlt } from "react-icons/fa";

const API_BASE_URL = "https://home-store.in/api";

const LevelBox = ({ level, onClick, isSelected }) => (
  <motion.div
    className={`p-4 rounded-xl shadow-md cursor-pointer transition-all duration-300 text-center border ${
      isSelected
        ? "bg-green-700 text-white border-green-800 scale-105 shadow-green-200"
        : "bg-white/60 text-slate-700 border-white/40 hover:bg-white hover:shadow-lg"
    }`}
    whileHover={{ y: -3 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => onClick(level)}
  >
    <h3 className="text-sm font-black tracking-tight">LVL {level}</h3>
  </motion.div>
);

const UserTable = ({ users, level }) => {
  if (!users || users.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="bg-white/50 p-8 rounded-[2rem] shadow-xl backdrop-blur-md border border-white/40 mt-6 text-center"
      >
        <p className="text-slate-500 font-bold">No users found for Level {level}.</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white/70 p-6 rounded-[2.5rem] shadow-xl backdrop-blur-xl border border-white/50 mt-8 overflow-hidden"
    >
      <div className="flex justify-between items-center mb-6 px-2">
        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">
          Users in Level {level} <span className="text-green-600 ml-2">({users.length})</span>
        </h3>
      </div>
      <div className="overflow-x-auto rounded-3xl border border-slate-200/50">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="py-4 px-6 text-xs font-black uppercase tracking-widest">User ID</th>
              <th className="py-4 px-6 text-xs font-black uppercase tracking-widest">Full Name</th>
              <th className="py-4 px-6 text-xs font-black uppercase tracking-widest">Phone</th>
              <th className="py-4 px-6 text-xs font-black uppercase tracking-widest">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user.userId} className="hover:bg-white/80 transition-colors">
                <td className="py-4 px-6 font-bold text-slate-600">{user.userId}</td>
                <td className="py-4 px-6 font-black text-slate-800">{user.fullName}</td>
                <td className="py-4 px-6 font-medium text-slate-600">{user.phone}</td>
                <td className="py-4 px-6">
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                    user.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                  }`}>
                    {user.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default function AdminPanel() {
  const [websiteOn, setWebsiteOn] = useState(true);
  const [stats, setStats] = useState({ totalUsers: 0, activeUsers: 0, monthlyIncome: 0 });
  const [qrFile, setQrFile] = useState(null);
  const [qrUploading, setQrUploading] = useState(false);
  const [qrUrl, setQrUrl] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedLevelUsers, setSelectedLevelUsers] = useState([]);
  const [isUsersLoading, setIsUsersLoading] = useState(false);

  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/dashboard-stats`);
      setStats(response.data);
    } catch (error) {
      toast.error("Failed to fetch dashboard stats");
    }
  };

  const fetchQR = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/admin/qr`, { responseType: "blob" });
      if (res.data.size > 0) setQrUrl(URL.createObjectURL(res.data));
    } catch (err) { setQrUrl(null); }
  };

  const fetchUsersByLevel = async (level) => {
    if (selectedLevel === level) {
      setSelectedLevel(null);
      setSelectedLevelUsers([]);
      return;
    }
    setSelectedLevel(level);
    setIsUsersLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/users/level/${level}`);
      setSelectedLevelUsers(response.data);
      toast.success(`Level ${level}: ${response.data.length} users`);
    } catch (error) {
      toast.error("Failed to fetch users");
      setSelectedLevelUsers([]);
    } finally { setIsUsersLoading(false); }
  };

  useEffect(() => {
    fetchDashboardStats();
    fetchQR();
  }, []);

  const handleQrUpload = async () => {
    if (!qrFile) return toast.error("Select a QR image first!");
    setQrUploading(true);
    try {
      const formData = new FormData();
      formData.append("qr", qrFile);
      await axios.post(`${API_BASE_URL}/admin/qr`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success("QR Updated Successfully ✅");
      fetchQR();
    } catch (err) { toast.error("Upload failed"); }
    finally { setQrUploading(false); setQrFile(null); }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans antialiased text-slate-800 pb-20">
      <Toaster position="top-right" />
      <AdminHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">System Overview</h2>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mt-1">Real-time business analytics</p>
          </div>
          <button
            onClick={() => { setWebsiteOn(!websiteOn); toast.success(`Website is now ${!websiteOn ? 'ON' : 'OFF'}`); }}
            className={`px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-lg active:scale-95 ${
              websiteOn ? "bg-green-600 text-white shadow-green-200" : "bg-red-600 text-white shadow-red-200"
            }`}
          >
            Status: {websiteOn ? "Live" : "Maintenance"}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "Total Users", val: stats.totalUsers, icon: <FaUsers />, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Active Users", val: stats.activeUsers, icon: <FaCheckCircle />, color: "text-green-600", bg: "bg-green-50" },
            { label: "Monthly Income", val: `₹${stats.monthlyIncome}`, icon: <FaRupeeSign />, color: "text-amber-600", bg: "bg-amber-50" }
          ].map((s, idx) => (
            <motion.div key={idx} whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex items-center gap-6">
              <div className={`w-16 h-16 ${s.bg} ${s.color} rounded-3xl flex items-center justify-center text-2xl shadow-inner`}>
                {s.icon}
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{s.label}</p>
                <p className={`text-4xl font-black text-slate-900`}>{s.val}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Level Selection Grid (15 Levels) */}
        <section className="mb-12">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-6 flex items-center gap-2">
            <span className="w-2 h-8 bg-green-600 rounded-full"></span> User Levels Explorer
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-15 gap-3">
            {[...Array(15)].map((_, i) => (
              <LevelBox key={i} level={i + 1} onClick={fetchUsersByLevel} isSelected={selectedLevel === i + 1} />
            ))}
          </div>
        </section>

        {/* Conditional User Table */}
        <AnimatePresence>
          {isUsersLoading ? (
             <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div></div>
          ) : selectedLevel && <UserTable users={selectedLevelUsers} level={selectedLevel} />}
        </AnimatePresence>
        
        {/* QR Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-6 flex items-center gap-3">
              <FaQrcode className="text-green-600" /> Payment QR Setup
            </h3>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative group">
                <div className="w-40 h-40 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex items-center justify-center overflow-hidden">
                   {qrUrl ? <img src={qrUrl} alt="QR" className="w-full h-full object-cover" /> : <FaQrcode className="text-4xl text-slate-200" />}
                </div>
              </div>
              <div className="flex-1 space-y-4 w-full">
                <input type="file" accept="image/*" onChange={(e) => setQrFile(e.target.files[0])} className="block w-full text-sm text-slate-500 file:mr-4 file:py-3 file:px-6 file:rounded-2xl file:border-0 file:text-xs file:font-black file:uppercase file:bg-slate-900 file:text-white hover:file:bg-green-600 transition-all" />
                <button onClick={handleQrUpload} disabled={qrUploading} className="w-full py-4 bg-green-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-green-100 hover:bg-green-700 disabled:opacity-50 flex items-center justify-center gap-2">
                  <FaCloudUploadAlt /> {qrUploading ? "Uploading..." : "Update System QR"}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col justify-center">
            <h3 className="text-2xl font-black mb-2 italic">Pro Tip:</h3>
            <p className="text-slate-400 font-medium leading-relaxed">
              Levels dashboard se aap kisi bhi level ke users ko filter karke unki activity track kar sakte hain. System QR update karne se sabhi naye activation requests par naya QR turant dikhne lagega.
            </p>
          </div>
        </div>

        {/* Components Below */}
        <div className="mt-12 space-y-12">
          <UserSearch />
          <ActivationRequests />
        </div>

      </main>
    </div>
  );
}