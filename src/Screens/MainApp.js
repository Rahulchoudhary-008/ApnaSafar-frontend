// import { useState } from 'react';
// import Header from '../Components/navigation/Header';
// import Home from '../Components/sections/Home';
// import {SearchResults} from '../Components/search/SearchResults';
// import {AuthForm} from '../Components/auth/AuthForm';
// import {SeatSelection} from '../Components/booking/SeatSelection';
// import BookingSummary from '../Components/booking/BookingSummary';
// import MobileNav from '../Components/navigation/MobileNav';

// export default function MainApp() {
//   const [activeTab, setActiveTab] = useState('home');
//   const [showLoginModal, setShowLoginModal] = useState(false);
//   const [authMode, setAuthMode] = useState('signup');

//   return (
//     <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
//       <Header 
//         activeTab={activeTab} 
//         setActiveTab={setActiveTab}
//         setShowLoginModal={setShowLoginModal}
//         setAuthMode={setAuthMode}
//       />
      
//       <main className="mt-16 pb-16 flex-1 overflow-y-auto">
//         {activeTab === 'home' ? <Home setActiveTab={setActiveTab} /> : <SearchResults />}
//       </main>

//       <MobileNav 
//         activeTab={activeTab} 
//         setActiveTab={setActiveTab}
//         setShowLoginModal={setShowLoginModal}
//         setAuthMode={setAuthMode}
//       />

//       {showLoginModal && (
//         <AuthForm
//           onClose={() => setShowLoginModal(false)}
//           mode={authMode}
//           setMode={setAuthMode}
//         />
//       )}

//       <SeatSelection />
//       <BookingSummary />
//     </div>
//   );
// }
