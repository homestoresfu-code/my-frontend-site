import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Menu, X, Star, Sparkles, ArrowRight, ShoppingBag, ShieldCheck, Zap, Gift, BadgePercent, Calendar, Package, Droplets, CheckCircle2, Leaf, HeartPulse, Microscope, Users } from "lucide-react"; 
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from "framer-motion";

// Components & Assets
import { Button } from "./ui/button";
import homeStoreLogo from "../assets/logo.png";           
import heroImage from "../assets/hero-spices.jpg";        
import pureOilImage from "../assets/pure-oil.jpg";         
import turmericImage from "../assets/turmeric.jpg";       
import chiliImage from "../assets/chili-powder.jpg";     
import corianderImage from "../assets/coriander.jpg";     
import zeeraImage from '../assets/zeera.png';
import chaipatti from '../assets/chaipatti.png';
import tasty from '../assets/tasty.png';
import panchforan from '../assets/panchforan.png';
import garammasala from '../assets/garam-masala.png';
import meatmasala from '../assets/meat-masala.png';
import ajwain from '../assets/ajwain.png';
import elaichi from '../assets/elaichi.png';

// ----------------------------------------------------------------------------------
// STYLES & ANIMATIONS
// ----------------------------------------------------------------------------------
const CustomStyles = () => (
  <style>
    {`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      overflow-x: hidden;
    }

    .glass-card {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.6);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.08);
    }

    .product-title {
      font-weight: 600;
      letter-spacing: 0.01em;
      line-height: 1.2;
    }

    .text-shimmer {
      background: linear-gradient(90deg, #111827 0%, #22c55e 50%, #111827 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 3s linear infinite;
    }
    @keyframes shimmer { to { background-position: 200% center; } }
    
    .premium-offer-btn {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      transition: all 0.4s ease;
    }
    .premium-offer-btn::after {
      content: "";
      position: absolute;
      top: -50%;
      left: -60%;
      width: 40px;
      height: 200%;
      background: rgba(255, 255, 255, 0.4);
      transform: rotate(35deg);
      animation: buttonShine 2.5s infinite;
    }
    @keyframes buttonShine {
      0% { left: -60%; }
      30% { left: 140%; }
      100% { left: 140%; }
    }

    .floating-badge {
      animation: float 4s ease-in-out infinite;
    }
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
    `}
  </style>
);

