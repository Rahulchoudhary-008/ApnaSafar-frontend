// import { FaHome, FaTicketAlt, FaUser, FaTag } from 'react-icons/fa';

// export default function MobileNav({ activeTab, setActiveTab, setShowLoginModal, setAuthMode }) {
//   return (
//     <nav className="bg-white border-t flex justify-around p-3 fixed bottom-0 w-full md:hidden z-50" style={{ height: '64px' }}>
//       <button
//         onClick={() => setActiveTab('home')}
//         className={`flex flex-col items-center ${activeTab === 'home' ? 'text-red-600' : 'text-gray-500'}`}
//       >
//         <FaHome className="text-lg" />
//         <span className="text-xs mt-1">Home</span>
//       </button>
//       <button
//         onClick={() => setActiveTab('trips')}
//         className={`flex flex-col items-center ${activeTab === 'trips' ? 'text-red-600' : 'text-gray-500'}`}
//       >
//         <FaTicketAlt className="text-lg" />
//         <span className="text-xs mt-1">My Trips</span>
//       </button>
//       <button
//         onClick={() => setActiveTab('offers')}
//         className={`flex flex-col items-center ${activeTab === 'offers' ? 'text-red-600' : 'text-gray-500'}`}
//       >
//         <FaTag className="text-lg" />
//         <span className="text-xs mt-1">Offers</span>
//       </button>
//       <button
//         onClick={() => {
//           setShowLoginModal(true);
//           setAuthMode('login');
//         }}
//         className={`flex flex-col items-center ${activeTab === 'account' ? 'text-red-600' : 'text-gray-500'}`}
//       >
//         <FaUser className="text-lg" />
//         <span className="text-xs mt-1">Account</span>
//       </button>
//     </nav>
//   );
// }