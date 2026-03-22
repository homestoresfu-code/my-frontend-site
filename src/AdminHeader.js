// frontend/src/components/AdminHeader.js
import React from "react";
import { FaSignOutAlt, FaUserShield, FaStore } from "react-icons/fa";

export default function AdminHeader() {
  const handleLogout = () => {
    localStorage.removeItem("auth");
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* 🏠 Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="bg-yellow-500 p-2.5 rounded-2xl shadow-lg shadow-yellow-200">
            <FaStore className="text-white text-xl" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-slate-900 font-black text-lg tracking-tight leading-none uppercase">
              Home - Store
            </h1>
            <p className="text-[10px] font-bold text-yellow-600 uppercase tracking-[0.2em]">
              Admin Dashboard
            </p>
          </div>
        </div>

        {/* 👤 Admin Profile & Logout */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
              <FaUserShield className="text-slate-500" />
            </div>
            <span className="text-sm font-bold text-slate-700">Master Admin</span>
          </div>

          <button
            onClick={handleLogout}
            className="group flex items-center gap-2 bg-slate-900 hover:bg-red-600 text-white font-bold px-5 py-2.5 rounded-2xl transition-all duration-300 shadow-lg active:scale-95"
          >
            <span className="text-sm uppercase tracking-wider">Logout</span>
            <FaSignOutAlt className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </header>
  );
}