import React, { useState, useEffect } from "react";
import { auth } from "../firebase";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function AuthForm() {
  const [isSignup, setIsSignup] = useState(true);
  const [name, setName] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [seniorId, setSeniorId] = useState("");
  const [side, setSide] = useState("left");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("Logged In User:", user.phoneNumber);
      }
    });
  }, []);

  const handleSendOtp = async () => {
    setError("");
    if (!mobile || mobile.length !== 10) {
      setError("Please enter valid 10-digit mobile number.");
      return;
    }

    try {
      window.recaptchaVerifier = new RecaptchaVerifier(
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => {
            handleSendOtp();
          },
        },
        auth
      );

      const phoneNumber = "+91" + mobile;
      const appVerifier = window.recaptchaVerifier;

      const confirmation = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
      );
      window.confirmationResult = confirmation;
      setOtpSent(true);
      setMessage("OTP sent successfully!");
    } catch (err) {
      setError("Failed to send OTP. Try again later.");
      console.error(err);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const result = await window.confirmationResult.confirm(otp);
      if (result.user) {
        setOtpVerified(true);
        setMessage("OTP verified successfully!");
      }
    } catch (err) {
      setError("Invalid OTP. Please try again.");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (!name) {
      setError("Please enter your name.");
      return;
    }

    if (!aadhaar || aadhaar.length !== 12) {
      setError("Aadhaar number must be 12 digits.");
      return;
    }

    if (!password || password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!otpVerified) {
      setError("Please verify OTP before signing up.");
      return;
    }

    const payload = {
      name,
      aadhaar,
      mobile: "+91" + mobile,
      password,
      seniorId,
      side,
    };
    console.log("Signup Payload:", payload);
    alert("Signup successful (demo)! Backend connect karna baaki hai.");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    if (!userId || !password) {
      setError("User ID and password required.");
      return;
    }

    console.log("Login Payload:", { userId, password });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100">
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md space-y-6">
        <h2 className="text-2xl font-bold text-center text-yellow-700">
          {isSignup ? "Create MONEY POWER Account" : "Login to MONEY POWER"}
        </h2>

        <div className="flex justify-center gap-4">
          <button
            className={`px-4 py-2 rounded ${
              isSignup
                ? "bg-yellow-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setIsSignup(true)}
          >
            Signup
          </button>
          <button
            className={`px-4 py-2 rounded ${
              !isSignup
                ? "bg-yellow-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setIsSignup(false)}
          >
            Login
          </button>
        </div>

        {isSignup ? (
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />

            <input
              type="text"
              placeholder="Aadhaar Number"
              maxLength={12}
              value={aadhaar}
              onChange={(e) => setAadhaar(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />

            <div className="flex">
              <span className="px-3 flex items-center bg-gray-200 border border-r-0 rounded-l text-gray-600">
                +91
              </span>
              <input
                type="text"
                placeholder="Mobile Number"
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full p-2 border border-l-0 rounded-r"
                required
              />
            </div>

            {!otpSent ? (
              <button
                type="button"
                className="bg-yellow-500 w-full py-2 rounded text-white"
                onClick={handleSendOtp}
              >
                Send OTP
              </button>
            ) : !otpVerified ? (
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full p-2 border rounded"
                  required
                />
                <button
                  type="button"
                  className="bg-green-500 w-full py-2 rounded text-white"
                  onClick={handleVerifyOtp}
                >
                  Verify OTP
                </button>
              </div>
            ) : (
              <p className="text-green-600 text-center">OTP Verified</p>
            )}

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border rounded"
                required
              />
              <span
                className="absolute right-3 top-2 cursor-pointer text-sm text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />

            <input
              type="text"
              placeholder="Senior User ID (optional)"
              value={seniorId}
              onChange={(e) => setSeniorId(e.target.value)}
              className="w-full p-2 border rounded"
            />

            <select
              value={side}
              onChange={(e) => setSide(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="left">Left</option>
              <option value="right">Right</option>
            </select>

            <button
              type="submit"
              className="bg-yellow-600 text-white w-full py-2 rounded hover:bg-yellow-700"
            >
              Create Account
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="User ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full p-2 border rounded"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border rounded"
                required
              />
              <span
                className="absolute right-3 top-2 cursor-pointer text-sm text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            <button
              type="submit"
              className="bg-yellow-600 text-white w-full py-2 rounded hover:bg-yellow-700"
            >
              Login
            </button>
          </form>
        )}

        {message && <p className="text-green-600 text-center">{message}</p>}
        {error && <p className="text-red-600 text-center">{error}</p>}

        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}