const Tilt = ({ children, intensity = 12 }) => {
  const ref = useRef(null);
  const handleMove = (e) => {
    if (window.innerWidth < 768) return; 
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg)`;
  };
  const handleLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave} className="transition-transform duration-300 ease-out" style={{ transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
};

// ----------------------------------------------------------------------------------
// MODALS & NAVIGATION
// ----------------------------------------------------------------------------------
const OfferModal = ({ onClose }) => (
  <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl flex items-center justify-center z-[200] p-4">
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }} 
      exit={{ scale: 0.9, opacity: 0 }} 
      className="glass-card max-w-md w-full rounded-[30px] md:rounded-[40px] p-5 md:p-8 text-center relative border-4 border-green-400 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-green-500 to-yellow-400"></div>
      
      <button onClick={onClose} className="absolute top-3 right-3 md:top-5 md:right-5 text-slate-400 hover:text-red-500 transition-colors bg-slate-100 p-1.5 rounded-full"><X size={18}/></button>
      
      <motion.div 
        animate={{ y: [0, -8, 0] }} 
        transition={{ repeat: Infinity, duration: 3 }} 
        className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-green-100 rounded-full mb-3 md:mb-4 border-2 border-white shadow-lg"
      >
        <Gift className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
      </motion.div>

      <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-1 tracking-tighter uppercase leading-none">New Deal <span className="text-green-600 italic">2026</span></h2>
      <p className="text-slate-600 font-extrabold mb-4 md:mb-5 text-[10px] flex items-center justify-center gap-2 uppercase tracking-widest">
        <Calendar size={14} className="text-red-500" /> Best offer for new Member!
      </p>
      
      <div className="flex flex-col items-center justify-center mb-5 md:mb-6 bg-gradient-to-br from-green-50 to-white p-4 md:p-5 rounded-[25px] md:rounded-[30px] border border-green-100 shadow-inner">
        <div className="relative">
            <span className="text-slate-300 line-through text-lg md:text-xl font-black italic absolute -top-3 -left-4 md:-top-4 md:-left-6">₹1500</span>
            <div className="flex items-baseline gap-1">
                <span className="text-5xl md:text-6xl font-black text-green-600 tracking-tighter">₹1000</span>
                <span className="text-sm md:text-lg font-black text-slate-900 uppercase italic">/One Time</span>
            </div>
        </div>
        <div className="bg-red-600 text-white text-[9px] md:text-[10px] font-black px-3 md:px-4 py-1 md:py-1.5 rounded-full mt-2 md:mt-3 uppercase tracking-widest animate-pulse">
            ACTIVATION DEAL FOR NEW USERS
        </div>
      </div>

      <div className="space-y-3 md:space-y-4 mb-6 md:mb-8 text-left">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center shrink-0 shadow-md"><BadgePercent size={16} className="text-slate-900"/></div>
            <div>
              <h4 className="font-black text-slate-900 text-[10px] md:text-[11px] uppercase">Lifetime 20% Discount</h4>
              <p className="text-[9px] font-bold text-slate-500">20% discount on every order for life!</p>
            </div>
        </div>
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center shrink-0 shadow-md"><Zap size={16} className="text-white"/></div>
            <div>
              <h4 className="font-black text-slate-900 text-[10px] md:text-[11px] uppercase">Exclusive Access</h4>
              <p className="text-[9px] font-bold text-slate-500">Early access to Rice, Wheat & Soap.</p>
            </div>
        </div>
      </div>

      <Link to="/signup" onClick={onClose}>
        <Button className="w-full h-12 md:h-14 bg-slate-900 text-white rounded-[16px] md:rounded-[18px] font-black text-base md:text-lg shadow-xl hover:bg-green-600 transition-all flex items-center justify-center gap-3">
           ACTIVATE NOW <ArrowRight size={18} strokeWidth={3}/>
        </Button>
      </Link>
    </motion.div>
  </div>
);

const Header = ({ setShowOfferModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? "py-2 md:py-2 bg-white/90 backdrop-blur-xl shadow-md" : "py-4 md:py-6 bg-transparent"}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <motion.img whileHover={{ scale: 1.05 }} src={homeStoreLogo} alt="Logo" className="h-8 md:h-14 cursor-pointer" onClick={() => navigate("/")} />
        
        <nav className="hidden lg:flex items-center space-x-10">
          {["Home", "Products"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-black uppercase tracking-widest text-slate-600 hover:text-green-600 transition-colors">{item}</a>
          ))}
          
          <motion.button 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            onClick={() => setShowOfferModal(true)} 
            className="premium-offer-btn flex items-center gap-2 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-green-200"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" /> 
            New Year Offer (50% Off)
          </motion.button>

          <a href="#plans" className="text-xs font-black uppercase tracking-widest text-slate-600 hover:text-green-600 transition-colors">Plans</a>
          <a href="#about" className="text-xs font-black uppercase tracking-widest text-slate-600 hover:text-green-600 transition-colors">About</a>
        </nav>

        <div className="hidden lg:flex items-center space-x-3">
          <Link to="/login" className="px-5 py-2 text-[10px] font-black border border-slate-200 rounded-full hover:bg-slate-50 transition-all uppercase">Login</Link>
          <Link to="/signup" className="px-6 py-2.5 bg-green-600 text-white text-[10px] font-black rounded-full shadow-lg shadow-green-100 hover:scale-105 transition-all uppercase">Sign Up</Link>
        </div>

        <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 text-slate-900 bg-slate-50 rounded-xl border border-slate-200 shadow-sm">
            <Menu size={20} />
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: "100%" }} 
            animate={{ x: 0 }} 
            exit={{ x: "100%" }} 
            className="fixed inset-0 h-screen w-screen bg-white z-[200] p-6 flex flex-col overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-8">
               <img src={homeStoreLogo} alt="Logo" className="h-8" />
               <button onClick={() => setIsMenuOpen(false)} className="p-3 bg-slate-100 rounded-full"><X size={20}/></button>
            </div>
            
            <nav className="flex flex-col space-y-6 flex-grow">
              {["Home", "Products", "About", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-3xl font-black text-slate-900 uppercase">{item}</a>
              ))}
              <button onClick={() => { setShowOfferModal(true); setIsMenuOpen(false); }} className="w-full h-16 bg-green-50 text-green-600 rounded-2xl font-black text-xl uppercase border-2 border-green-600">OFFERS</button>
            </nav>

            <div className="mt-auto space-y-4 pb-10">
               <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block">
                  <button className="w-full h-14 bg-slate-100 text-slate-900 rounded-2xl font-black text-lg uppercase tracking-widest">Login</button>
               </Link>
               <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="block">
                  <button className="w-full h-16 bg-green-600 text-white rounded-2xl font-black text-xl uppercase tracking-widest shadow-xl shadow-green-200">Sign Up Free</button>
               </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// ----------------------------------------------------------------------------------
// MONTHLY PACKAGE & ID GREEN
// ----------------------------------------------------------------------------------
const MembershipPlans = () => {
  const monthlyItems = [
    { n: "Pure Sarso Oil", w: "4L", p: "Inc." },
    { n: "Mirchi Powder", w: "500g", p: "Inc." },
    { n: "Dhaniya Powder", w: "1kg", p: "Inc." },
    { n: "Haldi Powder", w: "250g", p: "Inc." },
    { n: "Zeera Powder", w: "250g", p: "Inc." },
    { n: "Chai Patti", w: "250g", p: "Inc." },
    { n: "Tasty Masala", w: "100g", p: "Inc." },
    { n: "Panchforan", w: "100g", p: "Inc." },
    { n: "Garam Masala", w: "50g", p: "Inc." },
    { n: "Meat Masala", w: "50g", p: "Inc." },
    { n: "Ajwain", w: "100g", p: "Inc." },
    { n: "Elaichi", w: "N/A", p: "Inc." },
    { n: "Namak", w: "1kg", p: "Inc." },
    { n: "Patraka", w: "N/A", p: "Inc." },
  ];

  return (
    <section id="plans" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-green-600 font-black text-xs uppercase tracking-[0.3em]">Save Big</span>
          <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase mt-2">Special Packages</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Tilt intensity={8}>
            <div className="glass-card p-6 md:p-10 rounded-[40px] border-2 border-green-500/30 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 bg-green-600 text-white px-8 py-2 rounded-bl-[30px] font-black text-[10px] uppercase tracking-widest">Premium Selection</div>
              <div className="mb-8">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6"><Droplets className="text-green-600 w-8 h-8" /></div>
                <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase mb-2">ID <span className="text-green-600">GREEN</span></h3>
                <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Pure Oil Special Pack + Tasy Masala</p>
              </div>
              <div className="bg-white/50 rounded-3xl p-6 border border-green-100 flex-grow">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-green-50">
                   <span className="font-black text-slate-800 uppercase text-sm">Product</span>
                   <span className="font-black text-slate-800 uppercase text-sm">Details</span>
                </div>
                <div className="flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-lg font-black text-slate-900">Pure Sarso Oil + Tasy Masala</span>
                      <span className="text-xs font-bold text-slate-400">100% Natural & Pure</span>
                   </div>
                   <div className="text-right">
                      <span className="block text-xl font-black text-green-600">1 Liter + 100g</span>
                      <span className="block text-2xl font-black text-slate-900">₹500</span>
                   </div>
                </div>
              </div>
              <Button className="w-full h-16 bg-slate-900 hover:bg-green-600 text-white rounded-2xl font-black uppercase tracking-widest mt-8 transition-all">Order ID Green <ArrowRight className="ml-2" size={18} /></Button>
            </div>
          </Tilt>

          <Tilt intensity={8}>
            <div className="glass-card p-6 md:p-10 rounded-[40px] border-2 border-blue-500/30 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 bg-blue-600 text-white px-8 py-2 rounded-bl-[30px] font-black text-[10px] uppercase tracking-widest">Best Value</div>
              <div className="mb-8">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6"><Package className="text-blue-600 w-8 h-8" /></div>
                <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase mb-2 text-shimmer">MONTHLY <span className="text-blue-600 italic">PLAN</span></h3>
                <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Full Kitchen Setup (All Spices)</p>
              </div>
              <div className="bg-white/50 rounded-3xl p-6 border border-blue-100 flex-grow">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-blue-50">
                      <th className="pb-3 font-black text-slate-800 uppercase text-[10px]">Item</th>
                      <th className="pb-3 font-black text-slate-800 uppercase text-[10px] text-center">Weight</th>
                      <th className="pb-3 font-black text-slate-800 uppercase text-[10px] text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {monthlyItems.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 text-xs font-bold text-slate-700">{item.n}</td>
                        <td className="py-2.5 text-xs font-black text-blue-600 text-center">{item.w}</td>
                        <td className="py-2.5 text-xs font-black text-slate-900 text-right">{item.p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 pt-6 border-t-2 border-dashed border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-black text-slate-500 uppercase">Total Combo Price</span>
                  <span className="text-3xl font-black text-slate-900">₹2,500</span>
                </div>
                <Button className="w-full h-16 bg-blue-600 hover:bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest mt-4 transition-all">Book Monthly Pack <ArrowRight className="ml-2" size={18} /></Button>
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
};

const Hero = () => (
  <section id="home" className="relative min-h-screen pt-32 md:pt-40 pb-20 flex items-center justify-center bg-white overflow-hidden">
    <div className="absolute inset-0 z-0 overflow-hidden">
      <img src={heroImage} className="w-full h-full object-cover opacity-20 scale-110" alt="bg" />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-[#F7F9FC]" />
    </div>
    <div className="container mx-auto px-4 text-center relative z-10">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-block px-5 md:px-6 py-2 bg-green-100 text-green-700 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-6 md:mb-8">Premium Choice</motion.div>
      <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-9xl font-black tracking-tighter text-shimmer mb-4 md:mb-6 leading-tight">HOME-STORE</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-lg md:text-3xl font-black text-slate-800 max-w-3xl mx-auto leading-tight uppercase mb-8 md:mb-10 px-2">
        Premium Spices & <span className="text-green-600">Pure Oils</span> <br className="hidden md:block"/> Sourced Directly From Farmers
      </motion.p>
      <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
        <a href="#products"><Button className="h-14 md:h-16 px-10 md:px-12 bg-slate-900 text-white rounded-[20px] font-black text-base md:text-lg shadow-2xl hover:bg-green-600 transition-all flex items-center gap-2">EXPLORE PRODUCTS <ArrowRight size={20}/></Button></a>
      </div>
    </div>
  </section>
);

const ProductCard = ({ name, description, image, rating, quantity, price }) => (
  <Tilt>
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card rounded-[30px] md:rounded-[35px] p-3 md:p-4 group h-full flex flex-col">
      <div className="relative h-52 md:h-64 rounded-[25px] overflow-hidden mb-4 md:mb-5">
        <img src={image} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" alt={name} />
        <div className="absolute top-3 right-3 px-3 py-1 bg-white/95 backdrop-blur-md rounded-full text-[9px] font-bold text-slate-800 shadow-sm border border-slate-50">{quantity}</div>
      </div>
      <div className="flex flex-col flex-grow px-2">
        <div className="flex items-center gap-1 mb-1 md:mb-2">
          {[...Array(5)].map((_, i) => (<Star key={i} size={12} className={i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-100"} />))}
          <span className="text-[9px] font-semibold text-slate-400 ml-1 tracking-tight">({rating})</span>
        </div>
        <h3 className="product-title text-lg md:text-xl text-slate-800 mt-1 mb-2 group-hover:text-green-600 transition-colors uppercase">{name}</h3>
        <p className="text-[10px] md:text-[11px] text-slate-500 font-medium mb-4 md:mb-5 line-clamp-2 leading-relaxed">{description}</p>
      </div>
      <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-slate-50 mt-auto">
        <div className="flex flex-col"><span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Price</span><span className="text-xl md:text-2xl font-extrabold text-slate-900">₹{price}</span></div>
        <button className="w-10 h-10 md:w-12 md:h-12 bg-slate-900 text-white rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-green-600 transition-all shadow-lg active:scale-95"><ShoppingBag size={18}/></button>
      </div>
    </motion.div>
  </Tilt>
);

const Products = () => {
  const products = [
    { name: "Pure Sarso Oil", description: "100% pure and natural cooking oil extracted from premium mustard seeds.", image: pureOilImage, rating: 5, quantity: "1 Liter", price: 300 },
    { name: "Mirchi Powder", description: "Vibrant red chili powder with perfect heat balance for authentic taste.", image: chiliImage, rating: 5, quantity: "1kg", price: 350 },
    { name: "Dhaniya Powder", description: "Freshly ground coriander powder with aromatic fragrance and rich flavor.", image: corianderImage, rating: 4.5, quantity: "1kg", price: 250 },
    { name: "Haldi Powder", description: "Fresh ground turmeric powder with rich golden color and health benefits.", image: turmericImage, rating: 5, quantity: "500g", price: 163 },
    { name: "Zeera Powder", description: "Aromatic cumin powder with warm, earthy flavor.", image: zeeraImage, rating: 5, quantity: "200g", price: 200 },
    { name: "Chai Patti", description: "Premium tea leaves for a rich and flavorful cup of tea.", image: chaipatti, rating: 4.5, quantity: "250g", price: 313 },
    { name: "Tasty Masala", description: "A special blend of spices to enhance the flavor of your dishes.", image: tasty, rating: 5, quantity: "100g", price: 250 },
    { name: "Panchforan", description: "Aromatic five-spice blend for authentic Indian cooking.", image: panchforan, rating: 4.5, quantity: "100g", price: 63 },
  ];
  return (
    <section id="products" className="py-20 md:py-32 bg-[#F7F9FC]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-20">
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} className="inline-block px-4 md:px-5 py-2 bg-green-50 text-green-700 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest border border-green-100 mb-4 md:mb-6">Our Collection</motion.div>
          <h2 className="text-4xl md:text-8xl font-black text-slate-900 tracking-tighter uppercase">Authentic <span className="text-green-600">Taste</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">{products.map((p, i) => <ProductCard key={i} {...p} />)}</div>
      </div>
    </section>
  );
};

const UpcomingProducts = () => {
  const upcoming = ["Soap", "Detergent Powder", "Shampoo", "Toothpaste", "Black Pepper", "Rice (Chaval)", "Wheat Flour (Aata)"];
  return (
    <section className="py-20 md:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <span className="px-5 py-2 bg-yellow-100 text-yellow-700 rounded-full text-[10px] font-black tracking-widest uppercase mb-4 md:mb-6 inline-block">Coming Soon</span>
          <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter">FUTURE ARRIVALS</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4">
          {upcoming.map((item, i) => (
            <motion.div key={i} whileHover={{ y: -5, scale: 1.02 }} className="glass-card p-4 md:p-6 rounded-[20px] md:rounded-[30px] text-center border border-slate-100"><h4 className="font-black text-slate-900 text-xs md:text-sm uppercase tracking-tight">{item}</h4></motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------------------
// UPDATED ABOUT SECTION (Mobile Card UI + Desktop Floating UI)
// ----------------------------------------------------------------------------------
const About = () => {
  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return; 
    const { clientX, clientY } = e;
    const moveX = clientX / window.innerWidth - 0.5;
    const moveY = clientY / window.innerHeight - 0.5;
    mouseX.set(moveX * 50);
    mouseY.set(moveY * 50);
  };

  const badges = [
    { icon: <Leaf size={16} />, text: "100% Organic", top: "10%", left: "-15%", delay: 0 },
    { icon: <Users size={16} />, text: "Direct from Farmers", top: "40%", left: "105%", delay: 0.2 },
    { icon: <Microscope size={16} />, text: "Lab Tested", top: "80%", left: "-10%", delay: 0.4 },
    { icon: <HeartPulse size={16} />, text: "Premium Quality", top: "70%", left: "95%", delay: 0.6 },
  ];

  return (
    <section id="about" onMouseMove={handleMouseMove} className="py-20 md:py-32 bg-[#F7F9FC] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
          <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}>
            <span className="text-green-600 font-black text-xs tracking-widest uppercase">Our Philosophy</span>
            <h2 className="text-5xl md:text-8xl font-black text-slate-900 mt-3 md:mt-4 mb-6 md:mb-8 tracking-tighter uppercase leading-[0.9]">PURE <br/> COMMITMENT.</h2>
            <motion.p className="text-base md:text-xl font-bold text-slate-500 leading-relaxed mb-8 md:mb-10 italic border-l-4 border-green-500 pl-6 text-shimmer">
              "HOME-STORE is dedicated to providing pure, high-quality spices and oils sourced ethically from trusted farmers."
            </motion.p>
            <div className="hidden md:flex gap-4">
               <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                  <ShieldCheck className="text-green-600" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">Certified Quality</span>
               </div>
               <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                  <Leaf className="text-green-600" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">Zero Additives</span>
               </div>
            </div>
          </motion.div>

          <div className="relative p-0 md:p-10">
            {/* MOBILE UI - CARD STYLE (Matches Screenshot) */}
            <div className="md:hidden block bg-white rounded-[40px] shadow-2xl overflow-hidden border border-white">
                <div className="h-64 w-full relative">
                    <img src={heroImage} className="w-full h-full object-cover" alt="Spices" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-5 left-6 text-white font-black text-2xl uppercase italic">Premium Spices</div>
                </div>
                <div className="p-6 grid grid-cols-2 gap-3 bg-white">
                    {badges.map((badge, idx) => (
                        <div key={idx} className="bg-slate-50 border border-slate-100 rounded-3xl p-4 flex flex-col items-center justify-center text-center gap-2 h-28 shadow-sm">
                             <div className="text-green-600 bg-white p-2 rounded-xl shadow-sm">{badge.icon}</div>
                             <span className="text-[9px] font-black text-slate-800 uppercase leading-none tracking-tighter">{badge.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* DESKTOP UI - FLOATING STYLE (Untouched) */}
            <motion.div style={{ x: mouseX, y: mouseY }} className="hidden md:block relative z-10 aspect-square bg-white p-2 rounded-[60px] shadow-2xl overflow-visible group">
              <div className="w-full h-full rounded-[50px] overflow-hidden relative">
                 <img src={heroImage} className="w-full h-full object-cover scale-125 group-hover:scale-110 transition-transform duration-1000" alt="about"/>
                 <div className="absolute inset-0 bg-green-900/10 mix-blend-multiply" />
              </div>
              {badges.map((badge, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: badge.delay, type: "spring" }} style={{ top: badge.top, left: badge.left }} className="absolute z-20 flex items-center gap-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-white whitespace-nowrap floating-badge">
                  <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center text-green-600">{badge.icon}</div>
                  <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{badge.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-20 md:py-32 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12 md:mb-20"><span className="text-slate-400 font-black text-xs tracking-widest uppercase">Connect</span><h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase mt-2 md:mt-4">GET IN TOUCH</h2></div>
      <div className="grid md:grid-cols-3 gap-4 md:gap-6">
        {[
          { icon: <Mail className="text-green-600"/>, title: "Email Us", info: "homestore@gmail.com", link: "mailto:homestore@gmail.com" },
          { icon: <Phone className="text-green-600"/>, title: "Call Us", info: "+91 7322884609", link: "tel:+91 7322884609" },
          { icon: <MapPin className="text-green-600"/>, title: "Location", info: "Bihar, India", link: "#" }
        ].map((c, i) => (
          <motion.a key={i} href={c.link} className="glass-card p-8 md:p-12 rounded-[30px] md:rounded-[40px] text-center flex flex-col items-center hover-lift border border-transparent hover:border-green-100">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-6 md:mb-8">{c.icon}</div>
            <h4 className="font-black text-slate-900 text-xl md:text-2xl mb-2 uppercase tracking-tighter">{c.title}</h4>
            <p className="font-bold text-slate-500 uppercase text-[10px] md:text-xs tracking-tight">{c.info}</p>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-900 text-white py-12 md:py-20 rounded-t-[40px] md:rounded-t-[80px]">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-20">
        <div className="col-span-2 md:col-span-1"><img src={homeStoreLogo} alt="Logo" className="h-10 md:h-12 mb-4 md:mb-6 brightness-200" /><p className="text-slate-400 text-xs md:text-sm font-bold leading-relaxed uppercase tracking-tighter">Pure Quality Spices directly from the farms of India.</p></div>
        <div><h4 className="font-black text-white text-xs tracking-widest uppercase mb-4 md:mb-6">Company</h4><ul className="space-y-3 text-slate-400 text-xs font-black uppercase tracking-tighter"><li><a href="#about" className="hover:text-green-400">About Us</a></li><li><a href="#products" className="hover:text-green-400">Products</a></li></ul></div>
        <div><h4 className="font-black text-white text-xs tracking-widest uppercase mb-4 md:mb-6">Support</h4><ul className="space-y-3 text-slate-400 text-xs font-black uppercase tracking-tighter"><li><Link to="/admin-login" className="hover:text-green-400">Admin Login</Link></li><li><a href="#contact" className="hover:text-green-400">Contact</a></li></ul></div>
        <div><h4 className="font-black text-white text-xs tracking-widest uppercase mb-4 md:mb-6">Social</h4><div className="flex space-x-6"><a href="https://www.youtube.com/@HOME-STORE-1" target="_blank" className="hover:text-red-600 transition-colors"><Youtube size={24}/></a><a href="https://www.instagram.com/home_store245" target="_blank" className="hover:text-pink-600 transition-colors"><Instagram size={24}/></a></div></div>
      </div>
      <div className="pt-8 md:pt-10 border-t border-slate-800 text-center text-[9px] md:text-[10px] font-black text-slate-500 tracking-[0.3em] uppercase">© {new Date().getFullYear()} HOME-STORE PRIVATE LIMITED. ALL RIGHTS RESERVED.</div>
    </div>
  </footer>
);

const HomePage = () => {
  const [showOfferModal, setShowOfferModal] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShowOfferModal(true), 3000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans selection:bg-green-600 selection:text-white">
      <CustomStyles /><Header setShowOfferModal={setShowOfferModal} /><main><Hero /><MembershipPlans /><Products /><UpcomingProducts /><About /><Contact /></main><Footer />
      <AnimatePresence>{showOfferModal && <OfferModal onClose={() => setShowOfferModal(false)} />}</AnimatePresence>
    </div>
  );
};

export default HomePage;