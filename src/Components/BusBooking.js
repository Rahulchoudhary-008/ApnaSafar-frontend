import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Filters from './Filters';
import BusList from './BusList';
import SeatSelection from './SeatSelection';
import { AuthForm } from './AuthForm';
import {
  FaMapMarkerAlt, FaExchangeAlt, FaCalendarAlt, FaSearch, FaFilter, FaTimes, FaStar, FaRupeeSign
} from 'react-icons/fa';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const BusBooking = ({ user, setUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [from, setFrom] = useState(location.state?.from || 'Hyderabad');
  const [to, setTo] = useState(location.state?.to || 'Bangalore');
  const [date, setDate] = useState(location.state?.date ? new Date(location.state.date) : new Date());
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('price');
  const [selectedBusTypes, setSelectedBusTypes] = useState([]);
  const [selectedBoardingPoints, setSelectedBoardingPoints] = useState([]);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [selectedDroppingPoints, setSelectedDroppingPoints] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);
  const [showSeatSelection, setShowSeatSelection] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showBookingSummary, setShowBookingSummary] = useState(false);
  const [authMode, setAuthMode] = useState('signup');
  const [boardingPoints, setBoardingPoints] = useState([]);
  const [droppingPoints, setDroppingPoints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (from && to) {
      loadPointsData(from, to);
    }
  }, [from, to]);

  const loadPointsData = (origin, destination) => {
    setLoading(true);
    setError(null);
    
    try {
      const mockBoardingPoints = {
        'Hyderabad': ['JBS Parade Ground', 'Secunderabad', 'Gachibowli'],
        'Bangalore': ['Majestic Bus Stand', 'Electronic City', 'Whitefield'],
        'Delhi': ['ISBT Kashmere Gate', 'Anand Vihar ISBT'],
        'Jaipur': ['Sindhi Camp Bus Stand', 'Jaipur Airport']
      };

      const mockDroppingPoints = {
        'Bangalore': ['Majestic Bus Stand', 'Electronic City', 'Whitefield'],
        'Hyderabad': ['JBS Parade Ground', 'Secunderabad', 'Gachibowli'],
        'Jaipur': ['Sindhi Camp Bus Stand', 'Jaipur Airport'],
        'Delhi': ['ISBT Kashmere Gate', 'Anand Vihar ISBT']
      };

      setBoardingPoints(mockBoardingPoints[origin] || []);
      setDroppingPoints(mockDroppingPoints[destination] || []);
    } catch (err) {
      setError('Failed to load boarding points. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToPayment = (seats = [], passengerDetails = {}, boardingPoint = '', droppingPoint = '') => {
    if (!seats?.length || !passengerDetails || !selectedBus) {
      console.error('Invalid booking data');
      return;
    }

    const booking = {
      bus: selectedBus,
      seats,
      passengerDetails,
      boardingPoint,
      droppingPoint,
      total: seats.length * parseInt(selectedBus.discountPrice.replace('₹', '')),
      bookingDate: new Date().toLocaleDateString(),
      bookingId: `B${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Confirmed'
    };

    setBookingDetails(booking);
    setShowSeatSelection(false);
    setShowBookingSummary(true);
  };

  const handlePayment = () => {
    if (!bookingDetails || !user) {
      console.error('Invalid booking or user data');
      return;
    }

    alert(`Payment successful!\n
      Booking ID: ${bookingDetails.bookingId}\n
      ${bookingDetails.seats.length} seat(s) booked on ${bookingDetails.bus.name}\n
      Boarding: ${bookingDetails.boardingPoint} at ${bookingDetails.bus.departure}\n
      Total: ₹${(bookingDetails.total * 1.18).toFixed(2)} (incl. taxes)`);

    setShowBookingSummary(false);
    setBookingDetails(null);
  };

  const handleSearch = () => {
    if (!from || !to) {
      alert('Please enter both origin and destination.');
      return;
    }
    loadPointsData(from, to);
  };

  const handleViewSeats = (bus) => {
    setSelectedBus(bus);
    if (!user) {
      setShowLoginModal(true);
      setAuthMode('signup');
    } else {
      setShowSeatSelection(true);
    }
  };

  const toggleBusType = (type) => {
    if (selectedBusTypes.includes(type)) {
      setSelectedBusTypes(selectedBusTypes.filter(t => t !== type));
    } else {
      setSelectedBusTypes([...selectedBusTypes, type]);
    }
  };

  const toggleBoardingPoint = (point) => {
    if (selectedBoardingPoints.includes(point)) {
      setSelectedBoardingPoints(selectedBoardingPoints.filter(p => p !== point));
    } else {
      setSelectedBoardingPoints([...selectedBoardingPoints, point]);
    }
  };

  const toggleDroppingPoint = (point) => {
    if (selectedDroppingPoints.includes(point)) {
      setSelectedDroppingPoints(selectedDroppingPoints.filter(p => p !== point));
    } else {
      setSelectedDroppingPoints([...selectedDroppingPoints, point]);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const BookingSummary = ({ booking, onClose, onConfirm }) => {
    if (!booking) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-4 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
            <h2 className="text-xl font-bold">Booking Summary</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-red-500">
              <FaTimes />
            </button>
          </div>

          <div className="p-4">
            <div className="mb-6">
              <h3 className="font-bold text-lg mb-2">{booking.bus.name}</h3>
              <p className="text-gray-600">{booking.bus.type}</p>
              <div className="flex items-center mt-2">
                <FaStar className="text-yellow-400 mr-1" />
                <span>{booking.bus.rating}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h4 className="font-medium mb-2">Journey Details</h4>
                <div className="space-y-2">
                  <p><strong>From:</strong> {booking.boardingPoint}</p>
                  <p><strong>To:</strong> {booking.droppingPoint}</p>
                  <p><strong>Departure:</strong> {booking.bus.departure}</p>
                  <p><strong>Arrival:</strong> {booking.bus.arrival}</p>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Passenger Details</h4>
                {Object.entries(booking.passengerDetails).map(([seat, details]) => (
                  <div key={seat} className="mb-2">
                    <p><strong>Seat {seat}:</strong> {details.name} ({details.age}, {details.gender})</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-2">
                <span>Base Fare:</span>
                <span>₹{booking.total}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span>Taxes & Fees:</span>
                <span>₹{(booking.total * 0.18).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center font-bold text-lg">
                <span>Total Amount:</span>
                <span>₹{(booking.total * 1.18).toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                Back
              </button>
              <button
                onClick={onConfirm}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium"
              >
                Confirm & Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Desktop Search Header */}
      <div className="hidden md:block sticky top-0 z-40 bg-gray-100">
        <div className="p-4 w-6/7">
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <label className="block text-xs font-medium text-red-500 uppercase mb-1">FROM</label>
              <div className="flex items-center border-b border-gray-300 pb-2">
                <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder={from}
                  className="w-full p-1 focus:outline-none text-lg font-medium bg-transparent hover:bg-gray-100 rounded-sm"
                />
              </div>
            </div>

            <button 
              onClick={() => { const temp = from; setFrom(to); setTo(temp); }}
              className="bg-transparent border border-gray-300 p-2 rounded-full shadow-sm hover:bg-gray-50 transform hover:rotate-180 transition-all duration-300 mb-1"
            >
              <FaExchangeAlt className="text-gray-600" />
            </button>

            <div className="flex-1">
              <label className="block text-xs font-medium text-red-500 uppercase mb-1">TO</label>
              <div className="flex items-center border-b border-gray-300 pb-2">
                <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder={to}
                  className="w-full p-1 focus:outline-none text-lg font-medium bg-transparent hover:bg-gray-100 rounded-sm"
                />
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-xs font-medium text-red-500 uppercase mb-1">DEPART</label>
              <div className="flex items-center border-b border-gray-300 pb-2">
                <FaCalendarAlt className="text-red-500 mr-2" />
                <DatePicker
                  selected={date}
                  onChange={(date) => setDate(date)}
                  minDate={new Date()}
                  dateFormat="EEE. d MMM yyyy"
                  className="w-full p-1 focus:outline-none text-lg font-medium bg-transparent hover:bg-gray-100 rounded-sm"
                  placeholderText={formatDate(date)}
                />
              </div>
            </div>

            <button
              onClick={handleSearch}
              disabled={!from || !to}
              className="bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-lg font-bold mb-1"
            >
              SEARCH
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Header */}
      <div className='bg-white p-4 shadow-sm sticky top-10 z-10'>
          <div className="flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="text-gray-600">
              &larr; Back
            </button>
            <h2 className="font-bold text-lg flex items-center flex-row justify-between">Bus Results</h2>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="text-red-500 lg:hidden"
            >
              <FaFilter />
            </button>
          </div>
          <div className="mt-2 text-sm">
            {from} to {to} • {formatDate(new Date(date))}
          </div>
        
      </div>

      {/* Loading and Error States */}
      {loading && (
        <div className="p-4 text-center">Loading buses...</div>
      )}
      {error && (
        <div className="p-4 text-red-500 text-center">{error}</div>
      )}

      {/* Mobile Content */}
      <div className="md:hidden">
        {showFilters && (
          <Filters 
            showFilters={showFilters}
            setShowFilters={setShowFilters}
            selectedBusTypes={selectedBusTypes}
            setSelectedBusTypes={setSelectedBusTypes}
            setSelectedBoardingPoints={setSelectedBoardingPoints}
            setSelectedDroppingPoints={setSelectedDroppingPoints}
            boardingPoints={boardingPoints}
            droppingPoints={droppingPoints}
            selectedBoardingPoints={selectedBoardingPoints}
            selectedDroppingPoints={selectedDroppingPoints}
            toggleBusType={toggleBusType}
            toggleBoardingPoint={toggleBoardingPoint}
            toggleDroppingPoint={toggleDroppingPoint}
          />
        )}
        
        <BusList 
          from={from}
          to={to}
          date={date}
          sortBy={sortBy}
          setSortBy={setSortBy}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          selectedBusTypes={selectedBusTypes}
          selectedBoardingPoints={selectedBoardingPoints}
          selectedDroppingPoints={selectedDroppingPoints}
          handleViewSeats={handleViewSeats}
        />
      </div>

      {/* Desktop Content */}
      <div className="hidden md:flex gap-1 px-6 py-4 space-y-0">
        <Filters 
          showFilters={showFilters}
          selectedBusTypes={selectedBusTypes}
          boardingPoints={boardingPoints}
          droppingPoints={droppingPoints}
          selectedBoardingPoints={selectedBoardingPoints}
          selectedDroppingPoints={selectedDroppingPoints}
          toggleBusType={toggleBusType}
          toggleBoardingPoint={toggleBoardingPoint}
          toggleDroppingPoint={toggleDroppingPoint}
        />
        
        <BusList 
          from={from}
          to={to}
          date={date}
          sortBy={sortBy}
          setSortBy={setSortBy}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          selectedBusTypes={selectedBusTypes}
          selectedBoardingPoints={selectedBoardingPoints}
          selectedDroppingPoints={selectedDroppingPoints}
          handleViewSeats={handleViewSeats}
        />
      </div>
      <div className="flex items-center">
  <div className="flex-grow border-t border-gray-300"></div>
  <p className="mx-4 text-center">end of buses</p>
  <div className="flex-grow border-t border-gray-300"></div>
</div>

      {/* Modals */}
      {showSeatSelection && selectedBus && (
        <SeatSelection
          bus={selectedBus}
          onProceed={handleProceedToPayment}
          onClose={() => setShowSeatSelection(false)}
          user={user}
          setUser={setUser}
          boardingPoints={selectedBus.boardingPoints || boardingPoints}
          droppingPoints={selectedBus.droppingPoints || droppingPoints}
        />
      )}

      {showLoginModal && (
        <AuthForm
          onLogin={(userData) => {
            setUser(userData);
            setShowLoginModal(false);
            setShowSeatSelection(true);
          }}
          onSignup={(userData) => {
            setUser(userData);
            setShowLoginModal(false);
            setShowSeatSelection(true);
          }}
          onClose={() => setShowLoginModal(false)}
          mode={authMode}
          setMode={setAuthMode}
        />
      )}

      {showBookingSummary && bookingDetails && (
        <BookingSummary
          booking={bookingDetails}
          onClose={() => setShowBookingSummary(false)}
          onConfirm={handlePayment}
        />
      )}
    </div>
  );
};

export default BusBooking;















































// import React, { useState, useEffect } from 'react';
// import {
//   FaFilter, FaTimes, FaStar, FaWifi, FaPlug, FaSnowflake,
//   FaWater, FaRupeeSign, FaChair, FaUser, FaExchangeAlt,
//   FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaBus, FaHeart,
//   FaHome, FaTicketAlt, FaEnvelope, FaPhone, FaLock,
//   FaUserCircle, FaSignOutAlt, FaChevronDown, FaChevronUp, FaInfoCircle,
//   FaMapPin, FaClock, FaSuitcase, FaChevronRight, FaChevronLeft, FaRegUser,
//   FaPercentage, FaTag, FaGift, FaShieldAlt, FaBolt, FaUmbrellaBeach, FaArrowRight
// } from 'react-icons/fa';
// import { MdDirectionsBus, MdAirlineSeatReclineNormal, MdKingBed, MdLocalOffer } from 'react-icons/md';
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

// // Background image URL (you can replace with your own)
// const BACKGROUND_IMAGE = "https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80";

// // Auth Form Component
// const AuthForm = ({ onLogin, onSignup, onClose, mode = 'signup', setMode }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [error, setError] = useState('');
//   const [rememberMe, setRememberMe] = useState(true);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (mode === 'login') {
//       if (!email || !password) {
//         setError('Please enter both email and password');
//         return;
//       }
//       // Mock login
//       const userData = {
//         name: 'John Doe',
//         email: email,
//         phone: '+91 9876543210',
//         token: 'mock-jwt-token-' + Math.random().toString(36).substr(2)
//       };
//       if (rememberMe) {
//         localStorage.setItem('busBookingUser', JSON.stringify(userData));
//       }
//       onLogin(userData);
//     } else {
//       if (!name || !email || !password || !phone) {
//         setError('Please fill all fields');
//         return;
//       }
//       if (!/^\d{10}$/.test(phone)) {
//         setError('Please enter a valid 10-digit phone number');
//         return;
//       }
//       // Mock signup
//       const userData = {
//         name: name,
//         email: email,
//         phone: phone,
//         token: 'mock-jwt-token-' + Math.random().toString(36).substr(2)
//       };
//       if (rememberMe) {
//         localStorage.setItem('busBookingUser', JSON.stringify(userData));
//       }
//       onSignup(userData);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg w-full max-w-md overflow-hidden">
//         <div className="p-4 border-b flex justify-between items-center bg-gradient-to-r from-red-600 to-red-500 text-white">
//           <h2 className="text-xl font-bold">{mode === 'login' ? 'Login' : 'Sign Up'}</h2>
//           <button onClick={onClose} className="text-white hover:text-gray-200">
//             <FaTimes />
//           </button>
//         </div>

//         <div className="p-6">
//           {error && <div className="mb-4 p-2 bg-red-100 text-red-700 text-sm rounded">{error}</div>}

//           <div className="flex mb-6 border-b">
//             <button
//               onClick={() => setMode('login')}
//               className={`flex-1 py-2 font-medium ${mode === 'login' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
//             >
//               Login
//             </button>
//             <button
//               onClick={() => setMode('signup')}
//               className={`flex-1 py-2 font-medium ${mode === 'signup' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
//             >
//               Sign Up
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             {mode === 'signup' && (
//               <div className="mb-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Full Name*</label>
//                 <input
//                   type="text"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500"
//                   placeholder="Enter your full name"
//                   required
//                 />
//               </div>
//             )}

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Email*</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500"
//                 placeholder="Enter your email"
//                 required
//               />
//             </div>

//             {mode === 'signup' && (
//               <div className="mb-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number*</label>
//                 <input
//                   type="tel"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                   className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500"
//                   placeholder="Enter 10-digit phone number"
//                   required
//                   pattern="[0-9]{10}"
//                   minLength="10"
//                   maxLength="10"
//                 />
//               </div>
//             )}

//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Password*</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full p-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-red-500"
//                 placeholder={mode === 'login' ? "Enter your password" : "Create a password (min 6 chars)"}
//                 minLength={6}
//                 required
//               />
//             </div>

//             {mode === 'login' && (
//               <div className="mb-4 flex items-center justify-between">
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="rememberMe"
//                     checked={rememberMe}
//                     onChange={(e) => setRememberMe(e.target.checked)}
//                     className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
//                   />
//                   <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
//                     Remember me
//                   </label>
//                 </div>
//                 <a href="#" className="text-sm text-red-600 hover:underline">Forgot password?</a>
//               </div>
//             )}

//             <button
//               type="submit"
//               className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white py-3 rounded-lg font-medium shadow-md transition-all"
//             >
//               {mode === 'login' ? 'Login' : 'Create Account'}
//             </button>
//           </form>

//           {mode === 'login' && (
//             <div className="mt-4 text-center text-sm text-gray-600">
//               Don't have an account?{' '}
//               <button onClick={() => setMode('signup')} className="text-red-600 font-medium hover:underline">
//                 Sign up
//               </button>
//             </div>
//           )}

//           <div className="mt-6 pt-4 border-t">
//             <button className="w-full border border-gray-300 rounded-lg py-2 text-sm font-medium flex items-center justify-center hover:bg-gray-50 transition-colors">
//               <img
//                 src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
//                 alt="Google"
//                 className="h-4 mr-2"
//               />
//               Continue with Google
//             </button>
//           </div>

//           <div className="mt-4 text-xs text-gray-500 text-center">
//             By continuing, you agree to our <a href="#" className="text-red-600 hover:underline">Terms of Service</a> and <a href="#" className="text-red-600 hover:underline">Privacy Policy</a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Seat Selection Component
// const SeatSelection = ({ bus, onClose, onProceed, user, setUser, boardingPoints, droppingPoints }) => {
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const [passengerDetails, setPassengerDetails] = useState({});
//   const [currentStep, setCurrentStep] = useState('seats'); // 'seats', 'boarding', 'dropping', 'passengers'
//   const [showLoginForm, setShowLoginForm] = useState(!user);
//   const [selectedBoardingPoint, setSelectedBoardingPoint] = useState('');
//   const [selectedDroppingPoint, setSelectedDroppingPoint] = useState('');
//   const [seatError, setSeatError] = useState('');
//   const [activeDeck, setActiveDeck] = useState('lower');

//   const lowerDeckLayout = [
//     ['L1', 'L2', null, 'L3', 'L4'],
//     ['L5', 'L6', null, 'L7', 'L8'],
//     ['L9', 'L10', null, 'L11', 'L12'],
//   ];

//   const upperDeckLayout = [
//     ['U1', 'U2', null, 'U3', 'U4'],
//     ['U5', 'U6', null, 'U7', 'U8'],
//     ['U9', 'U10', null, 'U11', 'U12'],
//   ];

//   const bookedSeats = ['L1', 'L3', 'U2', 'U7', 'U10'];

//   const toggleSeat = (seat) => {
//     if (bookedSeats.includes(seat)) return;

//     if (selectedSeats.includes(seat)) {
//       setSelectedSeats(selectedSeats.filter(s => s !== seat));
//       setSeatError('');
//     } else {
//       if (selectedSeats.length >= 5) {
//         setSeatError('You can book maximum 5 seats at a time');
//         return;
//       }
//       setSelectedSeats([...selectedSeats, seat]);
//       setSeatError('');
//     }
//   };

//   const handleProceed = () => {
//     if (selectedSeats.length === 0) {
//       setSeatError('Please select at least one seat');
//       return;
//     }
//     setCurrentStep('boarding');
//   };

//   const handleBoardingSelect = (point) => {
//     setSelectedBoardingPoint(point);
//     setCurrentStep('dropping');
//   };

//   const handleDroppingSelect = (point) => {
//     setSelectedDroppingPoint(point);

//     if (!user) {
//       setShowLoginForm(true);
//     } else {
//       setCurrentStep('passengers');
//     }
//   };

//   const handlePassengerChange = (seat, field, value) => {
//     setPassengerDetails(prev => ({
//       ...prev,
//       [seat]: {
//         ...prev[seat],
//         [field]: value
//       }
//     }));
//   };

//   const calculateTotal = () => {
//     return selectedSeats.length * parseInt(bus.discountPrice.replace('₹', ''));
//   };

//   const getSeatTypeIcon = () => {
//     if (bus.type.includes('Sleeper')) return <MdKingBed className="text-lg" />;
//     return <MdAirlineSeatReclineNormal className="text-lg" />;
//   };

//   const renderStep = () => {
//     switch (currentStep) {
//       case 'seats':
//         return (
//           <>
//             <div className="p-4">
//               <div className="mb-4">
//                 <h3 className="font-bold mb-3">Select Seats</h3>
//                 <p className="text-sm text-gray-600">
//                   {bus.seats - bookedSeats.length} seats available • {bus.type}
//                 </p>
//               </div>

//               {/* Deck Selection */}
//               <div className="flex mb-4 border-b">
//                 <button
//                   onClick={() => setActiveDeck('lower')}
//                   className={`flex-1 py-2 font-medium ${activeDeck === 'lower' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
//                 >
//                   Lower Deck
//                 </button>
//                 <button
//                   onClick={() => setActiveDeck('upper')}
//                   className={`flex-1 py-2 font-medium ${activeDeck === 'upper' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
//                 >
//                   Upper Deck
//                 </button>
//               </div>

//               <div className="mb-4">
//                 <div className="bg-gray-100 p-4 rounded-lg">
//                   <div className="flex justify-center mb-4">
//                     <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
//                       <MdDirectionsBus className="text-white text-xl" />
//                     </div>
//                     <span className="ml-2 text-sm">Driver</span>
//                   </div>

//                   {(activeDeck === 'lower' ? lowerDeckLayout : upperDeckLayout).map((row, rowIndex) => (
//                     <div key={rowIndex} className="flex justify-center space-x-4 mb-4">
//                       {row.map((seat, seatIndex) => (
//                         seat ? (
//                           <button
//                             key={seat}
//                             onClick={() => toggleSeat(seat)}
//                             className={`w-10 h-10 rounded flex items-center justify-center transition-colors ${bookedSeats.includes(seat)
//                               ? 'bg-gray-400 text-white cursor-not-allowed'
//                               : selectedSeats.includes(seat)
//                                 ? 'bg-green-500 text-white'
//                                 : 'bg-gray-200 hover:bg-gray-300'
//                               }`}
//                             disabled={bookedSeats.includes(seat)}
//                             title={bookedSeats.includes(seat) ? 'Seat already booked' : `Select seat ${seat}`}
//                           >
//                             {seat}
//                           </button>
//                         ) : (
//                           <div key={`empty-${seatIndex}`} className="w-10 h-10"></div>
//                         )
//                       ))}
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="flex justify-between items-center mt-4">
//                 <div className="flex space-x-4">
//                   <div className="flex items-center">
//                     <div className="w-4 h-4 bg-gray-200 rounded mr-2"></div>
//                     <span className="text-sm">Available</span>
//                   </div>
//                   <div className="flex items-center">
//                     <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
//                     <span className="text-sm">Selected</span>
//                   </div>
//                   <div className="flex items-center">
//                     <div className="w-4 h-4 bg-gray-400 rounded mr-2"></div>
//                     <span className="text-sm">Booked</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="p-4 border-t sticky bottom-0 bg-white shadow-md">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm text-gray-600">{selectedSeats.length} Seat(s) Selected</p>
//                   <p className="font-bold text-lg">
//                     <FaRupeeSign className="inline mr-1" />
//                     {calculateTotal()}
//                   </p>
//                 </div>
//                 <button
//                   onClick={handleProceed}
//                   className="px-6 py-2 rounded-lg font-medium bg-red-600 hover:bg-red-700 text-white"
//                 >
//                   Proceed
//                 </button>
//               </div>
//             </div>
//           </>
//         );

//       case 'boarding':
//         return (
//           <div className="p-4">
//             <h3 className="font-bold mb-4">Select Boarding Point</h3>
//             <p className="text-sm text-gray-600 mb-4">Please select where you'll board the bus</p>

//             <div className="space-y-3">
//               {boardingPoints.map((point, index) => (
//                 <div
//                   key={index}
//                   className={`p-4 border rounded-lg cursor-pointer ${selectedBoardingPoint === point ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}
//                   onClick={() => handleBoardingSelect(point)}
//                 >
//                   <div className="flex items-center">
//                     <FaMapMarkerAlt className={`mr-3 ${selectedBoardingPoint === point ? 'text-red-500' : 'text-gray-500'}`} />
//                     <div>
//                       <div className="font-medium">{point}</div>
//                       <div className="text-xs text-gray-500 mt-1 flex items-center">
//                         <FaClock className="mr-1" />
//                         Reporting Time: {bus.departure} (30 mins before departure)
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         );

//       case 'dropping':
//         return (
//           <div className="p-4">
//             <h3 className="font-bold mb-4">Select Dropping Point</h3>
//             <p className="text-sm text-gray-600 mb-4">Please select where you'll get off the bus</p>

//             <div className="space-y-3">
//               {droppingPoints.map((point, index) => (
//                 <div
//                   key={index}
//                   className={`p-4 border rounded-lg cursor-pointer ${selectedDroppingPoint === point ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}
//                   onClick={() => handleDroppingSelect(point)}
//                 >
//                   <div className="flex items-center">
//                     <FaMapMarkerAlt className={`mr-3 ${selectedDroppingPoint === point ? 'text-red-500' : 'text-gray-500'}`} />
//                     <div>
//                       <div className="font-medium">{point}</div>
//                       <div className="text-xs text-gray-500 mt-1 flex items-center">
//                         <FaClock className="mr-1" />
//                         Estimated Arrival: {bus.arrival}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         );

//       case 'passengers':
//         return (
//           <div className="p-4">
//             <h3 className="font-bold mb-4">Passenger Details</h3>

//             <div className="bg-blue-50 p-4 rounded-lg mb-4 border border-blue-100">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-sm text-gray-600 flex items-center">
//                     <FaMapMarkerAlt className="mr-2 text-red-500" />
//                     Boarding Point
//                   </p>
//                   <p className="font-medium mt-1">{selectedBoardingPoint}</p>
//                   <p className="text-xs text-gray-500 mt-1 flex items-center">
//                     <FaClock className="mr-1" />
//                     Reporting Time: {bus.departure} (30 mins before departure)
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-600 flex items-center">
//                     <FaMapMarkerAlt className="mr-2 text-green-500" />
//                     Dropping Point
//                   </p>
//                   <p className="font-medium mt-1">{selectedDroppingPoint}</p>
//                   <p className="text-xs text-gray-500 mt-1 flex items-center">
//                     <FaClock className="mr-1" />
//                     Estimated Arrival: {bus.arrival}
//                   </p>
//                 </div>
//               </div>
//               <div className="mt-3 pt-3 border-t border-blue-100">
//                 <div className="flex justify-between">
//                   <span className="text-sm text-gray-600">Bus:</span>
//                   <span className="font-medium">{bus.name} ({bus.type})</span>
//                 </div>
//                 <div className="flex justify-between mt-1">
//                   <span className="text-sm text-gray-600">Travel Date:</span>
//                   <span className="font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
//                 </div>
//               </div>
//             </div>

//             {selectedSeats.map(seat => (
//               <div key={seat} className="mb-6 p-4 border rounded-lg bg-gray-50">
//                 <h4 className="font-medium mb-3 flex items-center">
//                   <FaUser className="mr-2 text-gray-500" />
//                   Seat {seat} - Passenger Details
//                 </h4>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Full Name*</label>
//                     <input
//                       type="text"
//                       value={passengerDetails[seat]?.name || ''}
//                       onChange={(e) => handlePassengerChange(seat, 'name', e.target.value)}
//                       className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-red-500"
//                       placeholder="As per government ID"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Age*</label>
//                     <input
//                       type="number"
//                       value={passengerDetails[seat]?.age || ''}
//                       onChange={(e) => handlePassengerChange(seat, 'age', e.target.value)}
//                       className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-red-500"
//                       placeholder="Age"
//                       min="1"
//                       max="100"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Gender*</label>
//                     <select
//                       value={passengerDetails[seat]?.gender || ''}
//                       onChange={(e) => handlePassengerChange(seat, 'gender', e.target.value)}
//                       className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-red-500"
//                       required
//                     >
//                       <option value="">Select Gender</option>
//                       <option value="male">Male</option>
//                       <option value="female">Female</option>
//                       <option value="other">Other</option>
//                       <option value="prefer-not-to-say">Prefer not to say</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">ID Proof (Optional)</label>
//                     <select
//                       className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-red-500"
//                     >
//                       <option value="">Select ID Proof</option>
//                       <option value="aadhar">Aadhar Card</option>
//                       <option value="pan">PAN Card</option>
//                       <option value="passport">Passport</option>
//                       <option value="dl">Driving License</option>
//                     </select>
//                   </div>
//                 </div>
//               </div>
//             ))}

//             <div className="p-4 border-t sticky bottom-0 bg-white shadow-md">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm text-gray-600">{selectedSeats.length} Seat(s)</p>
//                   <p className="font-bold text-lg">
//                     <FaRupeeSign className="inline mr-1" />
//                     {calculateTotal()}
//                   </p>
//                 </div>
//                 <button
//                   onClick={() => onProceed(selectedSeats, passengerDetails, selectedBoardingPoint, selectedDroppingPoint)}
//                   disabled={Object.keys(passengerDetails).length !== selectedSeats.length ||
//                     Object.values(passengerDetails).some(p => !p.name || !p.age || !p.gender)}
//                   className={`px-6 py-2 rounded-lg font-medium ${Object.keys(passengerDetails).length === selectedSeats.length &&
//                     !Object.values(passengerDetails).some(p => !p.name || !p.age || !p.gender)
//                     ? 'bg-red-600 hover:bg-red-700 text-white'
//                     : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//                     }`}
//                 >
//                   Continue to Payment
//                 </button>
//               </div>
//             </div>
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
//         <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-gray-200 z-20">
//           <div>
//             <h2 className="text-xl font-bold">Select Seats - {bus.name}</h2>
//             <div className="flex items-center text-sm text-gray-600">
//               {getSeatTypeIcon()}
//               <span className="ml-1">{bus.type}</span>
//             </div>
//           </div>
//           <button onClick={onClose} className="text-gray-500 hover:text-red-500">
//             <FaTimes />
//           </button>
//         </div>

//         {showLoginForm ? (
//           <AuthForm
//             onLogin={(userData) => {
//               setUser(userData);
//               setShowLoginForm(false);
//               setCurrentStep('passengers');
//             }}
//             onSignup={(userData) => {
//               setUser(userData);
//               setShowLoginForm(false);
//               setCurrentStep('passengers');
//             }}
//             onClose={() => setShowLoginForm(false)}
//             mode="signup"
//             setMode={() => { }}
//           />
//         ) : (
//           renderStep()
//         )}
//       </div>
//     </div>
//   );
// };

// // User Dropdown Component
// const UserDropdown = ({ user, onLogout, onLoginClick }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="relative">
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="flex items-center space-x-2 focus:outline-none hover:bg-red-700 px-3 py-1 rounded-full transition-colors"
//       >
//         {user ? (
//           <>
//             <FaUserCircle className="text-white text-xl" />
//             <span className="text-white text-sm hidden md:inline">{user.name.split(' ')[0]}</span>
//           </>
//         ) : (
//           <>
//             <FaRegUser className="text-white text-lg" />
//             <span className="text-white text-sm hidden md:inline">Login</span>
//           </>
//         )}
//         <FaChevronDown className={`text-white text-xs transition-transform ${isOpen ? 'transform rotate-180' : ''}`} />
//       </button>

//       {isOpen && (
//         <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
//           {user ? (
//             <>
//               <div className="px-4 py-3 border-b">
//                 <p className="font-medium text-gray-900">{user.name}</p>
//                 <p className="text-xs text-gray-500">{user.email}</p>
//               </div>
//               <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Bookings</a>
//               <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile Settings</a>
//               <button
//                 onClick={onLogout}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center border-t"
//               >
//                 <FaSignOutAlt className="mr-2" />
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <button
//                 onClick={onLoginClick}
//                 className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
//               >
//                 <FaUserCircle className="mr-2" />
//                 Login / Sign Up
//               </button>
//               <div className="px-4 py-2 text-xs text-gray-500 border-t">
//                 Access bookings, offers and more
//               </div>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// // Offers Section Component
// const OffersSection = () => {
//   const offers = [
//     {
//       id: 1,
//       title: "First Trip Discount",
//       code: "FIRST50",
//       description: "Get 50% off on your first bus booking (max discount ₹200)",
//       icon: <FaPercentage className="text-red-500 text-2xl" />,
//       validUntil: "31 Dec 2023",
//       terms: "Valid on all routes, min fare ₹500",
//       highlight: true
//     },
//     {
//       id: 2,
//       title: "RSRTC Special",
//       code: "RSRTC100",
//       description: "Flat ₹100 off on all RSRTC buses",
//       icon: <FaBus className="text-blue-500 text-2xl" />,
//       validUntil: "15 Jan 2024",
//       terms: "Valid only on RSRTC buses"
//     },
//     {
//       id: 3,
//       title: "Weekend Getaway",
//       code: "WEEKEND20",
//       description: "20% off on all weekend travels",
//       icon: <FaUmbrellaBeach className="text-green-500 text-2xl" />,
//       validUntil: "30 Nov 2023",
//       terms: "Valid on Fri-Sun travel"
//     },
//     {
//       id: 4,
//       title: "Group Booking",
//       code: "GROUP10",
//       description: "10% discount for groups of 5 or more",
//       icon: <FaUser className="text-purple-500 text-2xl" />,
//       validUntil: "15 Jan 2024",
//       terms: "Min 5 passengers"
//     },
//     {
//       id: 5,
//       title: "Early Bird",
//       code: "EARLY25",
//       description: "25% off for bookings made 30 days in advance",
//       icon: <FaBolt className="text-yellow-500 text-2xl" />,
//       validUntil: "28 Feb 2024",
//       terms: "Book at least 30 days before travel"
//     },
//     {
//       id: 6,
//       title: "Safe Travel",
//       code: "SAFE50",
//       description: "₹50 off on buses with safety features",
//       icon: <FaShieldAlt className="text-teal-500 text-2xl" />,
//       validUntil: "31 Jan 2024",
//       terms: "Valid on buses with safety rating 4+"
//     },
//     {
//       id: 7,
//       title: "RSRTC Express",
//       code: "RSRTCX",
//       description: "15% off on RSRTC Express buses",
//       icon: <MdLocalOffer className="text-orange-500 text-2xl" />,
//       validUntil: "20 Dec 2023",
//       terms: "Valid only on express buses"
//     },
//     {
//       id: 8,
//       title: "Student Offer",
//       code: "STUDENT",
//       description: "12% off for students with valid ID",
//       icon: <FaUserCircle className="text-indigo-500 text-2xl" />,
//       validUntil: "31 Mar 2024",
//       terms: "Student ID required"
//     }
//   ];

//   return (
//     <div className="mt-8">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold text-gray-800">Special Offers & Discounts</h2>
//         <button className="text-red-600 font-medium hover:underline flex items-center">
//           View all offers <FaChevronRight className="ml-1 text-sm" />
//         </button>
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {offers.map(offer => (
//           <div
//             key={offer.id}
//             className={`bg-white p-6 rounded-xl shadow-sm border ${offer.highlight ? 'border-red-300 border-2' : 'border-gray-200'} hover:shadow-md transition-all relative`}
//           >
//             {offer.highlight && (
//               <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
//                 POPULAR
//               </div>
//             )}
//             <div className="flex items-center mb-4">
//               <div className="mr-4">
//                 {offer.icon}
//               </div>
//               <div>
//                 <h3 className="font-bold text-lg">{offer.title}</h3>
//                 <p className="text-sm text-gray-500">Use code: <span className="font-mono bg-gray-100 px-1 rounded">{offer.code}</span></p>
//               </div>
//             </div>
//             <p className="text-gray-600 mb-3">{offer.description}</p>
//             <div className="text-xs text-gray-500 mb-2">
//               <span className="font-medium">Valid until:</span> {offer.validUntil}
//             </div>
//             <div className="text-xs text-gray-500 mb-3">
//               <span className="font-medium">Terms:</span> {offer.terms}
//             </div>
//             <button className="mt-2 text-red-600 font-medium text-sm hover:underline flex items-center">
//               Apply Offer <FaChevronRight className="ml-1 text-xs" />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// // Why Choose Us Component
// const WhyChooseUs = () => {
//   const features = [
//     {
//       icon: <FaBus className="text-red-500 text-2xl" />,
//       title: "10,000+ Buses",
//       description: "Largest network of bus operators across India"
//     },
//     {
//       icon: <FaRupeeSign className="text-green-500 text-2xl" />,
//       title: "Best Prices",
//       description: "We guarantee the best prices with no hidden charges"
//     },
//     {
//       icon: <FaUser className="text-blue-500 text-2xl" />,
//       title: "24/7 Support",
//       description: "Our customer support team is always available"
//     },
//     {
//       icon: <FaTicketAlt className="text-purple-500 text-2xl" />,
//       title: "Easy Booking",
//       description: "Simple and secure booking process"
//     }
//   ];

//   return (
//     <div className="mt-12 bg-gradient-to-r from-red-50 to-gray-50 p-8 rounded-xl">
//       <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Why Choose ApnaSafar?</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//         {features.map((feature, index) => (
//           <div key={index} className="text-center">
//             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mx-auto mb-4">
//               {feature.icon}
//             </div>
//             <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
//             <p className="text-gray-600">{feature.description}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// // Home Component
// const Home = ({
//   from,
//   to,
//   date,
//   setFrom,
//   setTo,
//   setDate,
//   handleSearch,
//   formatDate,
//   popularRoutes,
//   setSearchClicked
// }) => {
//   const [suggestionsFrom, setSuggestionsFrom] = useState([]);
//   const [suggestionsTo, setSuggestionsTo] = useState([]);
//   const [activeInput, setActiveInput] = useState(null);

//   const cities = [
//     'Hyderabad', 'Bangalore', 'Chennai', 'Mumbai', 'Delhi',
//     'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Goa',
//     'Jaipur', 'Udaipur', 'Jodhpur', 'Ajmer', 'Kota'
//   ];

//   const handleInputChange = (value, type) => {
//     if (type === 'from') {
//       setFrom(value);
//       setSuggestionsFrom(cities.filter(city =>
//         city.toLowerCase().includes(value.toLowerCase()) && city !== to
//       ));
//     } else {
//       setTo(value);
//       setSuggestionsTo(cities.filter(city =>
//         city.toLowerCase().includes(value.toLowerCase()) && city !== from
//       ));
//     }
//   };

//   const selectCity = (city, type) => {
//     if (type === 'from') {
//       setFrom(city);
//       setSuggestionsFrom([]);
//     } else {
//       setTo(city);
//       setSuggestionsTo([]);
//     }
//     setActiveInput(null);
//   };

//   return (
//     <div className="relative">
//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center z-0 opacity-20"
//         // style={{ backgroundImage: `url(${BACKGROUND_IMAGE})` }}
//       ></div>

//       <div className="relative z-10 rounded-xl gap-3 mx-auto mt-9 p-4 md:p-6 max-w-5xl">
//         {/* Mobile Search Input */}
//         <div className="md:hidden mb-4 relative mt-8 bg-white rounded-xl shadow-xl p-2">
//           <div className="flex items-center space-x-2">
//             <div className="flex-1">
//               <div className="text-xs text-gray-500 font-medium mb-1">FROM</div>
//               <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500 transition-colors">
//                 <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
//                 <input
//                   type="text"
//                   value={from}
//                   onChange={(e) => handleInputChange(e.target.value, 'from')}
//                   onFocus={() => setActiveInput('from')}
//                   className="bg-transparent w-full focus:outline-none font-medium text-sm"
//                   placeholder="Current city"
//                 />
//               </div>
//             </div>
//             <button
//               onClick={() => {
//                 const temp = from;
//                 setFrom(to);
//                 setTo(temp);
//               }}
//               className="text-gray-500 mt-6"
//             >
//               <FaExchangeAlt />
//             </button>
//             <div className="flex-1">
//               <div className="text-xs text-gray-500 font-medium mb-1">TO</div>
//               <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500 transition-colors">
//                 <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
//                 <input
//                   type="text"
//                   value={to}
//                   onChange={(e) => handleInputChange(e.target.value, 'to')}
//                   onFocus={() => setActiveInput('to')}
//                   className="bg-transparent w-full focus:outline-none font-medium text-sm"
//                   placeholder="Destination city"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Date Input for Mobile */}
//           <div className="flex-1 min-w-[180px] mt-3">
//             <label className="block text-xs font-medium text-gray-500 uppercase">DATE</label>
//             <div className="flex items-center border-b border-gray-300 focus-within:border-blue-500">
//               <FaCalendarAlt className="text-red-500 mr-2 text-lg" />
//               <DatePicker
//                 selected={date}
//                 onChange={(date) => setDate(date)}
//                 minDate={new Date()}
//                 dateFormat="EEE, d MMM"
//                 className="w-full p-2 focus:outline-none text-sm"
//                 placeholderText="Select date"
//               />
//             </div>
//           </div>

//           {/* Search Button for Mobile */}
//           <button
//             onClick={handleSearch}
//             className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center shadow-lg transition-all transform hover:scale-105 mt-4"
//           >
//             <FaSearch className="mr-2" />
//             SEARCH BUSES
//           </button>
//         </div>

//         {/* Desktop Search Input */}
//         <div className="hidden md:flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 bg-white rounded-xl shadow-xl p-2">
//           {/* From Input */}
//           <div className="relative flex-1 w-full">
//             <div className="text-xs text-gray-500 font-medium mb-1">FROM</div>
//             <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500 transition-colors">
//               <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
//               <input
//                 type="text"
//                 value={from}
//                 onChange={(e) => handleInputChange(e.target.value, 'from')}
//                 onFocus={() => setActiveInput('from')}
//                 className="bg-transparent w-full focus:outline-none font-medium text-md"
//                 placeholder="Current city"
//               />
//             </div>
//             {activeInput === 'from' && suggestionsFrom.length > 0 && (
//               <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
//                 {suggestionsFrom.map((city, index) => (
//                   <div
//                     key={index}
//                     className="p-3 hover:bg-gray-100 cursor-pointer flex items-center"
//                     onClick={() => selectCity(city, 'from')}
//                   >
//                     <FaMapMarkerAlt className="text-red-500 mr-2" />
//                     <div>
//                       <div className="font-medium">{city}</div>
//                       <div className="text-xs text-gray-500">India</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Swap Button - Only visible on desktop */}
//           <button
//             onClick={() => {
//               const temp = from;
//               setFrom(to);
//               setTo(temp);
//             }}
//             className="hidden md:flex bg-white border border-gray-300 p-3 rounded-full shadow-sm hover:bg-gray-50 transform hover:rotate-180 transition-all duration-300"
//           >
//             <FaExchangeAlt className="text-gray-600" />
//           </button>

//           {/* To Input */}
//           <div className="relative flex-1 w-full">
//             <div className="text-xs text-gray-500 font-medium mb-1">TO</div>
//             <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500 transition-colors">
//               <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
//               <input
//                 type="text"
//                 value={to}
//                 onChange={(e) => handleInputChange(e.target.value, 'to')}
//                 onFocus={() => setActiveInput('to')}
//                 className="bg-transparent w-full focus:outline-none font-medium text-md"
//                 placeholder="Destination city"
//               />
//             </div>
//             {activeInput === 'to' && suggestionsTo.length > 0 && (
//               <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
//                 {suggestionsTo.map((city, index) => (
//                   <div
//                     key={index}
//                     className="p-3 hover:bg-gray-100 cursor-pointer flex items-center"
//                     onClick={() => selectCity(city, 'to')}
//                   >
//                     <FaMapMarkerAlt className="text-red-500 mr-2" />
//                     <div>
//                       <div className="font-medium">{city}</div>
//                       <div className="text-xs text-gray-500">India</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Date Input */}
//           <div className="flex-1 min-w-[180px]">
//             <label className="block text-xs font-medium text-gray-500 uppercase mb-1">DATE</label>
//             <div className="flex items-center border-b border-gray-300 focus-within:border-blue-500">
//               <FaCalendarAlt className="text-red-500 mr-2" />
//               <DatePicker
//                 selected={date}
//                 onChange={(date) => setDate(date)}
//                 minDate={new Date()}
//                 dateFormat="EEE, d MMM"
//                 className="w-full p-2 focus:outline-none text-md"
//                 placeholderText="Select date"
//               />
//             </div>
//           </div>

//           {/* Search Button */}
//           <button
//             onClick={handleSearch}
//             className="w-full md:w-auto bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center shadow-lg transition-all transform hover:scale-105 mt-2 md:mt-0"
//           >
//             <FaSearch className="mr-2" />
//             SEARCH BUSES
//           </button>
//         </div>

//         <div className='bg-white shadow-xl rounded-xl mx-auto mt-4 p-4 md:p-6 max-w-5xl'>
//           <div className="mt-4">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-bold text-gray-800">Popular Bus Routes</h3>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
//               {popularRoutes.map((route, index) => (
//                 <button
//                   key={index}
//                   onClick={() => {
//                     setFrom(route.from);
//                     setTo(route.to);
//                     setSearchClicked(false);
//                   }}
//                   className="border rounded-xl p-4 hover:border-red-400 hover:shadow-md transition-all text-left group"
//                 >
//                   <div className="font-medium text-gray-800 group-hover:text-red-600">{route.from} to {route.to}</div>
//                   <div className="text-sm text-gray-500 mt-1">Starting from ₹{Math.floor(Math.random() * 500) + 499}</div>
//                   <div className="mt-2 text-xs text-red-500 font-medium flex items-center">
//                     <FaBus className="mr-1" />
//                     {Math.floor(Math.random() * 20) + 5} buses available
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Offers Section */}
//         <div className='bg-white shadow-xl rounded-xl mx-auto mt-4 p-4 md:p-6 max-w-5xl'>
//           <OffersSection />
//         </div>

//         {/* Why Choose Us Section */}
//         <WhyChooseUs />
//       </div>
//     </div>
//   );
// };

// // Main BusBooking Component
// export const BusBooking = () => {
//   const [from, setFrom] = useState('Hyderabad');
//   const [to, setTo] = useState('Bangalore');
//   const [date, setDate] = useState(new Date());
//   const [showFilters, setShowFilters] = useState(false);
//   const [sortBy, setSortBy] = useState('price');
//   const [searchClicked, setSearchClicked] = useState(false);
//   const [selectedBusTypes, setSelectedBusTypes] = useState([]);
//   const [selectedBoardingPoints, setSelectedBoardingPoints] = useState([]);
//   const [selectedDroppingPoints, setSelectedDroppingPoints] = useState([]);
//   const [selectedBus, setSelectedBus] = useState(null);
//   const [showSeatSelection, setShowSeatSelection] = useState(false);
//   const [bookingDetails, setBookingDetails] = useState(null);
//   const [user, setUser] = useState(null);
//   const [activeTab, setActiveTab] = useState('home');
//   const [showLoginModal, setShowLoginModal] = useState(false);
//   const [authMode, setAuthMode] = useState('signup');

//   const [boardingPoints, setBoardingPoints] = useState([]);
//   const [droppingPoints, setDroppingPoints] = useState([]);
//   const [popularRoutes, setPopularRoutes] = useState([
//     { from: 'Hyderabad', to: 'Bangalore' },
//     { from: 'Delhi', to: 'Jaipur' },
//     { from: 'Mumbai', to: 'Goa' },
//     { from: 'Chennai', to: 'Bangalore' },
//     { from: 'Hyderabad', to: 'Chennai' },
//     { from: 'Bangalore', to: 'Goa' },
//     { from: 'Delhi', to: 'Chandigarh' },
//     { from: 'Mumbai', to: 'Pune' }
//   ]);

//   useEffect(() => {
//     const savedUser = localStorage.getItem('busBookingUser');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }

//     if (from && to) {
//       loadPointsData(from, to);
//     }
//   }, [from, to]);

//   const loadPointsData = (origin, destination) => {
//     const mockBoardingPoints = {
//       'Hyderabad': ['JBS Parade Ground', 'Secunderabad', 'Gachibowli', 'Shamshabad Airport', 'LB Nagar', 'Uppal'],
//       'Bangalore': ['Majestic Bus Stand', 'Electronic City', 'Whitefield', 'Kempegowda Airport', 'Silk Board', 'Yeshwantpur'],
//       'Chennai': ['CMBT', 'Tambaram', 'Chennai Airport', 'Vandalur'],
//       'Mumbai': ['Mumbai Central', 'Borivali East', 'Dadar TT Circle', 'Thane Station'],
//       'Delhi': ['ISBT Kashmere Gate', 'Anand Vihar ISBT', 'Sarai Kale Khan ISBT', 'Majnu Ka Tila', 'Akshardham Metro Station'],
//       'Jaipur': ['Sindhi Camp Bus Stand', 'Jaipur Airport', 'Vaishali Nagar', 'Tonk Road'],
//       'Udaipur': ['Rana Pratap Nagar', 'Dudh Talai', 'Sukhadia Circle'],
//       'Jodhpur': ['Jodhpur Bus Stand', 'Raika Bagh', 'Airport Circle'],
//       'Ajmer': ['Ajmer Bus Stand', 'Kishangarh', 'Pushkar']
//     };

//     const mockDroppingPoints = {
//       'Bangalore': ['Majestic Bus Stand', 'Electronic City', 'Whitefield', 'Kempegowda Airport', 'Silk Board', 'Yeshwantpur'],
//       'Hyderabad': ['JBS Parade Ground', 'Secunderabad', 'Gachibowli', 'Shamshabad Airport', 'LB Nagar', 'Uppal'],
//       'Chennai': ['CMBT', 'Tambaram', 'Chennai Airport', 'Vandalur'],
//       'Mumbai': ['Mumbai Central', 'Borivali East', 'Dadar TT Circle', 'Thane Station'],
//       'Delhi': ['ISBT Kashmere Gate', 'Anand Vihar ISBT', 'Sarai Kale Khan ISBT', 'Majnu Ka Tila', 'Akshardham Metro Station'],
//       'Jaipur': ['Sindhi Camp Bus Stand', 'Jaipur Airport', 'Vaishali Nagar', 'Tonk Road'],
//       'Udaipur': ['Rana Pratap Nagar', 'Dudh Talai', 'Sukhadia Circle'],
//       'Jodhpur': ['Jodhpur Bus Stand', 'Raika Bagh', 'Airport Circle'],
//       'Ajmer': ['Ajmer Bus Stand', 'Kishangarh', 'Pushkar']
//     };

//     setBoardingPoints(mockBoardingPoints[origin] || []);
//     setDroppingPoints(mockDroppingPoints[destination] || []);
//   };

//   const formatDate = (date) => {
//     return date.toLocaleDateString('en-US', {
//       weekday: 'short',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const handleSearch = () => {
//     if (!from || !to) {
//       alert('Please enter both origin and destination.');
//       return;
//     }
//     setSearchClicked(true);
//     setActiveTab('search');
//   };

//   const handleHomeClick = () => {
//     setSearchClicked(false);
//     setFrom('Hyderabad');
//     setTo('Bangalore');
//     setDate(new Date());
//     setSelectedBusTypes([]);
//     setSelectedBoardingPoints([]);
//     setSelectedDroppingPoints([]);
//     setActiveTab('home');
//   };

//   const toggleBusType = (type) => {
//     if (selectedBusTypes.includes(type)) {
//       setSelectedBusTypes(selectedBusTypes.filter(t => t !== type));
//     } else {
//       setSelectedBusTypes([...selectedBusTypes, type]);
//     }
//   };

//   const toggleBoardingPoint = (point) => {
//     if (selectedBoardingPoints.includes(point)) {
//       setSelectedBoardingPoints(selectedBoardingPoints.filter(p => p !== point));
//     } else {
//       setSelectedBoardingPoints([...selectedBoardingPoints, point]);
//     }
//   };

//   const toggleDroppingPoint = (point) => {
//     if (selectedDroppingPoints.includes(point)) {
//       setSelectedDroppingPoints(selectedDroppingPoints.filter(p => p !== point));
//     } else {
//       setSelectedDroppingPoints([...selectedDroppingPoints, point]);
//     }
//   };

//   const buses = [
//     {
//       id: 1,
//       name: 'Morning Star Travels',
//       type: 'AC Sleeper (2+1)',
//       busType: 'AC',
//       departure: '21:30',
//       arrival: '05:00',
//       duration: '7h 30m',
//       price: '₹1299',
//       discountPrice: '₹1099',
//       rating: '4.2',
//       reviews: '1.2k',
//       seats: 36,
//       availableSeats: 12,
//       amenities: ['wifi', 'charging', 'ac', 'water', 'blanket'],
//       cancellation: 'Free cancellation',
//       operator: 'Premium Partner',
//       boardingPoints: ['JBS Parade Ground', 'Secunderabad'],
//       droppingPoints: ['Majestic Bus Stand', 'Electronic City'],
//       liveTracking: true,
//     },
//     {
//       id: 2,
//       name: 'Augment Super Tourists',
//       type: 'Eicher AC Sleeper (2+1)',
//       busType: 'AC',
//       departure: '22:15',
//       arrival: '06:45',
//       duration: '8h 30m',
//       price: '₹1499',
//       discountPrice: '₹1299',
//       rating: '4.5',
//       reviews: '2.3k',
//       seats: 36,
//       availableSeats: 5,
//       amenities: ['wifi', 'charging', 'ac', 'water', 'blanket', 'snacks'],
//       cancellation: 'Free cancellation',
//       operator: 'Premium Partner',
//       boardingPoints: ['Gachibowli', 'Shamshabad Airport'],
//       droppingPoints: ['Kempegowda Airport', 'Whitefield'],
//       liveTracking: true,
//     },
//     {
//       id: 3,
//       name: 'Sri Krishna Travels',
//       type: 'Non-AC Sleeper (2+1)',
//       busType: 'Non-AC',
//       departure: '20:00',
//       arrival: '04:00',
//       duration: '8h 0m',
//       price: '₹899',
//       discountPrice: '₹799',
//       rating: '3.9',
//       reviews: '1.5k',
//       seats: 30,
//       availableSeats: 8,
//       amenities: ['water'],
//       cancellation: 'Moderate cancellation',
//       boardingPoints: ['LB Nagar', 'Uppal'],
//       droppingPoints: ['Silk Board', 'Yeshwantpur'],
//       liveTracking: false,
//     },
//     {
//       id: 4,
//       name: 'Orange Tours',
//       type: 'AC Seater (2+2)',
//       busType: 'AC',
//       departure: '23:45',
//       arrival: '07:15',
//       duration: '7h 30m',
//       price: '₹999',
//       discountPrice: '₹899',
//       rating: '4.0',
//       reviews: '1.8k',
//       seats: 42,
//       availableSeats: 15,
//       amenities: ['wifi', 'charging', 'ac', 'water'],
//       cancellation: 'Free cancellation',
//       operator: 'Premium Partner',
//       boardingPoints: ['Secunderabad', 'JBS Parade Ground'],
//       droppingPoints: ['Majestic Bus Stand', 'Electronic City'],
//       liveTracking: true,
//     },
//     {
//       id: 5,
//       name: 'VRL Travels',
//       type: 'AC Multi-Axle (2+2)',
//       busType: 'AC',
//       departure: '19:30',
//       arrival: '03:30',
//       duration: '8h 0m',
//       price: '₹1599',
//       discountPrice: '₹1399',
//       rating: '4.3',
//       reviews: '2.1k',
//       seats: 36,
//       availableSeats: 4,
//       amenities: ['wifi', 'charging', 'ac', 'water', 'blanket', 'snacks'],
//       cancellation: 'Free cancellation',
//       operator: 'Premium Partner',
//       boardingPoints: ['Shamshabad Airport', 'Gachibowli'],
//       droppingPoints: ['Kempegowda Airport', 'Whitefield'],
//       liveTracking: true,
//     },
//     {
//       id: 6,
//       name: 'SRS Travels',
//       type: 'Non-AC Seater (2+2)',
//       busType: 'Non-AC',
//       departure: '21:00',
//       arrival: '05:30',
//       duration: '8h 30m',
//       price: '₹699',
//       discountPrice: '₹599',
//       rating: '3.7',
//       reviews: '1.1k',
//       seats: 42,
//       availableSeats: 18,
//       amenities: ['water'],
//       cancellation: 'Strict cancellation',
//       boardingPoints: ['Uppal', 'LB Nagar'],
//       droppingPoints: ['Yeshwantpur', 'Silk Board'],
//       liveTracking: false,
//     },
//     {
//       id: 7,
//       name: 'RSRTC Volvo AC',
//       type: 'AC Sleeper (2+1)',
//       busType: 'AC',
//       departure: '22:00',
//       arrival: '06:30',
//       duration: '8h 30m',
//       price: '₹1399',
//       discountPrice: '₹1199',
//       rating: '4.3',
//       reviews: '2.5k',
//       seats: 36,
//       availableSeats: 10,
//       amenities: ['wifi', 'charging', 'ac', 'water', 'blanket'],
//       cancellation: 'Free cancellation',
//       operator: 'RSRTC',
//       boardingPoints: ['Jaipur Sindhi Camp', 'Jaipur Airport'],
//       droppingPoints: ['Delhi ISBT', 'Gurgaon Bus Stand'],
//       liveTracking: true,
//     },
//     {
//       id: 8,
//       name: 'RSRTC Express',
//       type: 'Non-AC Seater (2+2)',
//       busType: 'Non-AC',
//       departure: '21:30',
//       arrival: '05:00',
//       duration: '7h 30m',
//       price: '₹799',
//       discountPrice: '₹699',
//       rating: '3.9',
//       reviews: '1.8k',
//       seats: 42,
//       availableSeats: 20,
//       amenities: ['water'],
//       cancellation: 'Moderate cancellation',
//       operator: 'RSRTC',
//       boardingPoints: ['Jaipur Sindhi Camp', 'Ajmer Bus Stand'],
//       droppingPoints: ['Delhi ISBT', 'Noida Bus Stand'],
//       liveTracking: false,
//     },
//     {
//       id: 9,
//       name: 'RSRTC Deluxe',
//       type: 'AC Seater (2+2)',
//       busType: 'AC',
//       departure: '23:00',
//       arrival: '07:30',
//       duration: '8h 30m',
//       price: '₹1099',
//       discountPrice: '₹999',
//       rating: '4.1',
//       reviews: '2.0k',
//       seats: 36,
//       availableSeats: 8,
//       amenities: ['ac', 'water', 'charging'],
//       cancellation: 'Free cancellation',
//       operator: 'RSRTC',
//       boardingPoints: ['Udaipur Bus Stand', 'Jaipur Airport'],
//       droppingPoints: ['Delhi ISBT', 'Faridabad Bus Stand'],
//       liveTracking: true,
//     }
//   ];

//   const filteredBuses = buses.filter(bus => {
//     if (selectedBusTypes.length > 0 && !selectedBusTypes.includes(bus.busType)) {
//       return false;
//     }
//     if (selectedBoardingPoints.length > 0 &&
//       !bus.boardingPoints.some(point => selectedBoardingPoints.includes(point))) {
//       return false;
//     }
//     if (selectedDroppingPoints.length > 0 &&
//       !bus.droppingPoints?.some(point => selectedDroppingPoints.includes(point))) {
//       return false;
//     }
//     return true;
//   });

//   const sortedBuses = [...filteredBuses].sort((a, b) => {
//     if (sortBy === 'price') {
//       return parseInt(a.discountPrice.replace('₹', '')) - parseInt(b.discountPrice.replace('₹', ''));
//     } else if (sortBy === 'rating') {
//       return parseFloat(b.rating) - parseFloat(a.rating);
//     } else {
//       return a.departure.localeCompare(b.departure);
//     }
//   });

//   const getAmenityIcon = (amenity) => {
//     switch (amenity) {
//       case 'wifi': return <FaWifi className="text-blue-500" title="WiFi" />;
//       case 'charging': return <FaPlug className="text-green-500" title="Charging Port" />;
//       case 'ac': return <FaSnowflake className="text-blue-400" title="AC" />;
//       case 'water': return <FaWater className="text-blue-300" title="Water Bottle" />;
//       case 'blanket': return <MdKingBed className="text-purple-500" title="Blanket" />;
//       case 'snacks': return <FaSuitcase className="text-yellow-500" title="Snacks" />;
//       default: return null;
//     }
//   };

//   const handleViewSeats = (bus) => {
//     setSelectedBus(bus);
//     if (!user) {
//       setShowLoginModal(true);
//       setAuthMode('signup');
//     } else {
//       setShowSeatSelection(true);
//     }
//   };

//   const handleProceedToPayment = (seats, passengerDetails, boardingPoint, droppingPoint) => {
//     const booking = {
//       bus: selectedBus,
//       seats,
//       passengerDetails,
//       boardingPoint,
//       droppingPoint,
//       total: seats.length * parseInt(selectedBus.discountPrice.replace('₹', '')),
//       user: user,
//       bookingDate: new Date(),
//       bookingId: 'B' + Math.floor(Math.random() * 1000000)
//     };

//     setBookingDetails(booking);
//     setShowSeatSelection(false);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('busBookingUser');
//     setUser(null);
//   };

//   const handleSignup = (userData) => {
//     setUser(userData);
//     setShowLoginModal(false);
//   };

//   const handlePayment = () => {
//     alert(`Payment successful! Booking ID: ${bookingDetails.bookingId}\n
//     ${bookingDetails.seats.length} seat(s) booked on ${bookingDetails.bus.name}\n
//     Boarding: ${bookingDetails.boardingPoint} at ${bookingDetails.bus.departure}\n
//     Total: ₹${(bookingDetails.total * 1.18).toFixed(2)} (incl. taxes)\n
//     Confirmation sent to ${user.email}`);
//     setBookingDetails(null);
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
//       {/* Header */}
//       <header className="bg-gradient-to-r from-red-600 to-red-500 p-4 text-white fixed top-0 w-full z-50 shadow-lg">
//         <div className="flex justify-between items-center h-full max-w-7xl mx-auto">
//           <div className="flex items-center space-x-8">
//             <button
//               onClick={handleHomeClick}
//               className="flex items-center focus:outline-none"
//             >
//               <FaBus className="text-white text-2xl mr-2" />
//               <h1 className="text-2xl font-bold">ApnaSafar</h1>
//             </button>

//             {/* Desktop Navigation */}
//             <nav className="hidden md:flex space-x-6">
//               <button
//                 onClick={handleHomeClick}
//                 className={`py-2 px-1 font-medium ${activeTab === 'home' ? 'border-b-2 border-white' : 'hover:opacity-80'}`}
//               >
//                 Home
//               </button>
//               <button
//                 onClick={() => setActiveTab('trips')}
//                 className={`py-2 px-1 font-medium ${activeTab === 'trips' ? 'border-b-2 border-white' : 'hover:opacity-80'}`}
//               >
//                 My Trips
//               </button>
//               <button
//                 onClick={() => setActiveTab('offers')}
//                 className={`py-2 px-1 font-medium ${activeTab === 'offers' ? 'border-b-2 border-white' : 'hover:opacity-80'}`}
//               >
//                 Offers
//               </button>
//               <button
//                 onClick={() => setActiveTab('help')}
//                 className={`py-2 px-1 font-medium ${activeTab === 'help' ? 'border-b-2 border-white' : 'hover:opacity-80'}`}
//               >
//                 Help
//               </button>
//             </nav>
//           </div>

//           <div className="flex items-center space-x-6">
//             {!user && (
//               <button
//                 onClick={() => {
//                   setShowLoginModal(true);
//                   setAuthMode('signup');
//                 }}
//                 className="hidden md:block text-white text-sm font-medium hover:underline"
//               >
//                 Login / Sign Up
//               </button>
//             )}

//             <UserDropdown
//               user={user}
//               onLogout={handleLogout}
//               onLoginClick={() => {
//                 setShowLoginModal(true);
//                 setAuthMode('signup');
//               }}
//             />

//             <div className="hidden md:flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-full cursor-pointer hover:bg-opacity-30">
//               <FaPhone className="text-white" />
//               <span className="text-sm font-medium">24x7 Support</span>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="mt-16 pb-16 flex-1 overflow-y-auto">
//         {!searchClicked ? (
//           <Home
//             from={from}
//             to={to}
//             date={date}
//             setFrom={setFrom}
//             setTo={setTo}
//             setDate={setDate}
//             handleSearch={handleSearch}
//             formatDate={formatDate}
//             popularRoutes={popularRoutes}
//             setSearchClicked={setSearchClicked}
//           />
//         ) : (
//           <div className="relative">
//             {/* Background Image */}
//             <div
//               className="absolute inset-0 bg-cover bg-center z-0 opacity-10"
//               // style={{ backgroundImage: `url(${BACKGROUND_IMAGE})` }}
//             ></div>

//             <div className="relative z-10">
//               {/* Search Summary Bar */}
//               <div className="hidden md:block mx-auto p-4 bg-blue-100 sticky top-0 z-40 rounded-lg shadow-md w-auto">
//   <div className="flex items-end gap-4">
//     {/* FROM Section */}
//     <div className="flex-1">
//       <label className="block text-xs font-medium text-red-500 uppercase mb-1">FROM</label>
//       <div className="flex items-center border-b border-gray-300 pb-2">
//         <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
//         <input
//           type="text"
//           value={from}
//           onChange={(e) => setFrom(e.target.value)}
//           placeholder="Jaipur"
//           className="w-full p-1 focus:outline-none text-lg font-medium bg-transparent hover:bg-gray-100 rounded-sm"
//         />
//       </div>
//     </div>

//     {/* Swap Button */}
//     <button 
//       onClick={() => { const temp = from; setFrom(to); setTo(temp); }}
//       className="bg-transparent border border-gray-300 p-2 rounded-full shadow-sm hover:bg-gray-50 transform hover:rotate-180 transition-all duration-300 mb-1"
//     >
//       <FaExchangeAlt className="text-gray-600" />
//     </button>

//     {/* TO Section */}
//     <div className="flex-1">
//       <label className="block text-xs font-medium text-red-500 uppercase mb-1">TO</label>
//       <div className="flex items-center border-b border-gray-300 pb-2">
//         <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
//         <input
//           type="text"
//           value={to}
//           onChange={(e) => setTo(e.target.value)}
//           placeholder="Chandigarh"
//           className="w-full p-1 focus:outline-none text-lg font-medium bg-transparent hover:bg-gray-100 rounded-sm"
//         />
//       </div>
//     </div>

//     {/* DATE Section */}
//     <div className="flex-1">
//       <label className="block text-xs font-medium text-red-500 uppercase mb-1">DEPART</label>
//       <div className="flex items-center border-b border-gray-300 pb-2">
//         <FaCalendarAlt className="text-red-500 mr-2" />
//         <DatePicker
//           selected={date}
//           onChange={(date) => setDate(date)}
//           minDate={new Date()}
//           dateFormat="EEE. d MMM yyyy"
//           className="w-full p-1 focus:outline-none text-lg font-medium bg-transparent hover:bg-gray-100 rounded-sm"
//           placeholderText="Thu. 3 Apr 2025"
//         />
//       </div>
//     </div>

//     {/* SEARCH Button */}
//     <button
//       onClick={handleSearch}
//       disabled={!from || !to}
//       className="bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-lg font-bold mb-1"
//     >
//       SEARCH
//     </button>
//   </div>
// </div>

//               {/* Desktop Layout - Two Columns */}
//               <div className="hidden md:flex gap-1 px-6 py-4 space-y-0">
//                 {/* Filters Column (Left) */}
//                 <div className="w-72 flex-shrink-0 w-auto">
//                   <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-30">
//                     <div className="flex justify-between items-center mb-6">
//                       <h3 className="text-xl font-bold text-gray-800">Filters</h3>
//                       <button
//                         className="text-red-500 text-sm font-medium hover:underline"
//                         onClick={() => {
//                           setSelectedBusTypes([]);
//                           setSelectedBoardingPoints([]);
//                           setSelectedDroppingPoints([]);
//                         }}
//                       >
//                         Reset All
//                       </button>
//                     </div>

//                     {/* Price Range Filter */}
//                     <div className="mb-8">
//                       <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Price Range</h4>
//                       <div className="px-2">
//                         <input
//                           type="range"
//                           min="500"
//                           max="5000"
//                           step="100"
//                           className="w-full accent-red-500"
//                         />
//                         <div className="flex justify-between mt-2 text-xs text-gray-500">
//                           <span>₹500</span>
//                           <span>₹5000</span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Bus Types Filter */}
//                     <div className="mb-8">
//                       <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Bus Types</h4>
//                       <div className="space-y-3">
//                         {['AC', 'Non-AC', 'Sleeper', 'Seater'].map(type => (
//                           <label key={type} className="flex items-center justify-between cursor-pointer">
//                             <div className="flex items-center">
//                               <input
//                                 type="checkbox"
//                                 checked={selectedBusTypes.includes(type)}
//                                 onChange={() => toggleBusType(type)}
//                                 className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
//                               />
//                               <span className="ml-3 text-gray-700">{type}</span>
//                             </div>
//                             <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
//                               {buses.filter(b => b.busType === type).length}
//                             </span>
//                           </label>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Departure Time Filter */}
//                     <div className="mb-8">
//                       <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Departure Time</h4>
//                       <div className="grid grid-cols-2 gap-3">
//                         {[
//                           { label: 'Early Morning', time: '12AM - 6AM' },
//                           { label: 'Morning', time: '6AM - 12PM' },
//                           { label: 'Afternoon', time: '12PM - 6PM' },
//                           { label: 'Night', time: '6PM - 12AM' }
//                         ].map((slot, index) => (
//                           <button
//                             key={index}
//                             className={`border rounded-lg p-2 text-center hover:border-red-400 transition-colors ${selectedBusTypes.includes(slot.label) ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
//                           >
//                             <div className="text-sm font-medium">{slot.label}</div>
//                             <div className="text-xs text-gray-500">{slot.time}</div>
//                           </button>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Boarding Points Filter */}
//                     <div className="mb-8">
//                       <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Boarding Points</h4>
//                       <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
//                         {boardingPoints.map((point, index) => (
//                           <label key={index} className="flex items-center cursor-pointer">
//                             <input
//                               type="checkbox"
//                               checked={selectedBoardingPoints.includes(point)}
//                               onChange={() => toggleBoardingPoint(point)}
//                               className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
//                             />
//                             <div className="ml-3">
//                               <div className="text-gray-700">{point}</div>
//                               <div className="text-xs text-gray-500">30 mins before departure</div>
//                             </div>
//                           </label>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Dropping Points Filter */}
//                     <div className="mb-8">
//                       <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Dropping Points</h4>
//                       <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
//                         {droppingPoints.map((point, index) => (
//                           <label key={index} className="flex items-center cursor-pointer">
//                             <input
//                               type="checkbox"
//                               checked={selectedDroppingPoints.includes(point)}
//                               onChange={() => toggleDroppingPoint(point)}
//                               className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
//                             />
//                             <div className="ml-3">
//                               <div className="text-gray-700">{point}</div>
//                               <div className="text-xs text-gray-500">Estimated arrival time</div>
//                             </div>
//                           </label>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Results Column (Right) */}
//                 <div className="flex-1">
//                   {/* Sort and Filter Options */}
//                   <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-4">
//                         <div className="relative">
//                           <select
//                             value={sortBy}
//                             onChange={(e) => setSortBy(e.target.value)}
//                             className="appearance-none bg-white border border-gray-300 rounded-lg pl-4 pr-8 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
//                           >
//                             <option value="price">Price: Low to High</option>
//                             <option value="departure">Departure Time</option>
//                             <option value="rating">Highest Rating</option>
//                           </select>
//                           <FaChevronDown className="absolute right-3 top-3 text-xs text-gray-500" />
//                         </div>
//                         <button
//                           onClick={() => setShowFilters(!showFilters)}
//                           className="flex items-center text-gray-700 hover:text-red-500"
//                         >
//                           <FaFilter className="mr-2" />
//                           <span>Filters</span>
//                         </button>
//                       </div>
//                     </div>

//                     {/* Quick Filters */}
//                     <div className="flex space-x-3 mt-3">
//                       <button className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-medium">
//                         AC Buses
//                       </button>
//                       <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
//                         Sleeper
//                       </button>
//                       <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
//                         Free Cancellation
//                       </button>
//                     </div>
//                   </div>

//                   {/* Bus Listings */}
//                   <div className="space-y-2">
//                     {sortedBuses.map(bus => {
//                       const price = parseInt(bus.price.replace('₹', ''));
//                       const discountPrice = parseInt(bus.discountPrice.replace('₹', ''));
//                       const discountPercent = Math.round(((price - discountPrice) / price) * 100);
//                       const isPremium = bus.operator === 'Premium Partner';
//                       const isRSRTC = bus.operator === 'RSRTC';

//                       return (
//                         <div key={bus.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-red-300 transition-all space-y-0">
//                           {/* Bus Header */}
//                           <div className="flex justify-between items-start mb-4">
//                             <div>
//                               <div className="flex items-center">
//                                 <h3 className="font-bold text-xl text-gray-800 mr-3">{bus.name}</h3>
//                                 {isPremium && (
//                                   <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
//                                     Premium Partner
//                                   </span>
//                                 )}
//                                 {isRSRTC && (
//                                   <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
//                                     RSRTC
//                                   </span>
//                                 )}
//                               </div>
//                               <div className="text-gray-500 flex items-center mt-1">
//                                 {bus.type.includes('AC') ? <FaSnowflake className="text-blue-400 mr-1" /> : null}
//                                 {bus.type}
//                                 {bus.liveTracking && (
//                                   <span className="ml-3 text-green-600 text-xs bg-green-50 px-2 py-0.5 rounded-full flex items-center">
//                                     <FaInfoCircle className="mr-1" />
//                                     Live Tracking
//                                   </span>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
//                               <FaStar className="text-yellow-400 mr-1" />
//                               <span className="font-medium">{bus.rating}</span>
//                               <span className="text-xs text-gray-500 ml-1">({bus.reviews})</span>
//                             </div>
//                           </div>

//                           {/* Timings and Duration */}
//                           <div className="grid grid-cols-3 gap-4 my-6">
//                             <div className="text-center">
//                               <div className="font-bold text-2xl">{bus.departure}</div>
//                               <div className="text-sm text-gray-500">{from}</div>
//                             </div>

//                             <div className="text-center">
//                               <div className="text-sm text-gray-500">{bus.duration}</div>
//                               <div className="relative mt-3">
//                                 <div className="border-t-2 border-dashed border-gray-300 absolute top-1/2 w-full"></div>
//                                 <div className="relative flex justify-center">
//                                   <div className="bg-white p-1 rounded-full border border-gray-300">
//                                     <FaBus className="text-gray-400 text-xs" />
//                                   </div>
//                                 </div>
//                               </div>
//                               <div className="text-xs text-green-600 mt-3 flex items-center justify-center">
//                                 <FaInfoCircle className="mr-1" />
//                                 {bus.cancellation}
//                               </div>
//                             </div>

//                             <div className="text-center">
//                               <div className="font-bold text-2xl">{bus.arrival}</div>
//                               <div className="text-sm text-gray-500">{to}</div>
//                             </div>
//                           </div>

//                           {/* Amenities */}
//                           <div className="flex items-center space-x-4 mb-5">
//                             {bus.amenities.map(amenity => (
//                               <div
//                                 key={amenity}
//                                 className="text-gray-500 hover:text-red-500 transition-colors"
//                                 title={amenity.charAt(0).toUpperCase() + amenity.slice(1)}
//                               >
//                                 {getAmenityIcon(amenity)}
//                               </div>
//                             ))}
//                           </div>

//                           {/* Price and CTA */}
//                           <div className="flex justify-between items-center pt-4 border-t">
//                             <div>
//                               <div className="flex items-center">
//                                 <span className="text-lg font-bold text-red-600">
//                                   <FaRupeeSign className="inline mr-1" />
//                                   {bus.discountPrice}
//                                 </span>
//                                 <span className="text-sm text-gray-500 ml-2 line-through">{bus.price}</span>
//                                 <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full ml-2">
//                                   {discountPercent}% OFF
//                                 </span>
//                               </div>
//                               <div className="text-xs text-gray-500 mt-1">
//                                 {bus.availableSeats} seats left • {bus.seats} seats
//                               </div>
//                             </div>
//                             <button
//                               onClick={() => handleViewSeats(bus)}
//                               className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-6 py-3 rounded-lg font-medium shadow-md transition-all transform hover:scale-105"
//                             >
//                               View Seats
//                             </button>
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>

//                   {sortedBuses.length === 0 && (
//                     <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
//                       <FaBus className="text-5xl text-gray-300 mx-auto mb-4" />
//                       <h3 className="text-xl font-medium text-gray-800 mb-2">No buses found</h3>
//                       <p className="text-gray-600 mb-6">We couldn't find any buses matching your filters.</p>
//                       <button
//                         onClick={() => {
//                           setSelectedBusTypes([]);
//                           setSelectedBoardingPoints([]);
//                           setSelectedDroppingPoints([]);
//                         }}
//                         className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium"
//                       >
//                         Clear all filters
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Mobile Layout - Single Column */}
//               <div className="md:hidden">
//                 {/* Mobile Filters and Sort */}
//                 <div className="bg-white sticky top-16 z-10 p-3 border-b shadow-sm">
//                   <div className="flex justify-between items-center">
//                     <button
//                       className="flex items-center text-gray-700 hover:text-red-500"
//                       onClick={() => setShowFilters(!showFilters)}
//                     >
//                       <FaFilter className="mr-2" />
//                       <span>Filters</span>
//                       {(selectedBusTypes.length > 0 || selectedBoardingPoints.length > 0 || selectedDroppingPoints.length > 0) && (
//                         <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                           {selectedBusTypes.length + selectedBoardingPoints.length + selectedDroppingPoints.length}
//                         </span>
//                       )}
//                     </button>
//                     <div className="flex items-center space-x-2">
//                       <span className="text-sm text-gray-600">Sort by:</span>
//                       <button
//                         className={`px-3 py-1 rounded-full text-sm ${sortBy === 'departure' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
//                         onClick={() => setSortBy('departure')}
//                       >
//                         Departure
//                       </button>
//                       <button
//                         className={`px-3 py-1 rounded-full text-sm ${sortBy === 'price' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
//                         onClick={() => setSortBy('price')}
//                       >
//                         Price
//                       </button>
//                       <button
//                         className={`px-3 py-1 rounded-full text-sm ${sortBy === 'rating' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
//                         onClick={() => setSortBy('rating')}
//                       >
//                         Rating
//                       </button>
//                     </div>
//                   </div>
//                 </div>

//                 {showFilters && (
//                   <div className="bg-white p-4 border-b shadow-md">
//                     <div className="flex justify-between items-center mb-3">
//                       <h3 className="font-bold">Filters</h3>
//                       <button
//                         className="text-red-500 text-sm hover:underline"
//                         onClick={() => {
//                           setSelectedBusTypes([]);
//                           setSelectedBoardingPoints([]);
//                           setSelectedDroppingPoints([]);
//                         }}
//                       >
//                         Reset All
//                       </button>
//                     </div>

//                     <div className="space-y-4">
//                       {/* Bus Types filter section */}
//                       <div>
//                         <div className="flex justify-between items-center mb-2 mt-8">
//                           <span className="font-medium">Bus Types</span>
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                           {['AC', 'Non-AC', 'Sleeper', 'Seater'].map(type => (
//                             <button
//                               key={type}
//                               onClick={() => toggleBusType(type)}
//                               className={`px-3 py-1 border rounded-full text-sm flex items-center ${selectedBusTypes.includes(type)
//                                 ? 'bg-red-100 border-red-300 text-red-600'
//                                 : 'border-gray-300 hover:bg-gray-50'
//                                 }`}
//                             >
//                               {type}
//                               {selectedBusTypes.includes(type) && (
//                                 <FaTimes className="ml-1 text-xs" />
//                               )}
//                             </button>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Boarding Points filter section */}
//                       <div>
//                         <div className="flex justify-between items-center mb-2">
//                           <span className="font-medium">Boarding Points</span>
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                           {boardingPoints.slice(0, 5).map(point => (
//                             <button
//                               key={point}
//                               onClick={() => toggleBoardingPoint(point)}
//                               className={`px-3 py-1 border rounded-full text-sm flex items-center ${selectedBoardingPoints.includes(point)
//                                 ? 'bg-red-100 border-red-300 text-red-600'
//                                 : 'border-gray-300 hover:bg-gray-50'
//                                 }`}
//                             >
//                               {point}
//                               {selectedBoardingPoints.includes(point) && (
//                                 <FaTimes className="ml-1 text-xs" />
//                               )}
//                             </button>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Dropping Points filter section */}
//                       <div>
//                         <div className="flex justify-between items-center mb-2">
//                           <span className="font-medium">Dropping Points</span>
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                           {droppingPoints.slice(0, 5).map(point => (
//                             <button
//                               key={point}
//                               onClick={() => toggleDroppingPoint(point)}
//                               className={`px-3 py-1 border rounded-full text-sm flex items-center ${selectedDroppingPoints.includes(point)
//                                 ? 'bg-red-100 border-red-300 text-red-600'
//                                 : 'border-gray-300 hover:bg-gray-50'
//                                 }`}
//                             >
//                               {point}
//                               {selectedDroppingPoints.includes(point) && (
//                                 <FaTimes className="ml-1 text-xs" />
//                               )}
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {/* Mobile Bus Listings */}
//                 <div className="pb-4 mt-16">
//                   {sortedBuses.length > 0 ? (
//                     sortedBuses.map(bus => {
//                       const price = parseInt(bus.price.replace('₹', ''));
//                       const discountPrice = parseInt(bus.discountPrice.replace('₹', ''));
//                       const discountPercent = Math.round(((price - discountPrice) / price) * 100);
//                       return (
//                         <div key={bus.id} className="bg-white p-4 mb-3 mx-4 rounded-lg shadow-sm border border-gray-100">
//                           <div className="flex justify-between items-start mb-2">
//                             <div>
//                               <h3 className="font-bold text-lg">{bus.name}</h3>
//                               <div className="text-sm text-gray-500 flex items-center">
//                                 {bus.type.includes('AC') ? <FaSnowflake className="text-blue-400 mr-1" /> : null}
//                                 {bus.type}
//                                 {bus.operator === 'Premium Partner' && (
//                                   <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded ml-2">
//                                     {bus.operator}
//                                   </span>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="flex items-center bg-green-50 px-2 py-1 rounded">
//                               <FaStar className="text-yellow-400 mr-1" />
//                               <span className="font-medium">{bus.rating}</span>
//                               <span className="text-xs text-gray-500 ml-1">({bus.reviews})</span>
//                             </div>
//                           </div>

//                           <div className="flex justify-between items-center my-4">
//                             <div className="text-center">
//                               <div className="font-bold text-lg">{bus.departure}</div>
//                               <div className="text-xs text-gray-500">{from}</div>
//                             </div>

//                             <div className="flex-1 px-4">
//                               <div className="relative">
//                                 <div className="border-t-2 border-dashed border-gray-300 absolute top-1/2 w-full"></div>
//                                 <div className="relative flex justify-center">
//                                   <div className="bg-white px-2 text-xs text-gray-500">
//                                     {bus.duration}
//                                   </div>
//                                 </div>
//                               </div>
//                               <div className="text-center text-xs text-green-600 mt-2 flex items-center justify-center">
//                                 <FaInfoCircle className="mr-1" />
//                                 {bus.cancellation}
//                               </div>
//                             </div>

//                             <div className="text-center">
//                               <div className="font-bold text-lg">{bus.arrival}</div>
//                               <div className="text-xs text-gray-500">{to}</div>
//                             </div>
//                           </div>

//                           <div className="flex items-center space-x-4 mb-3">
//                             {bus.amenities.map(amenity => (
//                               <div key={amenity} className="text-gray-500" title={amenity.charAt(0).toUpperCase() + amenity.slice(1)}>
//                                 {getAmenityIcon(amenity)}
//                               </div>
//                             ))}
//                           </div>

//                           <div className="flex justify-between items-center pt-3 border-t">
//                             <div>
//                               <div className="flex items-center">
//                                 <FaRupeeSign className="text-gray-500" />
//                                 <span className="text-lg font-bold ml-1">{bus.discountPrice}</span>
//                                 <span className="text-xs text-gray-500 ml-1 line-through">{bus.price}</span>
//                                 <span className="text-xs text-green-600 ml-1">
//                                   {discountPercent}% off
//                                 </span>
//                               </div>
//                               <div className="text-xs text-gray-500">
//                                 {bus.availableSeats} seats left {bus.busNumber}
//                               </div>
//                             </div>
//                             <button
//                               onClick={() => handleViewSeats(bus)}
//                               className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors"
//                             >
//                               View Seats
//                             </button>
//                           </div>
//                         </div>
//                       );
//                     })
//                   ) : (
//                     <div className="text-center py-8 text-gray-500">
//                       <div className="bg-white p-6 rounded-lg shadow-sm">
//                         <FaBus className="text-4xl text-gray-300 mx-auto mb-4" />
//                         <h3 className="text-lg font-medium mb-2">No buses found</h3>
//                         <p className="mb-4">We couldn't find any buses matching your filters.</p>
//                         <button
//                           onClick={() => {
//                             setSelectedBusTypes([]);
//                             setSelectedBoardingPoints([]);
//                             setSelectedDroppingPoints([]);
//                           }}
//                           className="text-red-500 font-medium hover:underline"
//                         >
//                           Clear all filters
//                         </button>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </main>

//       {/* Fixed Bottom Navigation */}
//       <nav className="bg-white border-t flex justify-around p-3 fixed bottom-0 w-full md:hidden z-50" style={{ height: '64px' }}>
//         <button
//           onClick={() => {
//             handleHomeClick();
//             setActiveTab('home');
//           }}
//           className={`flex flex-col items-center ${activeTab === 'home' ? 'text-red-600' : 'text-gray-500'}`}
//         >
//           <FaHome className="text-lg" />
//           <span className="text-xs mt-1">Home</span>
//         </button>
//         <button
//           onClick={() => setActiveTab('trips')}
//           className={`flex flex-col items-center ${activeTab === 'trips' ? 'text-red-600' : 'text-gray-500'}`}
//         >
//           <FaTicketAlt className="text-lg" />
//           <span className="text-xs mt-1">My Trips</span>
//         </button>
//         <button
//           onClick={() => setActiveTab('offers')}
//           className={`flex flex-col items-center ${activeTab === 'offers' ? 'text-red-600' : 'text-gray-500'}`}
//         >
//           <FaTag className="text-lg" />
//           <span className="text-xs mt-1">Offers</span>
//         </button>
//         <button
//           onClick={() => {
//             if (user) {
//               setActiveTab('account');
//             } else {
//               setShowLoginModal(true);
//               setAuthMode('login');
//             }
//           }}
//           className={`flex flex-col items-center ${activeTab === 'account' ? 'text-red-600' : 'text-gray-500'}`}
//         >
//           <FaUser className="text-lg" />
//           <span className="text-xs mt-1">Account</span>
//         </button>
//       </nav>

//       {/* Modals */}
//       {showSeatSelection && selectedBus && (
//         <SeatSelection
//           bus={selectedBus}
//           onClose={() => setShowSeatSelection(false)}
//           onProceed={handleProceedToPayment}
//           user={user}
//           setUser={setUser}
//           boardingPoints={selectedBus.boardingPoints}
//           droppingPoints={selectedBus.droppingPoints}
//         />
//       )}

//       {bookingDetails && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg p-6 max-w-md w-full">
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-xl font-bold">Booking Summary</h2>
//               <button onClick={() => setBookingDetails(null)} className="text-gray-500 hover:text-red-500">
//                 <FaTimes />
//               </button>
//             </div>

//             <div className="space-y-4">
//               <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
//                 <h3 className="font-medium">{bookingDetails.bus.name}</h3>
//                 <p className="text-sm text-gray-600">{bookingDetails.bus.type}</p>
//                 <div className="mt-2 grid grid-cols-2 gap-2">
//                   <div>
//                     <p className="text-xs text-gray-500">Booking ID</p>
//                     <p className="text-sm font-medium">{bookingDetails.bookingId}</p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500">Travel Date</p>
//                     <p className="text-sm font-medium">{formatDate(bookingDetails.bookingDate)}</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-sm text-gray-500">From</p>
//                   <p className="font-medium">{from}</p>
//                   <p className="text-sm text-gray-600 mt-1">
//                     <span className="font-medium">Board:</span> {bookingDetails.boardingPoint}
//                   </p>
//                   <p className="text-xs text-gray-500 mt-1">
//                     <FaClock className="inline mr-1" />
//                     {bookingDetails.bus.departure}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-500">To</p>
//                   <p className="font-medium">{to}</p>
//                   <p className="text-sm text-gray-600 mt-1">
//                     <span className="font-medium">Drop:</span> {bookingDetails.droppingPoint}
//                   </p>
//                   <p className="text-xs text-gray-500 mt-1">
//                     <FaClock className="inline mr-1" />
//                     {bookingDetails.bus.arrival}
//                   </p>
//                 </div>
//               </div>

//               <div className="border-t pt-3">
//                 <p className="font-medium mb-2">Passenger Details</p>
//                 {bookingDetails.seats.map(seat => (
//                   <div key={seat} className="mb-2 text-sm">
//                     <p>
//                       <span className="font-medium">Seat {seat}:</span> {bookingDetails.passengerDetails[seat]?.name}
//                       ({bookingDetails.passengerDetails[seat]?.age} yrs,
//                       {bookingDetails.passengerDetails[seat]?.gender})
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <div className="border-t pt-3">
//                 <div className="flex justify-between text-sm">
//                   <span>Base Fare:</span>
//                   <span>₹{bookingDetails.total}</span>
//                 </div>
//                 <div className="flex justify-between text-sm mt-1">
//                   <span>Taxes & Fees:</span>
//                   <span>₹{(bookingDetails.total * 0.18).toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t">
//                   <span>Total Amount:</span>
//                   <span>₹{(bookingDetails.total * 1.18).toFixed(2)}</span>
//                 </div>
//               </div>

//               <div className="pt-3 border-t">
//                 <p className="text-sm text-gray-600 mb-2">
//                   Ticket and payment link will be sent to:
//                 </p>
//                 <p className="font-medium">{user?.email}</p>
//                 <p className="font-medium">{user?.phone}</p>
//               </div>

//               <button
//                 className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-medium mt-4"
//                 onClick={handlePayment}
//               >
//                 Proceed to Payment
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {showLoginModal && (
//         <AuthForm
//           onLogin={(userData) => {
//             setUser(userData);
//             setShowLoginModal(false);
//           }}
//           onSignup={handleSignup}
//           onClose={() => setShowLoginModal(false)}
//           mode={authMode}
//           setMode={setAuthMode}
//         />
//       )}
//     </div>
//   );
// };