import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Sparkles, Tag } from "lucide-react";

const API_BASE_URL = "https://home-store.in";
const UPLOAD_PATH = "/uploads/images/";

const products = [
  { name: "Pure Sarso Oil", qty: "1 Liter", img: "sarso-oil.png", price: 300 },
  { name: "Mirchi Powder", qty: "1kg", img: "mirchi.png", price: 350 },
  { name: "Dhaniya Powder", qty: "1kg", img: "dhaniya.png", price: 250 },
  { name: "Haldi Powder", qty: "500g", img: "haldi.png", price: 163 },
  { name: "Zeera", qty: "250g", img: "Zeera.png", price: 200 },
  { name: "Chai Patti", qty: "100g", img: "chaipatti.png", price: 313 },
  { name: "Sabji Masala", qty: "100g", img: "tasty.png", price: 250 },
  { name: "Panchforan", qty: "100g", img: "panchforan.png", price: 63 },
  { name: "Garam Masala", qty: "50g", img: "garam-masala.png", price: 125 },
  { name: "Meat Masala", qty: "50g", img: "meat-masala.png", price: 125 },
  { name: "Ajwain", qty: "200g", img: "ajwain.png", price: 63 },
  { name: "Elaichi", qty: "100g", img: "elaichi.png", price: 25 },
];

const comingSoonProducts = [
  "Patrak", "Sope", "Detergent", "Shampo", "Toothpaste", "Marich", "Chaval", "Aata",
];

export default function ShoppingModal({ open, onClose }) {
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-3"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white border border-white rounded-[32px] shadow-2xl max-w-4xl w-full relative overflow-hidden flex flex-col p-5 max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 bg-slate-100 text-slate-400 rounded-full z-10">
            <X size={16} />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-2 shadow-inner">
              <ShoppingBag size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight leading-none">
              Store <span className="text-green-600">Inventory</span>
            </h2>
          </div>

          <div className="overflow-y-auto scrollbar-hide flex-1 px-1">
            {/* Grid for Products */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-white border border-slate-100 rounded-[24px] p-3 shadow-sm hover:shadow-md hover:border-green-100 transition-all flex flex-col items-center"
                >
                  <div className="w-full aspect-square bg-slate-50 rounded-2xl flex items-center justify-center mb-3 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <img 
                      src={`${API_BASE_URL}${UPLOAD_PATH}${product.img}`} 
                      alt={product.name} 
                      className="w-full h-full object-contain p-2" 
                    />
                  </div>
                  
                  <div className="w-full text-center">
                    <p className="text-[10px] font-black text-slate-800 uppercase leading-tight truncate px-1">
                      {product.name}
                    </p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase mt-0.5 tracking-widest">
                      {product.qty}
                    </p>
                    
                    <div className="mt-2 py-1.5 bg-green-50 rounded-xl flex items-center justify-center gap-1">
                      <Tag size={10} className="text-green-600" />
                      <p className="text-xs font-black text-green-700">₹{product.price}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Coming Soon Section */}
            <div className="bg-slate-50 rounded-[28px] p-5 border border-slate-100">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles size={14} className="text-amber-500" />
                <h3 className="text-xs font-black text-slate-700 uppercase tracking-widest">
                  Coming Soon Range
                </h3>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {comingSoonProducts.map((item, index) => (
                  <span 
                    key={index} 
                    className="bg-white px-4 py-1.5 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-tighter border border-slate-200 shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[7px] font-black text-slate-300 uppercase tracking-[0.3em] text-center mt-4">
            Exclusive Home-Store Quality
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}