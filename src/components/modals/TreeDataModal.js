import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { X, Users, Network, User, ArrowLeftCircle, ChevronRight } from 'lucide-react';

const API_BASE_URL = "https://home-store.in/api";

// Helper function to count all downline members recursively
const countAllNodes = (node) => {
    if (!node) return 0;
    let count = 0;
    if (node.left) count += 1 + countAllNodes(node.left);
    if (node.right) count += 1 + countAllNodes(node.right);
    return count;
};

const TreeNode = ({ user, onUserClick, currentDepth = 0 }) => {
    if (!user) return null;
    const MAX_RENDER_DEPTH = 1;
    const totalDownline = countAllNodes(user);

    return (
        <div className="flex flex-col items-center relative w-full">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 flex flex-col items-center group cursor-pointer"
                onClick={() => onUserClick(user.userId)}
            >
                {/* Profile Avatar */}
                <div className={`w-14 h-14 rounded-full p-1 border-2 transition-all ${user.isActive ? 'border-green-500 shadow-lg shadow-green-100' : 'border-slate-300'}`}>
                    <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden flex items-center justify-center">
                        {user.userId ? (
                            <img
                                src={`${API_BASE_URL}/tree/profile/image/${user.userId}`}
                                alt="User"
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/149/149071.png"; }}
                            />
                        ) : <User size={20} className="text-slate-400" />}
                    </div>
                </div>

                {/* User Info Card */}
                <div className="mt-2 bg-white border border-slate-100 shadow-sm rounded-2xl p-3 text-center min-w-[130px]">
                    <p className="text-[10px] font-black text-slate-800 uppercase truncate px-1">{user.fullName || "Member"}</p>
                    <p className="text-[8px] font-bold text-slate-400 mt-0.5 tracking-widest uppercase italic">ID: {user.userId}</p>
                    
                    {/* 🔹 Total Downline Count Badge */}
                    <div className="mt-2 mb-1 bg-slate-900 rounded-lg py-0.5 px-2 inline-block">
                        <p className="text-[7px] font-black text-white uppercase tracking-tighter">
                            Total Downline: <span className="text-green-400">{totalDownline}</span>
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 pt-2 border-t border-slate-50">
                        <div className="flex items-center gap-0.5">
                            <span className="text-[7px] font-black text-slate-400 uppercase">L:</span>
                            <span className="text-[8px] font-black text-blue-600">{user.left ? 1 : 0}</span>
                        </div>
                        <div className="w-px h-2 bg-slate-100"></div>
                        <div className="flex items-center gap-0.5">
                            <span className="text-[7px] font-black text-slate-400 uppercase">R:</span>
                            <span className="text-[8px] font-black text-orange-500">{user.right ? 1 : 0}</span>
                        </div>
                    </div>
                </div>
                {(user.left || user.right) && currentDepth === MAX_RENDER_DEPTH && (
                    <ChevronRight size={12} className="text-slate-300 rotate-90 mt-1 animate-bounce" />
                )}
            </motion.div>

            {/* Connecting Lines */}
            {(user.left || user.right) && currentDepth < MAX_RENDER_DEPTH && (
                <div className="w-full flex flex-col items-center">
                    <div className="w-0.5 h-8 bg-slate-200" />
                    <div className="relative w-full flex justify-center">
                        <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-slate-200" />
                    </div>
                    <div className="flex w-full justify-center gap-4 mt-0">
                        <div className="flex flex-col items-center flex-1 pt-4">
                            {user.left ? (
                                <>
                                    <div className="w-0.5 h-4 bg-slate-200 -mt-4 mb-2" />
                                    <TreeNode user={user.left} onUserClick={onUserClick} currentDepth={currentDepth + 1} />
                                </>
                            ) : (
                                <div className="mt-2 px-3 py-1.5 bg-slate-50 border border-dashed border-slate-200 rounded-lg text-[7px] font-black text-slate-300 uppercase">Empty</div>
                            )}
                        </div>
                        <div className="flex flex-col items-center flex-1 pt-4">
                            {user.right ? (
                                <>
                                    <div className="w-0.5 h-4 bg-slate-200 -mt-4 mb-2" />
                                    <TreeNode user={user.right} onUserClick={onUserClick} currentDepth={currentDepth + 1} />
                                </>
                            ) : (
                                <div className="mt-2 px-3 py-1.5 bg-slate-50 border border-dashed border-slate-200 rounded-lg text-[7px] font-black text-slate-300 uppercase">Empty</div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const TreeDataModal = ({ userId, isOpen, onClose }) => {
    const [treeRootUser, setTreeRootUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState([]); 

    // ✅ FIXED: useCallback with functional update to avoid dependency warnings
    const fetchTreeData = useCallback(async (idToFetch, isBack = false) => {
        setLoading(true);
        const storedAuth = localStorage.getItem('auth');
        const token = storedAuth ? JSON.parse(storedAuth).token : null;
        if (!token) { onClose(); return; }

        try {
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            const res = await axios.get(`${API_BASE_URL}/tree/get-full-tree/${idToFetch}`, config);
            
            // 🔹 Navigation Logic: Add previous ID to history before updating root
            if (!isBack) {
                setTreeRootUser(prev => {
                    if (prev && prev.userId) {
                        setHistory(h => [...h, prev.userId]);
                    }
                    return res.data;
                });
            } else {
                setTreeRootUser(res.data);
            }
            
        } catch (err) {
            toast.error("User not found in tree");
        } finally { setLoading(false); }
    }, [onClose]); 

    const goBack = () => {
        if (history.length === 0) return;
        const previousId = history[history.length - 1];
        setHistory(prev => prev.slice(0, -1)); 
        fetchTreeData(previousId, true);
    };

    // ✅ FIXED: Added fetchTreeData to dependency array
    useEffect(() => {
        if (isOpen && userId) {
            setHistory([]); 
            fetchTreeData(userId);
        }
    }, [isOpen, userId, fetchTreeData]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3"
                onClick={onClose}
            >
                <Toaster />
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="bg-white border border-white rounded-[32px] shadow-2xl max-w-lg w-full relative overflow-hidden flex flex-col p-6 max-h-[90vh]"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header Controls */}
                    <div className="flex justify-between items-center mb-6 px-1">
                        {history.length > 0 ? (
                            <button onClick={goBack} className="flex items-center gap-2 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-xl active:scale-95 transition-all">
                                <ArrowLeftCircle size={18} />
                                <span className="text-[10px] font-black uppercase tracking-tight">Go Up</span>
                            </button>
                        ) : <div className="w-10" />}
                        
                        <button onClick={onClose} className="p-2 bg-slate-100 text-slate-400 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors">
                            <X size={16} />
                        </button>
                    </div>

                    <div className="text-center mb-8">
                        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-2 shadow-inner">
                            <Network size={24} strokeWidth={2.5} />
                        </div>
                        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">
                            Network <span className="text-indigo-600 font-extrabold">Tree</span>
                        </h2>
                        {treeRootUser && (
                            <p className="text-[8px] font-bold text-slate-400 uppercase mt-1 tracking-widest italic">Viewing: {treeRootUser.fullName}</p>
                        )}
                    </div>

                    <div className="flex-1 overflow-auto scrollbar-hide flex flex-col items-center py-4 min-h-[400px]">
                        {loading ? (
                            <div className="flex flex-col items-center gap-3 pt-20 text-indigo-600">
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Users size={32} /></motion.div>
                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Updating Genealogy...</p>
                            </div>
                        ) : treeRootUser ? (
                            <div className="w-full flex justify-center pb-10">
                                <TreeNode user={treeRootUser} onUserClick={(id) => fetchTreeData(id)} currentDepth={0} />
                            </div>
                        ) : null}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-50 text-center">
                        <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.2em]">Tip: Click child nodes to explore deeper downline</p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default TreeDataModal;