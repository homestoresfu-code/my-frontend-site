import React, { useState } from "react";
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import app from "./firebaseConfig"; // ✅ Firebase config file
const auth = getAuth(app);

const SignupWithOtp = () => {
  const [formData, setFormData] = useState({
    aadhaar: "",
    mobile: "",
    otp: "",
    password: "",
    confirmPassword: "",
    seniorId: "",
    side: "left",
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const setupRecaptcha = () => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
      size: "invisible",
      callback: (response) => {
        console.log("Recaptcha verified");
      },
      "expired-callback": () => {
        setError("Recaptcha expired. Try again.");
      },
    });
  }
};


  const sendOtp = () => {
    if (!formData.mobile || formData.mobile.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    setError("");
    setLoading(true);
    setupRecaptcha();

    const appVerifier = window.recaptchaVerifier;
    const phone = "+91" + formData.mobile;

    signInWithPhoneNumber(auth, phone, appVerifier)
      .then((confirmationResult) => {
        window.confirmationResult = confirmationResult;
        setOtpSent(true);
        alert("OTP sent successfully!");
      })
      .catch((error) => {
        setError("Failed to send OTP: " + error.message);
        console.error(error);
      })
      .finally(() => setLoading(false));
  };

  const verifyOtp = () => {
    if (!formData.otp || formData.otp.length !== 6) {
      setError("Enter a 6-digit OTP");
      return;
    }

    setError("");
    setLoading(true);

    window.confirmationResult
      .confirm(formData.otp)
      .then((result) => {
        setOtpVerified(true);
        alert("OTP verified successfully!");
      })
      .catch((error) => {
        setError("Invalid OTP: " + error.message);
        console.error(error);
      })
      .finally(() => setLoading(false));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!otpVerified) {
      setError("Please verify OTP before submitting.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // ✅ Call backend API here
    console.log("User Data Submitted:", formData);
    alert("Signup complete (Backend API call pending)");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-lg border mt-10">
      <h2 className="text-xl font-bold mb-4 text-yellow-600">
        Signup - MONEY POWER
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="aadhaar"
          value={formData.aadhaar}
          onChange={handleChange}
          placeholder="Aadhaar Number"
          className="input border p-2 rounded w-full"
          required
        />
        <input
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          placeholder="Mobile Number"
          className="input border p-2 rounded w-full"
          required
        />
        {!otpSent && (
          <button
            type="button"
            onClick={sendOtp}
            className="bg-yellow-500 text-white px-4 py-2 rounded w-full"
            disabled={loading}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        )}
        {otpSent && !otpVerified && (
          <>
            <input
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              placeholder="Enter OTP"
              className="input border p-2 rounded w-full"
              required
            />
            <button
              type="button"
              onClick={verifyOtp}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          className="input border p-2 rounded w-full"
          required
        />
        <input
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          className="input border p-2 rounded w-full"
          required
        />
        <input
          name="seniorId"
          value={formData.seniorId}
          onChange={handleChange}
          placeholder="Senior User ID (optional)"
          className="input border p-2 rounded w-full"
        />
        <select
          name="side"
          value={formData.side}
          onChange={handleChange}
          className="input border p-2 rounded w-full"
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
        </select>
        <button
          type="submit"
          className="bg-yellow-600 text-white px-4 py-2 rounded w-full disabled:opacity-50"
          disabled={!otpVerified}
        >
          Register
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <div id="recaptcha-container"></div>
      </form>
    </div>
  );
};

export default SignupWithOtp;
