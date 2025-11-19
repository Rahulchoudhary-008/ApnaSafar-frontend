
import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaPhone, FaLock, FaUser, FaTimes } from 'react-icons/fa';

function LoginForm({ onLogin, onClose, switchToSignup }) {
  const [loginForm, setLoginForm] = useState({
    email: '',
    phone: '',
    password: '',
    isNewUser: false,
    name: ''
  });
  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verified, setVerified] = useState(false);
  const [loginPersisted, setLoginPersisted] = useState(
    localStorage.getItem('isLoggedIn') === 'true'
  );

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
      const userData = JSON.parse(localStorage.getItem('userData'));
      if (userData && onLogin) {
        onLogin(userData);
      }
      if (onClose) onClose();
    }
  }, []);

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateLoginForm = () => {
    const newErrors = {};
    
    if (!loginForm.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(loginForm.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!loginForm.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(loginForm.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    if (loginForm.isNewUser) {
      if (!loginForm.name) {
        newErrors.name = 'Name is required';
      }
      if (!loginForm.password) {
        newErrors.password = 'Password is required';
      } else if (loginForm.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendOTP = () => {
    if (!validateLoginForm()) return;
    setOtpSent(true);

    // Demo OTP
    const demoOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`Demo OTP (for testing): ${demoOTP}`);
    setOtp(demoOTP);
  };

  const verifyOTP = (enteredOTP) => {
    if (enteredOTP === otp) {
      setVerified(true);
      return true;
    }
    return false;
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    if (!otpSent) {
      sendOTP();
      return;
    }

    if (!verified) {
      const enteredOTP = e.target.otp?.value;
      if (!verifyOTP(enteredOTP)) {
        setErrors(prev => ({ ...prev, otp: 'Invalid OTP' }));
        return;
      }
    }

    const userData = {
      email: loginForm.email,
      phone: loginForm.phone,
      name: loginForm.isNewUser ? loginForm.name : 'User',
      token: 'mock-auth-token'
    };
    
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userData', JSON.stringify(userData));
    setLoginPersisted(true);
    
    if (onLogin) onLogin(userData);
    if (onClose) onClose();
  };

  if (loginPersisted) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {loginForm.isNewUser ? 'Create Account' : 'Login'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500">
            <FaTimes />
          </button>
        </div>
        
        <form onSubmit={handleLoginSubmit} className="p-4 space-y-4">
          {loginForm.isNewUser && (
            <div>
              <label className="block text-sm text-gray-600 mb-1">Full Name*</label>
              <div className="relative">
                <FaUser className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={loginForm.name}
                  onChange={handleLoginChange}
                  className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.name ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
                  placeholder="Enter your full name"
                  disabled={otpSent}
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
          )}
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email Address*</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                name="email"
                value={loginForm.email}
                onChange={handleLoginChange}
                className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.email ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
                placeholder="Enter your email"
                disabled={otpSent}
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Phone Number*</label>
            <div className="relative">
              <FaPhone className="absolute left-3 top-3 text-gray-400" />
              <input
                type="tel"
                name="phone"
                value={loginForm.phone}
                onChange={handleLoginChange}
                className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
                placeholder="Enter your phone number"
                disabled={otpSent}
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
          
          {loginForm.isNewUser && (
            <div>
              <label className="block text-sm text-gray-600 mb-1">Password*</label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.password ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
                  placeholder="Enter your password"
                  disabled={otpSent}
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
          )}

          {otpSent && !verified && (
            <div>
              <label className="block text-sm text-gray-600 mb-1">Enter OTP*</label>
              <input
                type="text"
                name="otp"
                className={`w-full p-2 border rounded focus:outline-none focus:ring-1 ${errors.otp ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
                placeholder="Enter OTP sent to your phone"
              />
              {errors.otp && <p className="text-red-500 text-xs mt-1">{errors.otp}</p>}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            {otpSent ? (verified ? 'Logged In' : 'Verify OTP & Login') : 'Send OTP'}
          </button>
          
          <p className="text-center text-sm text-gray-600">
            {loginForm.isNewUser ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => setLoginForm(prev => ({ ...prev, isNewUser: !prev.isNewUser }))}
              className="text-red-500 hover:underline"
            >
              {loginForm.isNewUser ? 'Login' : 'Sign Up'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
