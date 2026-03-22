import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { X, Landmark, CreditCard, User, Calendar, Upload, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const API_BASE_URL = "https://home-store.in/api";

const toastStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    border: '1px solid #e2e8f0',
    color: '#0f172a',
    fontWeight: 'bold',
    borderRadius: '20px',
    fontSize: '12px'
};

export default function BankKYCModal({ open, onClose }) {
    const [formData, setFormData] = useState({
        userId: '', upiId: '', bankName: '', accountNumber: '', ifsc: '',
        accountHolderName: '', pan: '', aadhaar: '', activationDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [kycStatus, setKycStatus] = useState('pending');
    const [idProofFile, setIdProofFile] = useState(null);
    const [bankProofFile, setBankProofFile] = useState(null);

    const fetchKYCData = useCallback(async () => {
        if (!open) return;
        setLoading(true);
        const authData = JSON.parse(localStorage.getItem("auth"));
        const token = authData?.token;
        const userIdFromToken = authData?.user?._id;

        if (!token) {
            toast.error("Session expired. Please login.", { style: toastStyle });
            setLoading(false);
            return;
        }

        try {
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            const response = await axios.get(`${API_BASE_URL}/kyc`, config);
            const kycData = response.data.kyc;
            setFormData({
                userId: userIdFromToken,
                upiId: kycData.upiId || '',
                bankName: kycData.bankName || '',
                accountNumber: kycData.accountNumber || '',
                ifsc: kycData.ifsc || '',
                accountHolderName: kycData.accountHolderName || '',
                pan: kycData.pan || '',
                aadhaar: kycData.aadhaar || '',
                activationDate: kycData.activationDate ? new Date(kycData.activationDate).toISOString().split('T')[0] : '',
            });
            setKycStatus(kycData.status || 'pending');
        } catch (err) {
            if (err.response?.status !== 404) {
                toast.error("Failed to load KYC.", { style: toastStyle });
            }
        } finally { setLoading(false); }
    }, [open]);

    useEffect(() => { fetchKYCData(); }, [fetchKYCData]);

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleFileChange = (e, fileType) => {
        const file = e.target.files[0];
        if (file) {
            fileType === 'idProof' ? setIdProofFile(file) : setBankProofFile(file);
            toast.success(`${fileType === 'idProof' ? 'ID' : 'Bank'} Proof Selected`, { style: toastStyle });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const token = JSON.parse(localStorage.getItem("auth"))?.token;

        try {
            const formDataPayload = new FormData();
            Object.keys(formData).forEach(key => formDataPayload.append(key, formData[key]));
            if (idProofFile) formDataPayload.append('idProofImage', idProofFile);
            if (bankProofFile) formDataPayload.append('bankProofImage', bankProofFile);

            const response = await axios.post(`${API_BASE_URL}/kyc`, formDataPayload, {
                headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${token}` }
            });
            toast.success("KYC Submitted!", { style: toastStyle });
            onClose(true);
        } catch (err) {
            toast.error(err.response?.data?.message || "Submit failed", { style: toastStyle });
        } finally { setLoading(false); }
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div 
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => onClose(false)}
                >
                    <motion.div 
                        className="bg-white border border-white rounded-[35px] shadow-2xl max-w-md w-full max-h-[85vh] overflow-y-auto scrollbar-hide relative p-6"
                        initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Bank <span className="text-green-600">KYC</span></h2>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verify your account</p>
                            </div>
                            <button onClick={() => onClose(false)} className="p-2 bg-slate-50 text-slate-400 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Status Badge */}
                        <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 border ${
                            kycStatus === 'approved' ? 'bg-green-50 border-green-100 text-green-700' :
                            kycStatus === 'rejected' ? 'bg-red-50 border-red-100 text-red-700' :
                            'bg-blue-50 border-blue-100 text-blue-700'
                        }`}>
                            {kycStatus === 'approved' ? <CheckCircle size={20}/> : kycStatus === 'rejected' ? <AlertCircle size={20}/> : <Clock size={20}/>}
                            <div className="text-xs font-black uppercase tracking-wider">Status: {kycStatus}</div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Input Groups */}
                            <div className="space-y-3">
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input type="text" name="userId" placeholder="User ID" value={formData.userId} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-green-500/20 outline-none transition-all" required/>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <input type="text" name="accountHolderName" placeholder="Holder Name" value={formData.accountHolderName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold outline-none" required/>
                                    <input type="text" name="bankName" placeholder="Bank Name" value={formData.bankName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold outline-none"/>
                                </div>

                                <div className="relative">
                                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input type="text" name="accountNumber" placeholder="Account Number" value={formData.accountNumber} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold outline-none" required/>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <input type="text" name="ifsc" placeholder="IFSC" value={formData.ifsc} onChange={handleChange} className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold outline-none uppercase" required/>
                                    <input type="text" name="upiId" placeholder="UPI ID" value={formData.upiId} onChange={handleChange} className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold outline-none"/>
                                </div>
                            </div>

                            {/* Date Section */}
                            <div className="p-4 bg-slate-50 rounded-2xl">
                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Activation Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                    <input type="date" name="activationDate" value={formData.activationDate} onChange={handleChange} className="w-full pl-6 bg-transparent text-sm font-bold outline-none" required />
                                </div>
                            </div>

                            {/* File Uploads - Compact */}
                            <div className="grid grid-cols-2 gap-3">
                                <label className="flex flex-col items-center justify-center p-3 border-2 border-dashed border-slate-100 rounded-2xl hover:bg-green-50 hover:border-green-200 transition-all cursor-pointer">
                                    <Upload size={18} className="text-slate-400 mb-1" />
                                    <span className="text-[9px] font-black text-slate-500 uppercase">ID Proof</span>
                                    <input type="file" onChange={(e) => handleFileChange(e, 'idProof')} className="hidden" />
                                </label>
                                <label className="flex flex-col items-center justify-center p-3 border-2 border-dashed border-slate-100 rounded-2xl hover:bg-green-50 hover:border-green-200 transition-all cursor-pointer">
                                    <Upload size={18} className="text-slate-400 mb-1" />
                                    <span className="text-[9px] font-black text-slate-500 uppercase">Bank Proof</span>
                                    <input type="file" onChange={(e) => handleFileChange(e, 'bankProof')} className="hidden" />
                                </label>
                            </div>

                            {/* Submit Button */}
                            <motion.button 
                                type="submit" disabled={loading}
                                className="w-full py-4 bg-slate-900 text-white rounded-[20px] font-black text-xs uppercase tracking-widest shadow-lg shadow-slate-200 disabled:opacity-50"
                                whileTap={{ scale: 0.98 }}
                            >
                                {loading ? 'Processing...' : 'Save Bank Details'}
                            </motion.button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}