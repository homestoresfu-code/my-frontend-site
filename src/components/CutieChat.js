import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FaMicrophone, FaStopCircle, FaTimes, FaPaperPlane, FaVolumeUp, FaVolumeMute, FaRobot } from "react-icons/fa";
import toast from 'react-hot-toast';

const API_BASE_URL = "https://home-store.in/api";

const removeEmojis = (text) => {
    if (!text || typeof text !== 'string') return ""; 
    const emojiRegex = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;
    return text.replace(emojiRegex, '').trim();
};

const ThinkingIndicator = () => (
    <div className="flex items-center space-x-2 p-4 bg-slate-100/80 backdrop-blur-sm mr-auto max-w-[100px] rounded-2xl rounded-bl-none border border-slate-200 shadow-sm">
        {[0, 1, 2].map((i) => (
            <motion.div
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                className="w-1.5 h-1.5 bg-slate-400 rounded-full"
            />
        ))}
    </div>
);

export default function CutieChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [user, setUser] = useState(null); 
  const [lastMessageId, setLastMessageId] = useState(null); 

  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isChatOpen) scrollToBottom();
  }, [messages, isChatOpen]);
  
  useEffect(() => {
    try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));
    } catch (e) { console.error(e); }
  }, []); 

  const speakReply = useCallback((replyText) => {
    if (!isSoundOn) return; 
    const textToSpeak = removeEmojis(replyText);
    if (!textToSpeak) return; 
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    }
    synthRef.current.cancel(); 
    synthRef.current.speak(utterance);
  }, [isSoundOn, selectedVoice]);

  const handleSendMessage = useCallback(async (e, messageFromVoice) => {
    if (e) e.preventDefault();
    const msg = messageFromVoice || input.trim();
    if (!msg || !user) return;

    const newMessage = { text: msg, sender: "user", id: Date.now() };
    setMessages((prev) => [...prev, newMessage]);
    setLastMessageId(newMessage.id);
    setInput("");
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token"); 
      const res = await axios.post(`${API_BASE_URL}/cutie/chat`, 
        { userMessage: msg, userId: user._id || user.userId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const replyMessage = { text: res.data.reply, sender: "cutie", id: Date.now() + 1 };
      setMessages((prev) => [...prev, replyMessage]);
      setLastMessageId(replyMessage.id);
      speakReply(res.data.reply);
    } catch (error) {
      const errMsg = "Server connection issue. Please try again.";
      setMessages((prev) => [...prev, { text: errMsg, sender: "cutie", id: Date.now() + 1 }]);
    } finally { setIsLoading(false); }
  }, [input, speakReply, user]);

  useEffect(() => {
    if ("SpeechRecognition" in window || "webkitSpeechRecognition" in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = "hi-IN";
      recognitionRef.current.onresult = (e) => handleSendMessage(null, e.results[0][0].transcript);
      recognitionRef.current.onend = () => setIsRecording(false);
    }
    const populateVoices = () => {
      const voiceList = synthRef.current.getVoices();
      setVoices(voiceList);
      setSelectedVoice(voiceList.find(v => v.lang.includes("hi")) || voiceList[0]);
    };
    synthRef.current.onvoiceschanged = populateVoices;
    populateVoices();
  }, [handleSendMessage]);

  return (
    <>
      {/* Premium Floating Button */}
      {!isChatOpen && (
        <motion.button
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-slate-900 text-white rounded-2xl shadow-2xl flex items-center justify-center border border-white/20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent" />
          <FaRobot size={28} className="relative z-10" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-indigo-400/20 rounded-full"
          />
        </motion.button>
      )}

      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 100, scale: 0.9, filter: "blur(10px)" }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-[400px] h-[600px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-slate-100 flex flex-col overflow-hidden"
          >
            {/* Elegant Header */}
            <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <FaRobot size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest">Cutie AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-slate-400">Online & Ready</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setIsSoundOn(!isSoundOn)} className="p-2.5 bg-white/10 rounded-xl hover:bg-white/20 transition-all">
                  {isSoundOn ? <FaVolumeUp size={16} /> : <FaVolumeMute size={16} />}
                </button>
                <button onClick={() => setIsChatOpen(false)} className="p-2.5 bg-white/10 rounded-xl hover:bg-red-500 transition-all">
                  <FaTimes size={16} />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 scroll-smooth scrollbar-hide">
              {messages.length === 0 && (
                <div className="text-center py-20">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaRobot className="text-slate-300 text-2xl" />
                  </div>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em]">Start a conversation</p>
                </div>
              )}
              
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`p-4 max-w-[85%] text-sm font-medium shadow-sm ${
                    msg.sender === "user" 
                      ? "bg-slate-900 text-white rounded-2xl rounded-tr-none" 
                      : "bg-white text-slate-800 rounded-2xl rounded-tl-none border border-slate-100"
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && <ThinkingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Premium Input Form */}
            <div className="p-6 bg-white border-t border-slate-50">
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="w-full p-4 pr-12 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-slate-900/5 transition-all text-sm font-bold text-slate-800 placeholder-slate-400"
                    placeholder="Type a message..."
                    disabled={!user || isLoading}
                  />
                  <button
                    type="button"
                    onClick={isRecording ? () => { if (recognitionRef.current) recognitionRef.current.stop(); } : () => { setIsRecording(true); if (recognitionRef.current) recognitionRef.current.start(); }}
                    className={`absolute right-2 top-2 p-2 rounded-xl transition-all ${isRecording ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-slate-900'}`}
                  >
                    {isRecording ? <FaStopCircle size={20} /> : <FaMicrophone size={20} />}
                  </button>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-900/20 disabled:opacity-50"
                >
                  <FaPaperPlane size={18} />
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}