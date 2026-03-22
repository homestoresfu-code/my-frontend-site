import React, { useState, useMemo, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaUser, FaHistory, FaStar, FaIdCard, FaLevelUpAlt, FaSave, FaTrash, FaBoxOpen, FaCalendarAlt } from 'react-icons/fa';

const API_BASE_URL = "https://home-store.in/api";
const PACKAGE_API_URL = `${API_BASE_URL}/packages`; 
const USER_API_URL = `${API_BASE_URL}/admin/user`; 

const toastStyle = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  color: '#0f172a',
  borderRadius: '16px',
  fontWeight: '600',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
};

const packageMonths = [1, 2, 3, 4, 5, 6];

const createDefaultPackageStatus = () => 
  packageMonths.reduce((acc, month) => ({ 
    ...acc, 
    [String(month)]: { status: false, startDate: '' }
  }), {});

export default function UserSearch() {
  const [userId, setUserId] = useState("");
  const [userData, setUserData] = useState(null);
  const [pointsData, setPointsData] = useState([]);
  const [historyData, setHistoryData] = useState([]);
  const [kycData, setKycData] = useState(null);
  const [newLevel, setNewLevel] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [itemToRemoveIndex, setItemToRemoveIndex] = useState(null);
  const [removalType, setRemovalType] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [packageStatus, setPackageStatus] = useState(createDefaultPackageStatus());

  useEffect(() => {
    if (!userData) {
      setPackageStatus(createDefaultPackageStatus());
    }
  }, [userData]);

  const totals = useMemo(() => {
    return pointsData.reduce(
      (acc, item) => {
        acc.ldp += Number(item.leftDiscountPrice || 0);
        acc.rdp += Number(item.rightDiscountPrice || 0);
        acc.sdp += Number(item.selfDiscountPrice || 0);
        acc.leftPts += Number(item.leftPoint || 0);
        acc.rightPts += Number(item.rightPoint || 0); 
        acc.selfPts += Number(item.selfPoint || 0);
        return acc;
      },
      { ldp: 0, rdp: 0, sdp: 0, leftPts: 0, rightPts: 0, selfPts: 0 }
    );
  }, [pointsData]);

  const historyTotals = useMemo(() => {
    return historyData.reduce(
      (acc, item) => {
        acc.totalIncome += Number(item.income || 0);
        acc.totalAdminCharge += Number(item.adminCharge || 0);
        return acc;
      },
      { totalIncome: 0, totalAdminCharge: 0 }
    );
  }, [historyData]);

  const handleSearch = async (e) => {
    if (e) e.preventDefault(); // Enter dabane par page reload nahi hoga
    if (!userId) return toast.error("Enter User ID", { style: toastStyle });
    
    setLoading(true);
    const normalizedUserId = String(Number(userId) || 0).padStart(3, "0");

    try {
      const userRes = await axios.get(`${USER_API_URL}/${normalizedUserId}`);
      const packageRes = await axios.get(`${PACKAGE_API_URL}/${normalizedUserId}`);
      const user = userRes.data?.user;
      
      if (user) {
        setPointsData(userRes.data.points || []);
        setHistoryData(userRes.data.history || []);
        setNewLevel(user.level ?? "");
        setKycData(userRes.data.kyc || null);

        const defaultStatus = createDefaultPackageStatus(); 
        const dbPackageStatus = packageRes.data || {};
        const finalPackageStatus = { ...defaultStatus };

        for (const month of packageMonths) {
            const strMonthKey = String(month);
            const dbItem = dbPackageStatus[strMonthKey]; 
            if (dbItem) {
                finalPackageStatus[strMonthKey].status = dbItem.status ?? false;
                const dbDate = dbItem.date; 
                finalPackageStatus[strMonthKey].startDate = dbDate ? dbDate.split('T')[0] : '';
            }
        }
        setPackageStatus(finalPackageStatus);
        setUserData({ ...user, packageStatus: finalPackageStatus });
        toast.success("User Data Loaded", { style: toastStyle });
      } else {
        toast.error("User not found", { style: toastStyle });
        setUserData(null);
      }
    } catch (error) {
      toast.error("Fetch failed", { style: toastStyle });
      setUserData(null);
    } finally { setLoading(false); }
  };

  const handlePackageChange = (month, field, value) => {
    setPackageStatus(prev => ({
        ...prev,
        [String(month)]: { ...prev[String(month)], [field]: value }
    }));
  };

  const handleSavePackageStatus = async () => {
    const normalizedUserId = String(Number(userId) || 0).padStart(3, "0");
    try {
      await axios.put(`${PACKAGE_API_URL}/${normalizedUserId}`, { packageStatus });
      toast.success("Package Updated ✅", { style: toastStyle });
    } catch (err) { toast.error("Failed to update", { style: toastStyle }); }
  };

  const handlePointsChange = (index, field, value) => {
    const updated = [...pointsData];
    updated[index][field] = value;
    setPointsData(updated);
  };
    
  const handleHistoryChange = (index, field, value) => {
    const updated = [...historyData];
    updated[index][field] = value;
    setHistoryData(updated);
  };

  const handleAddPoint = () => {
    setPointsData([{ productName: "", leftDiscountPrice: 0, rightDiscountPrice: 0, selfDiscountPrice: 0, leftPoint: 0, rightPoint: 0, selfPoint: 0, date: new Date().toISOString().split("T")[0], level: userData.level ?? 0 }, ...pointsData]);
  };
    
  const handleAddHistory = () => {
    setHistoryData([{ serialNumber: historyData.length + 1, date: new Date().toISOString().split("T")[0], income: 0, level: userData.level ?? 0, adminCharge: 0 }, ...historyData]);
  };

  const handleConfirmRemove = () => {
    if (removalType === 'points') setPointsData(pointsData.filter((_, i) => i !== itemToRemoveIndex));
    else setHistoryData(historyData.filter((_, i) => i !== itemToRemoveIndex));
    setShowConfirmModal(false);
  };

  const handleSavePoints = async () => {
    try {
      await axios.put(`${USER_API_URL}/${userId}/points`, { points: pointsData });
      toast.success("Points Saved ✅", { style: toastStyle });
    } catch (error) { toast.error("Save failed", { style: toastStyle }); }
  };

  const handleSaveHistory = async () => {
    try {
      await axios.put(`${USER_API_URL}/${userId}/history`, { history: historyData });
      toast.success("History Saved ✅", { style: toastStyle });
    } catch (error) { toast.error("Save failed", { style: toastStyle }); }
  };

  const handleSaveLevel = async () => {
    try {
      await axios.put(`${USER_API_URL}/${userId}/level`, { level: Number(newLevel) });
      toast.success("Level Updated ✅", { style: toastStyle });
      setUserData({ ...userData, level: Number(newLevel) });
    } catch (err) { toast.error("Update failed", { style: toastStyle }); }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-8 font-sans antialiased text-slate-800">
      <Toaster position="top-right" />
      
      {/* 🔍 Search Section - Form Wrap Added for Enter Key Support */}
      <section className="bg-white p-6 rounded-[2rem] shadow-xl border border-slate-100">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search User ID (e.g. 001)"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-green-500 transition-all text-lg font-bold"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search User"}
          </button>
        </form>
      </section>

      <AnimatePresence>
        {userData && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-20">
            
            {/* 👤 User Header Card */}
            <div className="bg-gradient-to-br from-green-600 to-green-800 p-8 rounded-[2.5rem] text-white shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center text-4xl">
                  <FaUser />
                </div>
                <div>
                  <h2 className="text-3xl font-black">{userData.fullName}</h2>
                  <div className="flex gap-2 mt-2">
                    <span className="px-3 py-1 bg-white/20 rounded-lg text-xs font-bold tracking-widest uppercase">UID: {userData.userId}</span>
                    <span className="px-3 py-1 bg-yellow-400 text-slate-900 rounded-lg text-xs font-bold tracking-widest uppercase">LEVEL {userData.level}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex gap-4 items-center">
                <div>
                  <p className="text-[10px] font-bold uppercase opacity-60">Change Level</p>
                  <input
                    type="number"
                    value={newLevel}
                    onChange={(e) => setNewLevel(e.target.value)}
                    className="bg-transparent text-xl font-black w-20 focus:outline-none"
                  />
                </div>
                <button onClick={handleSaveLevel} className="bg-white text-green-700 p-3 rounded-xl hover:bg-yellow-400 hover:text-slate-900 transition-colors shadow-lg">
                  <FaSave />
                </button>
              </div>
            </div>

            {/* 📦 Package Status */}
            <section className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-xl border border-slate-50">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl"><FaBoxOpen /></div>
                <h3 className="text-xl font-black uppercase tracking-tight">Package Subscriptions</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {packageMonths.map(month => (
                  <div key={month} className="p-5 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-slate-500 uppercase text-xs tracking-widest">{month} Month Package</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={packageStatus[String(month)]?.status || false} onChange={() => handlePackageChange(month, 'status', !packageStatus[String(month)]?.status)} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-green-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaCalendarAlt className="text-slate-400" />
                      <input type="date" value={packageStatus[String(month)]?.startDate || ''} onChange={(e) => handlePackageChange(month, 'startDate', e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold w-full" />
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={handleSavePackageStatus} className="w-full mt-6 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg transition-all">
                Save All Package Status
              </button>
            </section>

            {/* 🏦 KYC Details */}
            <section className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-xl border border-slate-50">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl"><FaIdCard /></div>
                <h3 className="text-xl font-black uppercase tracking-tight">KYC Verification</h3>
              </div>
              {kycData ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {Object.entries({
                    "Bank Name": kycData.bankName,
                    "Account No": kycData.accountNumber,
                    "IFSC Code": kycData.ifsc,
                    "UPI ID": kycData.upiId,
                    "Holder": kycData.accountHolderName,
                    "Status": kycData.status
                  }).map(([label, val]) => (
                    <div key={label}>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                      <p className="font-bold text-slate-800 break-all">{val || 'N/A'}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 italic">No KYC data submitted.</p>
              )}
            </section>

            {/* ⭐ Points Table */}
            <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-xl border border-slate-50 overflow-hidden">
              <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl"><FaStar /></div>
                  <h3 className="text-xl font-black uppercase tracking-tight">Points Management</h3>
                </div>
                <button onClick={handleAddPoint} className="px-6 py-3 bg-green-100 text-green-700 rounded-xl font-bold text-sm hover:bg-green-200 transition-all">+ Add Entry</button>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-slate-100">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-black">
                    <tr>
                      <th className="px-4 py-4 text-left">Product</th>
                      <th className="px-4 py-4">LDP</th><th className="px-4 py-4">RDP</th><th className="px-4 py-4">SDP</th>
                      <th className="px-4 py-4">L.Pt</th><th className="px-4 py-4">R.Pt</th><th className="px-4 py-4">S.Pt</th>
                      <th className="px-4 py-4">Date</th><th className="px-4 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {pointsData.map((pt, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 min-w-[150px]"><input type="text" value={pt.productName || ""} onChange={(e) => handlePointsChange(idx, "productName", e.target.value)} className="w-full bg-transparent font-bold focus:ring-1 focus:ring-green-400 rounded p-1" /></td>
                        {[ 'leftDiscountPrice', 'rightDiscountPrice', 'selfDiscountPrice', 'leftPoint', 'rightPoint', 'selfPoint' ].map(field => (
                          <td key={field} className="px-2 py-3"><input type="number" value={pt[field] || 0} onChange={(e) => handlePointsChange(idx, field, e.target.value)} className="w-16 bg-transparent text-center font-medium" /></td>
                        ))}
                        <td className="px-4 py-3"><input type="date" value={pt.date?.split("T")[0] || ""} onChange={(e) => handlePointsChange(idx, "date", e.target.value)} className="text-xs font-bold bg-slate-100 rounded-lg p-1" /></td>
                        <td className="px-4 py-3"><button onClick={() => { setItemToRemoveIndex(idx); setRemovalType('points'); setShowConfirmModal(true); }} className="text-red-400 hover:text-red-600"><FaTrash /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 p-6 bg-slate-900 rounded-[2rem] text-white flex flex-wrap justify-between gap-6">
                 {Object.entries(totals).map(([k, v]) => (
                   <div key={k} className="text-center">
                     <p className="text-[10px] font-black uppercase opacity-50 mb-1">{k}</p>
                     <p className="text-xl font-black">{v}</p>
                   </div>
                 ))}
              </div>
              <button onClick={handleSavePoints} className="w-full mt-6 py-4 bg-amber-500 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-amber-600 shadow-lg">Update Points Database</button>
            </section>

            {/* 📜 History Table */}
            <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-xl border border-slate-50 overflow-hidden">
               <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-red-100 text-red-600 rounded-2xl"><FaHistory /></div>
                  <h3 className="text-xl font-black uppercase tracking-tight">Earnings History</h3>
                </div>
                <button onClick={handleAddHistory} className="px-6 py-3 bg-blue-100 text-blue-700 rounded-xl font-bold text-sm hover:bg-blue-200 transition-all">+ Add History</button>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-slate-100">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-black">
                    <tr>
                      <th className="px-4 py-4 text-left">S.No</th>
                      <th className="px-4 py-4">Date</th>
                      <th className="px-4 py-4">Income (₹)</th>
                      <th className="px-4 py-4">Admin Charge (₹)</th>
                      <th className="px-4 py-4">Lvl</th>
                      <th className="px-4 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-center">
                    {historyData.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-black text-slate-400">{idx + 1}</td>
                        <td className="px-4 py-3"><input type="date" value={item.date?.split("T")[0] || ""} onChange={(e) => handleHistoryChange(idx, "date", e.target.value)} className="font-bold bg-slate-100 rounded-lg p-2" /></td>
                        <td className="px-4 py-3"><input type="number" value={item.income || 0} onChange={(e) => handleHistoryChange(idx, "income", e.target.value)} className="w-24 font-black text-green-600 text-center" /></td>
                        <td className="px-4 py-3"><input type="number" value={item.adminCharge || 0} onChange={(e) => handleHistoryChange(idx, "adminCharge", e.target.value)} className="w-24 font-black text-red-400 text-center" /></td>
                        <td className="px-4 py-3"><input type="number" value={item.level || 0} onChange={(e) => handleHistoryChange(idx, "level", e.target.value)} className="w-12 text-center" /></td>
                        <td className="px-4 py-3"><button onClick={() => { setItemToRemoveIndex(idx); setRemovalType('history'); setShowConfirmModal(true); }} className="text-red-400 hover:text-red-600"><FaTrash /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 flex flex-col md:flex-row gap-4">
                 <div className="flex-1 p-6 bg-green-50 rounded-3xl border border-green-100 flex justify-between items-center">
                    <span className="font-black text-green-800 uppercase text-xs tracking-widest">Total Income</span>
                    <span className="text-2xl font-black text-green-700">₹{historyTotals.totalIncome}</span>
                 </div>
                 <div className="flex-1 p-6 bg-red-50 rounded-3xl border border-red-100 flex justify-between items-center">
                    <span className="font-black text-red-800 uppercase text-xs tracking-widest">Admin Charges</span>
                    <span className="text-2xl font-black text-red-700">₹{historyTotals.totalAdminCharge}</span>
                 </div>
              </div>
              <button onClick={handleSaveHistory} className="w-full mt-6 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg">Save Earnings Data</button>
            </section>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ⚠️ Premium Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 rounded-[2.5rem] max-w-sm w-full shadow-2xl">
            <h4 className="text-2xl font-black text-slate-900 mb-2">Delete Item?</h4>
            <p className="text-slate-500 font-medium mb-8">This action cannot be undone. Are you sure you want to remove this entry from the list?</p>
            <div className="flex gap-4">
              <button onClick={() => setShowConfirmModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black uppercase tracking-widest text-xs">Cancel</button>
              <button onClick={handleConfirmRemove} className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-red-200">Yes, Delete</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}