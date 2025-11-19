// import React, { useState, useEffect } from 'react';
// import { FaEnvelope, FaPhone, FaLock, FaUser, FaTimes, FaCheck } from 'react-icons/fa';

// export const AuthForm = ({ onLogin, onClose, switchToSignup }) => {
//   const [loginForm, setLoginForm] = useState({
//     email: '',
//     phone: '',
//     password: '',
//     isNewUser: false,
//     name: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState('');
//   const [verified, setVerified] = useState(false);
//   const [loginPersisted, setLoginPersisted] = useState(
//     localStorage.getItem('isLoggedIn') === 'true'
//   );

//   // Check for existing login on component mount
//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
//     if (isLoggedIn) {
//       const userData = JSON.parse(localStorage.getItem('userData'));
//       if (userData) {
//         onLogin(userData);
//         onClose();
//       }
//     }
//   }, []);

//   const handleLoginChange = (e) => {
//     const { name, value } = e.target;
//     setLoginForm(prev => ({
//       ...prev,
//       [name]: value
//     }));
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateLoginForm = () => {
//     const newErrors = {};
    
//     if (!loginForm.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(loginForm.email)) {
//       newErrors.email = 'Email is invalid';
//     }
    
//     if (!loginForm.phone) {
//       newErrors.phone = 'Phone number is required';
//     } else if (!/^\d{10}$/.test(loginForm.phone)) {
//       newErrors.phone = 'Phone number must be 10 digits';
//     }
    
//     if (loginForm.isNewUser) {
//       if (!loginForm.name) {
//         newErrors.name = 'Name is required';
//       }
//       if (!loginForm.password) {
//         newErrors.password = 'Password is required';
//       } else if (loginForm.password.length < 6) {
//         newErrors.password = 'Password must be at least 6 characters';
//       }
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const sendOTP = () => {
//     if (!validateLoginForm()) return;
    
//     // In a real app, you would call an API to send OTP
//     console.log(`OTP sent to ${loginForm.phone}`);
//     setOtpSent(true);
//     // Generate a random 6-digit OTP for demo
//     // const demoOTP = Math.floor(100000 + Math.random() * 900000).toString();
//     const demoOTP ="123456";

//     console.log(`Demo OTP: ${demoOTP}`); // For testing purposes
//     setOtp(demoOTP);
//   };

//   const verifyOTP = (enteredOTP) => {
//     if (enteredOTP === otp) {
//       setVerified(true);
//       return true;
//     }
//     return false;
//   };

//   const handleLoginSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!otpSent) {
//       sendOTP();
//       return;
//     }

//     if (!verified) {
//       const enteredOTP = e.target.otp?.value;
//       if (!verifyOTP(enteredOTP)) {
//         setErrors(prev => ({ ...prev, otp: 'Invalid OTP' }));
//         return;
//       }
//     }

//     // In a real app, you would authenticate with your backend here
//     const userData = {
//       email: loginForm.email,
//       phone: loginForm.phone,
//       name: loginForm.isNewUser ? loginForm.name : 'User',
//       token: 'mock-auth-token'
//     };
    
//     // Persist login state
//     localStorage.setItem('isLoggedIn', 'true');
//     localStorage.setItem('userData', JSON.stringify(userData));
//     setLoginPersisted(true);
    
//     onLogin(userData);
//     onClose();
//   };

//   if (loginPersisted) {
//     return null;
//   }

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg w-full max-w-md">
//         <div className="p-4 border-b flex justify-between items-center">
//           <h2 className="text-xl font-bold">
//             {loginForm.isNewUser ? 'Create Account' : 'Login'}
//           </h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-red-500">
//             <FaTimes />
//           </button>
//         </div>
        
//         <form onSubmit={handleLoginSubmit} className="p-4 space-y-4">
//           {loginForm.isNewUser && (
//             <div>
//               <label className="block text-sm text-gray-600 mb-1">Full Name*</label>
//               <div className="relative">
//                 <FaUser className="absolute left-3 top-3 text-gray-400" />
//                 <input
//                   type="text"
//                   name="name"
//                   value={loginForm.name}
//                   onChange={handleLoginChange}
//                   className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.name ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
//                   placeholder="Enter your full name"
//                   disabled={otpSent}
//                 />
//               </div>
//               {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
//             </div>
//           )}
          
//           <div>
//             <label className="block text-sm text-gray-600 mb-1">Email Address*</label>
//             <div className="relative">
//               <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="email"
//                 name="email"
//                 value={loginForm.email}
//                 onChange={handleLoginChange}
//                 className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.email ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
//                 placeholder="Enter your email"
//                 disabled={otpSent}
//               />
//             </div>
//             {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
//           </div>
          
//           <div>
//             <label className="block text-sm text-gray-600 mb-1">Phone Number*</label>
//             <div className="relative">
//               <FaPhone className="absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="tel"
//                 name="phone"
//                 value={loginForm.phone}
//                 onChange={handleLoginChange}
//                 className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
//                 placeholder="Enter your 10-digit phone number"
//                 maxLength="10"
//                 disabled={otpSent}
//               />
//             </div>
//             {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
//           </div>
          
//           {loginForm.isNewUser && (
//             <div>
//               <label className="block text-sm text-gray-600 mb-1">Create Password*</label>
//               <div className="relative">
//                 <FaLock className="absolute left-3 top-3 text-gray-400" />
//                 <input
//                   type="password"
//                   name="password"
//                   value={loginForm.password}
//                   onChange={handleLoginChange}
//                   className={`w-full p-2 pl-10 border rounded focus:outline-none focus:ring-1 ${errors.password ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
//                   placeholder="Create a password (min 6 characters)"
//                   disabled={otpSent}
//                 />
//               </div>
//               {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
//             </div>
//           )}

//           {otpSent && (
//             <div>
//               <label className="block text-sm text-gray-600 mb-1">
//                 Enter OTP sent to {loginForm.phone}
//                 {verified && <FaCheck className="inline ml-2 text-green-500" />}
//               </label>
//               <div className="relative">
//                 <input
//                   type="text"
//                   name="otp"
//                   onChange={() => setErrors(prev => ({ ...prev, otp: '' }))}
//                   className={`w-full p-2 border rounded focus:outline-none focus:ring-1 ${errors.otp ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-500'}`}
//                   placeholder="Enter 6-digit OTP"
//                   maxLength="6"
//                   disabled={verified}
//                 />
//               </div>
//               {errors.otp && <p className="text-red-500 text-xs mt-1">{errors.otp}</p>}
//               {!verified && (
//                 <button
//                   type="button"
//                   onClick={() => sendOTP()}
//                   className="text-sm text-blue-600 hover:underline mt-2"
//                 >
//                   Resend OTP
//                 </button>
//               )}
//             </div>
//           )}
          
//           <div className="flex items-center justify-between pt-2">
//             {!otpSent && (
//               <button
//                 type="button"
//                 onClick={() => setLoginForm(prev => ({ 
//                   ...prev, 
//                   isNewUser: !prev.isNewUser,
//                   name: '',
//                   password: '',
//                   email: prev.isNewUser ? '' : prev.email,
//                   phone: prev.isNewUser ? '' : prev.phone
//                 }))}
//                 className="text-sm text-red-600 hover:underline"
//               >
//                 {loginForm.isNewUser ? 'Already have an account? Login' : 'New user? Create account'}
//               </button>
//             )}
            
//             <button
//               type="submit"
//               className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium"
//             >
//               {otpSent ? (verified ? 'Complete Login' : 'Verify OTP') : 'Send OTP'}
//             </button>
//           </div>
//         </form>
        
//         <div className="p-4 border-t text-xs text-gray-500">
//           <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
//         </div>
//       </div>
//     </div>
//   );
// };