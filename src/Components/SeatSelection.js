import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  FaTimes, FaStar, FaRupeeSign, FaUser,
  FaMapMarkerAlt, FaClock, FaInfoCircle, FaExclamationCircle, FaArrowLeft,
  FaBus, FaBed, FaWifi, FaSnowflake, FaWater, FaUtensils, FaPlug,
  FaSpinner
} from 'react-icons/fa';
import { MdDirectionsBus, MdKingBed, MdAirlineSeatReclineNormal } from 'react-icons/md';
import { IoIosArrowForward } from 'react-icons/io';
import { AuthForm } from './AuthForm';
import axios from 'axios'; // Make sure to install axios

// Mock API functions - replace these with actual API calls
const api = {
  fetchBusDetails: async (busId) => {
    // In a real app, this would be: return axios.get(`/api/buses/${busId}`);
    return {
      data: {
        id: busId,
        name: 'Volvo AC Sleeper',
        type: 'AC Sleeper (2+1)',
        rating: '4.9',
        duration: '9h 40m',
        departure: '21:00',
        arrival: '06:40',
        discountPrice: '₹1,139',
        seats: 40,
        route: [
          'Chandigarh', 'Zirakpur(punjab)', 'Ambala (Haryana)', 
          'Kurukshetra', 'Karnal', 'Panipat', 'Murthal', 
          'Sonipat', 'Dharuhera', 'Bawal'
        ],
        from: 'Chandigarh',
        to: 'Jaipur (Rajasthan)',
        amenities: ['AC', 'Sleeper', 'WiFi', 'Water Bottle', 'Charging Point'],
        photos: [
          'https://5.imimg.com/data5/ANDROID/Default/2022/11/JN/LC/CG/113379803/product-jpeg.jpg',
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm_8vNnRnubfedNmY3ZtM-F3HQdA5O09cFyZGG_7-hk2VMEB0BfUvYZMIpbQX01gGLXVg&usqp=CAU',
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScD6rNlKLJyzhGwAgibMG3p3J3gfS0Ikl9-t1bBCz-uLlAKrkf9hbGJGvnDBfTt7Hwdn4&usqp=CAU',
        ],
        boardingPoints: [
          { id: 'bp1', name: 'Chandigarh ISBT', time: '20:30', address: 'Sector 43, Chandigarh' },
          { id: 'bp2', name: 'Zirakpur Bus Stand', time: '21:15', address: 'Near Flyover, Zirakpur' }
        ],
        droppingPoints: [
          { id: 'dp1', name: 'Jaipur Main Bus Stand', time: '06:40', address: 'Sindhi Camp, Jaipur' },
          { id: 'dp2', name: 'Jaipur Airport', time: '06:20', address: 'Sanganer, Jaipur' }
        ],
        reviews: [
          { id: 'r1', rating: 5, comment: 'Very comfortable journey', author: 'Rahul', date: '2 days ago' },
          { id: 'r2', rating: 4, comment: 'Good service but delayed', author: 'Priya', date: '1 week ago' },
        ]
      }
    };
  },

  fetchBookedSeats: async (busId) => {
    // return axios.get(`/api/buses/${busId}/seats`);
    return {
      data: {
        'L1': { gender: 'male', name: 'Rahul' },
        'L3': { gender: 'male', name: 'Vikram' },
        'U2': { gender: 'female', name: 'Priya' },
        'U7': { gender: 'male', name: 'Amit' },
        'U10': { gender: 'female', name: 'Neha' }
      }
    };
  },

  bookSeats: async (bookingData) => {
    // return axios.post('/api/bookings', bookingData);
    console.log('Booking data:', bookingData);
    return { data: { success: true, bookingId: 'BK123456', paymentUrl: '/payment' } };
  },

  checkAvailability: async (busId, seats) => {
    // return axios.post(`/api/buses/${busId}/check-availability`, { seats });
    return { data: { available: true } };
  }
};

const SeatSelection = ({ 
  busId, 
  onClose, 
  onProceed, 
  user, 
  setUser, 
  onLoginSuccess 
}) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [passengerDetails, setPassengerDetails] = useState({});
  const [currentStep, setCurrentStep] = useState('seats');
  const [showLoginForm, setShowLoginForm] = useState(!user);
  const [selectedBoardingPoint, setSelectedBoardingPoint] = useState(null);
  const [selectedDroppingPoint, setSelectedDroppingPoint] = useState(null);
  const [seatError, setSeatError] = useState('');
  const [activeDeck, setActiveDeck] = useState('lower');
  const [activeTab, setActiveTab] = useState('seats');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bus, setBus] = useState(null);
  const [bookedSeats, setBookedSeats] = useState({});
  const [apiError, setApiError] = useState(null);

  // Fetch bus details and booked seats on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [busResponse, seatsResponse] = await Promise.all([
          api.fetchBusDetails(busId),
          api.fetchBookedSeats(busId)
        ]);
        setBus(busResponse.data);
        setBookedSeats(seatsResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
        setApiError('Failed to load bus details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [busId]);

  const lowerDeckLayout = [
    ['L1', 'L2', null, 'L3', 'L4'],
    ['L5', 'L6', null, 'L7', 'L8'],
    ['L9', 'L10', null, 'L11', 'L12'],
    ['L13', 'L14', null, 'L15', 'L16'],
    ['L17', 'L18', null, 'L19', 'L20'],
    ['L21', 'L22', null, 'L23', 'L24'],
  ];

  const upperDeckLayout = [
    ['U1', 'U2', null, 'U3', 'U4'],
    ['U5', 'U6', null, 'U7', 'U8'],
    ['U9', 'U10', null, 'U11', 'U12'],
    ['U13', 'U14', null, 'U15', 'U16'],
    ['U17', 'U18', null, 'U19', 'U20'],
    ['U21', 'U22', null, 'U23', 'U24'],
  ];

  const getAdjacentSeats = (seat) => {
    const layout = activeDeck === 'lower' ? lowerDeckLayout : upperDeckLayout;
    const adjacent = [];
    
    for (let i = 0; i < layout.length; i++) {
      const row = layout[i];
      const seatIndex = row.indexOf(seat);
      
      if (seatIndex !== -1) {
        if (seatIndex > 0 && row[seatIndex - 1]) {
          adjacent.push(row[seatIndex - 1]);
        }
        if (seatIndex < row.length - 1 && row[seatIndex + 1]) {
          adjacent.push(row[seatIndex + 1]);
        }
        break;
      }
    }
    
    return adjacent;
  };

  const getAdjacentGenderRestriction = (seat) => {
    const adjacentSeats = getAdjacentSeats(seat);
    
    for (const adjSeat of adjacentSeats) {
      if (bookedSeats[adjSeat]) {
        return bookedSeats[adjSeat].gender;
      }
    }
    return null;
  };

  const toggleSeat = async (seat) => {
    if (bookedSeats[seat]) return;

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
      setPassengerDetails(prev => {
        const newDetails = {...prev};
        delete newDetails[seat];
        return newDetails;
      });
      setSeatError('');
    } else {
      if (selectedSeats.length >= 6) {
        setSeatError('You can book maximum 6 seats at a time');
        return;
      }
      
      // Check seat availability with API
      try {
        const response = await api.checkAvailability(busId, [...selectedSeats, seat]);
        if (!response.data.available) {
          setSeatError('One or more seats are no longer available. Please refresh and try again.');
          return;
        }
      } catch (error) {
        console.error('Error checking availability:', error);
        setSeatError('Failed to check seat availability. Please try again.');
        return;
      }
      
      const restriction = getAdjacentGenderRestriction(seat);
      const newSelectedSeats = [...selectedSeats, seat];
      setSelectedSeats(newSelectedSeats);
      
      if (restriction) {
        setPassengerDetails(prev => ({
          ...prev,
          [seat]: {
            ...prev[seat],
            gender: restriction
          }
        }));
      } 
      
      setSeatError('');
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      setSeatError('Please select at least one seat');
      return;
    }
    
    setCurrentStep('boarding');
  };

  const handleBoardingSelect = (point) => {
    setSelectedBoardingPoint(point);
    setCurrentStep('dropping');
  };

  const handleDroppingSelect = (point) => {
    setSelectedDroppingPoint(point);

    if (!user) {
      setShowLoginForm(true);
    } else {
      setCurrentStep('passengers');
    }
  };

  const handlePassengerChange = (seat, field, value) => {
    const newDetails = {
      ...passengerDetails,
      [seat]: {
        ...passengerDetails[seat],
        [field]: value
      }
    };
    
    setPassengerDetails(newDetails);
  };

  const getSeatColor = (seat) => {
    if (bookedSeats[seat]) {
      return bookedSeats[seat].gender === 'male' ? 'bg-blue-400' : 'bg-pink-400';
    }
    
    if (selectedSeats.includes(seat)) {
      const gender = passengerDetails[seat]?.gender;
      const restriction = getAdjacentGenderRestriction(seat);
      
      if (restriction) {
        return restriction === 'female' ? 'bg-pink-300' : 'bg-blue-300';
      }
      return gender === 'female' ? 'bg-pink-200' : 
             gender === 'male' ? 'bg-blue-200' : 'bg-green-500';
    }
    
    return 'bg-gray-200 hover:bg-gray-300';
  };

  const getSeatTitle = (seat) => {
    if (bookedSeats[seat]) {
      return `Booked by ${bookedSeats[seat].gender} passenger`;
    }
    
    if (selectedSeats.includes(seat)) {
      const restriction = getAdjacentGenderRestriction(seat);
      if (restriction) {
        return `Seat ${seat} must be ${restriction} (adjacent to booked ${restriction} passenger)`;
      }
      return `Selected seat ${seat}`;
    }
    
    const restriction = getAdjacentGenderRestriction(seat);
    if (restriction) {
      return `Must be ${restriction} (adjacent to booked ${restriction} passenger)`;
    }
    
    return `Available seat ${seat}`;
  };

  const calculateTotal = () => {
    if (!bus) return 0;
    const price = parseInt(bus.discountPrice.replace('₹', '').replace(',', ''));
    return selectedSeats.length * price;
  };

  const getSeatTypeIcon = () => {
    if (!bus) return <MdAirlineSeatReclineNormal className="text-lg" />;
    if (bus.type.includes('Sleeper')) return <MdKingBed className="text-lg" />;
    return <MdAirlineSeatReclineNormal className="text-lg" />;
  };

  const validateSeatsBeforePayment = () => {
    if (Object.keys(passengerDetails).length !== selectedSeats.length ||
        Object.values(passengerDetails).some(p => !p.name || !p.age || !p.gender)) {
      return false;
    }
    
    return true;
  };

  const handleFinalBooking = async () => {
    if (!validateSeatsBeforePayment()) return;
    
    try {
      const bookingData = {
        busId: bus.id,
        seats: selectedSeats.map(seat => ({
          seatNumber: seat,
          passenger: passengerDetails[seat]
        })),
        boardingPoint: selectedBoardingPoint,
        droppingPoint: selectedDroppingPoint,
        totalAmount: calculateTotal(),
        userId: user?.id
      };

      const response = await api.bookSeats(bookingData);
      
      if (response.data.success) {
        onProceed(response.data.bookingId, response.data.paymentUrl);
      } else {
        setApiError('Failed to complete booking. Please try again.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      setApiError('An error occurred during booking. Please try again.');
    }
  };

  const renderPassengerGenderField = (seat) => {
    const restriction = getAdjacentGenderRestriction(seat);
    
    if (restriction) {
      return (
        <div className="flex items-center">
          <select
            value={restriction}
            disabled
            className="w-full p-2 text-sm border rounded bg-gray-100 text-gray-700"
          >
            <option value={restriction}>
              {restriction === 'female' ? 'Female (required)' : 'Male (required)'}
            </option>
          </select>
          <FaInfoCircle className="ml-2 text-blue-500" 
            title={`Adjacent to booked ${restriction} passenger`} />
        </div>
      );
    }
    
    return (
      <select
        value={passengerDetails[seat]?.gender || ''}
        onChange={(e) => handlePassengerChange(seat, 'gender', e.target.value)}
        className="w-full p-2 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-red-500"
        required
      >
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
    );
  };

  const renderSeatLegend = () => (
    <div className="flex flex-wrap gap-2 mb-4">
      <div className="flex items-center mr-4">
        <div className="w-4 h-4 bg-gray-200 rounded mr-2"></div>
        <span className="text-xs">Available</span>
      </div>
      <div className="flex items-center mr-4">
        <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
        <span className="text-xs">Selected</span>
      </div>
      <div className="flex items-center mr-4">
        <div className="w-4 h-4 bg-blue-200 rounded mr-2"></div>
        <span className="text-xs">Male</span>
      </div>
      <div className="flex items-center mr-4">
        <div className="w-4 h-4 bg-pink-200 rounded mr-2"></div>
        <span className="text-xs">Female</span>
      </div>
      <div className="flex items-center">
        <div className="w-4 h-4 bg-gray-400 rounded mr-2"></div>
        <span className="text-xs">Booked</span>
      </div>
    </div>
  );

  const renderSeatButtons = () => {
    const layout = activeDeck === 'lower' ? lowerDeckLayout : upperDeckLayout;
    
    return layout.map((row, rowIndex) => (
      <div key={rowIndex} className="flex justify-center space-x-4 mb-4">
        {row.map((seat, seatIndex) => (
          seat ? (
            <button
              key={seat}
              onClick={() => toggleSeat(seat)}
              className={`w-10 h-10 rounded flex items-center justify-center transition-colors text-white ${getSeatColor(seat)}`}
              disabled={!!bookedSeats[seat]}
              title={getSeatTitle(seat)}
            >
              {seat}
            </button>
          ) : (
            <div key={`empty-${seatIndex}`} className="w-10 h-10"></div>
          )
        ))}
      </div>
    ));
  };

  const renderAmenities = () => (
    <div className="p-4">
      <h3 className="font-bold mb-4">Amenities</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {bus?.amenities?.map((amenity, index) => (
          <div key={index} className="flex items-center">
            <span className="text-blue-500 mr-2">
              {amenity === 'AC' && <FaSnowflake />}
              {amenity === 'Sleeper' && <FaBed />}
              {amenity === 'WiFi' && <FaWifi />}
              {amenity === 'Water Bottle' && <FaWater />}
              {amenity === 'Charging Point' && <FaPlug />}
            </span>
            <span>{amenity}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBusPhotos = () => (
    <div className="p-4">
      <h3 className="font-bold mb-4">Bus Photos</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {bus?.photos?.map((photo, index) => (
          <img 
            key={index} 
            src={photo} 
            alt={`Bus ${index + 1}`} 
            className="w-full h-40 object-cover rounded-lg"
          />
        ))}
      </div>
    </div>
  );

  const renderBoardingDroppingPoints = () => (
    <div className="p-4">
      <h3 className="font-bold mb-4">Boarding & Dropping Points</h3>
      
      <div className="mb-6">
        <h4 className="font-medium mb-2">Boarding Points</h4>
        <ul className="space-y-2">
          {bus?.boardingPoints?.map((point, index) => (
            <li key={point.id} className="flex items-start">
              <FaMapMarkerAlt className="text-red-500 mt-1 mr-2" />
              <div>
                <p className="font-medium">{point.name}</p>
                <p className="text-xs text-gray-500">{point.address}</p>
                <p className="text-xs text-gray-500 mt-1 flex items-center">
                  <FaClock className="mr-1" />
                  Reporting Time: {point.time} (30 mins before departure)
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h4 className="font-medium mb-2">Dropping Points</h4>
        <ul className="space-y-2">
          {bus?.droppingPoints?.map((point, index) => (
            <li key={point.id} className="flex items-start">
              <FaMapMarkerAlt className="text-green-500 mt-1 mr-2" />
              <div>
                <p className="font-medium">{point.name}</p>
                <p className="text-xs text-gray-500">{point.address}</p>
                <p className="text-xs text-gray-500 mt-1 flex items-center">
                  <FaClock className="mr-1" />
                  Estimated Arrival: {point.time}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderReviews = () => (
    <div className="p-4">
      <h3 className="font-bold mb-4">Reviews</h3>
      <div className="space-y-4">
        {bus?.reviews?.map((review) => (
          <div key={review.id} className="border-b pb-4">
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'} />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600">{review.rating}.0</span>
            </div>
            <p className="mb-2">{review.comment}</p>
            <p className="text-sm text-gray-500">- {review.author}, {review.date}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBookingPolicies = () => (
    <div className="p-4">
      <h3 className="font-bold mb-4">Booking Policies</h3>
      <div className="space-y-3">
        <div className="flex items-start">
          <FaInfoCircle className="text-blue-500 mt-1 mr-2" />
          <div>
            <p className="font-medium">Cancellation Policy</p>
            <p className="text-sm text-gray-600">Cancellation allowed up to 6 hours before departure with 50% refund.</p>
          </div>
        </div>
        <div className="flex items-start">
          <FaInfoCircle className="text-blue-500 mt-1 mr-2" />
          <div>
            <p className="font-medium">Rescheduling Policy</p>
            <p className="text-sm text-gray-600">Rescheduling allowed up to 4 hours before departure with ₹100 fee.</p>
          </div>
        </div>
        <div className="flex items-start">
          <FaInfoCircle className="text-blue-500 mt-1 mr-2" />
          <div>
            <p className="font-medium">Luggage Policy</p>
            <p className="text-sm text-gray-600">1 hand luggage (7kg) and 1 strolley (15kg) allowed per passenger.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBusRoute = () => (
    <div className="p-4">
      <h3 className="font-bold mb-4">Bus Route</h3>
      <div className="flex items-start">
        <div className="flex flex-col items-center mr-4">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white">
            <FaMapMarkerAlt />
          </div>
          <div className="h-16 border-l-2 border-dashed border-gray-300 my-1"></div>
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
            <FaMapMarkerAlt />
          </div>
        </div>
        <div className="flex-1">
          <div className="font-medium mb-1">{bus?.from}</div>
          <div className="text-xs text-gray-500 mb-4">Departure: {bus?.departure}</div>
          
          <div className="text-sm mb-4">
            {bus?.route?.map((point, index) => (
              <div key={index} className="flex items-center mb-1">
                <IoIosArrowForward className="text-gray-500 mr-1" />
                {point}
              </div>
            ))}
          </div>
          
          <div className="font-medium mb-1">{bus?.to}</div>
          <div className="text-xs text-gray-500">Arrival: {bus?.arrival}</div>
        </div>
      </div>
    </div>
  );

  const renderSeatSelection = () => (
    <>
      <div className="mb-4">
        <h3 className="font-bold mb-3">Select Seats</h3>
        <p className="text-sm text-gray-600">
          {bus?.seats - Object.keys(bookedSeats).length} seats available • {bus?.type}
        </p>
      </div>

      {seatError && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-center">
          <FaExclamationCircle className="mr-2" />
          {seatError}
        </div>
      )}

      <div className="flex mb-4 border-b">
        <button
          onClick={() => setActiveDeck('lower')}
          className={`flex-1 py-2 font-medium ${activeDeck === 'lower' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
        >
          Lower Deck
        </button>
        <button
          onClick={() => setActiveDeck('upper')}
          className={`flex-1 py-2 font-medium ${activeDeck === 'upper' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'}`}
        >
          Upper Deck
        </button>
      </div>

      <div className="mb-4">
        <div className="bg-gray-100 p-4 rounded-lg">
          <div className="flex justify-center mb-4">
            <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
              <MdDirectionsBus className="text-white text-xl" />
            </div>
            <span className="ml-2 text-sm">Driver</span>
          </div>

          {renderSeatButtons()}
        </div>
      </div>

      {renderSeatLegend()}
    </>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'amenities':
        return renderAmenities();
      case 'photos':
        return renderBusPhotos();
      case 'boarding':
        return renderBoardingDroppingPoints();
      case 'reviews':
        return renderReviews();
      case 'policies':
        return renderBookingPolicies();
      case 'route':
        return renderBusRoute();
      case 'seats':
      default:
        return renderStep();
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'seats':
        return (
          <>
            <div className="p-4">
              {renderSeatSelection()}
            </div>

            <div className="p-4 border-t sticky bottom-0 bg-white shadow-md">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">{selectedSeats.length} Seat(s) Selected</p>
                  <p className="font-bold text-lg">
                    <FaRupeeSign className="inline mr-1" />
                    {calculateTotal()}
                  </p>
                </div>
                <button
                  onClick={handleProceed}
                  className="px-6 py-2 rounded-lg font-medium bg-red-600 hover:bg-red-700 text-white"
                >
                  Proceed
                </button>
              </div>
            </div>
          </>
        );

      case 'boarding':
        return (
          <div className="p-4">
            <h3 className="font-bold mb-4">Select Boarding Point</h3>
            <p className="text-sm text-gray-600 mb-4">Please select where you'll board the bus</p>

            <div className="space-y-3">
              {bus?.boardingPoints?.map((point) => (
                <div
                  key={point.id}
                  className={`p-4 border rounded-lg cursor-pointer ${selectedBoardingPoint?.id === point.id ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}
                  onClick={() => handleBoardingSelect(point)}
                >
                  <div className="flex items-center">
                    <FaMapMarkerAlt className={`mr-3 ${selectedBoardingPoint?.id === point.id ? 'text-red-500' : 'text-gray-500'}`} />
                    <div>
                      <div className="font-medium">{point.name}</div>
                      <div className="text-xs text-gray-500 mt-1 flex items-center">
                        <FaClock className="mr-1" />
                        Reporting Time: {point.time} (30 mins before departure)
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'dropping':
        return (
          <div className="p-4">
            <h3 className="font-bold mb-4">Select Dropping Point</h3>
            <p className="text-sm text-gray-600 mb-4">Please select where you'll get off the bus</p>

            <div className="space-y-3">
              {bus?.droppingPoints?.map((point) => (
                <div
                  key={point.id}
                  className={`p-4 border rounded-lg cursor-pointer ${selectedDroppingPoint?.id === point.id ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}
                  onClick={() => handleDroppingSelect(point)}
                >
                  <div className="flex items-center">
                    <FaMapMarkerAlt className={`mr-3 ${selectedDroppingPoint?.id === point.id ? 'text-red-500' : 'text-gray-500'}`} />
                    <div>
                      <div className="font-medium">{point.name}</div>
                      <div className="text-xs text-gray-500 mt-1 flex items-center">
                        <FaClock className="mr-1" />
                        Estimated Arrival: {point.time}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'passengers':
        return (
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-gray-800">Passenger Details</h3>
              <button 
                onClick={() => setCurrentStep('dropping')}
                className="flex items-center text-gray-600 hover:text-red-500 transition-colors text-sm"
              >
                <FaArrowLeft className="mr-1" />
                <span className="hidden sm:inline">Back to Dropping</span>
              </button>
            </div>
          
            <div className="bg-blue-50 p-4 rounded-lg mb-4 border border-blue-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 flex items-center">
                    <FaMapMarkerAlt className="mr-2 text-red-500" />
                    Boarding Point
                  </p>
                  <p className="font-medium mt-1">{selectedBoardingPoint?.name}</p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center">
                    <FaClock className="mr-1" />
                    Reporting Time: {selectedBoardingPoint?.time} (30 mins before departure)
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 flex items-center">
                    <FaMapMarkerAlt className="mr-2 text-green-500" />
                    Dropping Point
                  </p>
                  <p className="font-medium mt-1">{selectedDroppingPoint?.name}</p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center">
                    <FaClock className="mr-1" />
                    Estimated Arrival: {selectedDroppingPoint?.time}
                  </p>
                </div>
              </div>
            </div>
          
            {selectedSeats.map(seat => (
              <div key={seat} className="mb-4 p-4 border rounded-lg bg-gray-50">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium flex items-center text-sm sm:text-base">
                    <FaUser className="mr-2 text-gray-500" />
                    Seat {seat} - Passenger Details
                  </h4>
                  <button 
                    onClick={() => {
                      setSelectedSeats(prev => prev.filter(s => s !== seat));
                      setPassengerDetails(prev => {
                        const newDetails = {...prev};
                        delete newDetails[seat];
                        return newDetails;
                      });
                      setCurrentStep('seats');
                    }}
                    className="text-red-500 hover:text-red-700 text-xs sm:text-sm flex items-center"
                  >
                    <FaTimes className="mr-1" />
                    Remove Seat
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm text-gray-600 mb-1">Full Name*</label>
                    <input
                      type="text"
                      value={passengerDetails[seat]?.name || ''}
                      onChange={(e) => handlePassengerChange(seat, 'name', e.target.value)}
                      className="w-full p-2 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                      placeholder="As per government ID"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm text-gray-600 mb-1">Age*</label>
                    <input
                      type="number"
                      value={passengerDetails[seat]?.age || ''}
                      onChange={(e) => handlePassengerChange(seat, 'age', e.target.value)}
                      className="w-full p-2 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                      placeholder="Age"
                      min="1"
                      max="100"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs sm:text-sm text-gray-600 mb-1">Gender*</label>
                    {renderPassengerGenderField(seat)}
                  </div>
                </div>
              </div>
            ))}
          
            <div className="p-4 border-t sticky bottom-0 bg-white shadow-md">
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
                <div className="text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-600">{selectedSeats.length} Seat(s)</p>
                  <p className="font-bold text-base sm:text-lg">
                    <FaRupeeSign className="inline mr-1" />
                    {calculateTotal()}
                  </p>
                </div>
                <div className="flex space-x-2 w-full sm:w-auto">
                  <button
                    onClick={() => setCurrentStep('dropping')}
                    className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg font-medium border border-gray-300 hover:bg-gray-100"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleFinalBooking}
                    disabled={!validateSeatsBeforePayment()}
                    className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg font-medium ${
                      validateSeatsBeforePayment()
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
              {!validateSeatsBeforePayment() && (
                <div className="mt-3 p-2 bg-red-50 text-red-600 rounded-lg text-xs sm:text-sm flex items-center">
                  <FaExclamationCircle className="mr-2" />
                  Please fill all passenger details before proceeding
                </div>
              )}
              {apiError && (
                <div className="mt-3 p-2 bg-red-50 text-red-600 rounded-lg text-xs sm:text-sm flex items-center">
                  <FaExclamationCircle className="mr-2" />
                  {apiError}
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-8 flex flex-col items-center">
          <FaSpinner className="animate-spin text-3xl text-red-500 mb-4" />
          <p>Loading bus details...</p>
        </div>
      </div>
    );
  }

  if (!bus) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-8 max-w-md w-full">
          <div className="text-center">
            <FaExclamationCircle className="text-3xl text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Failed to load bus details</h3>
            <p className="mb-4">{apiError || 'An unknown error occurred'}</p>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-20">
          <div>
            <h2 className="text-xl font-bold">Select Seats - {bus.name}</h2>
            <div className="flex items-center text-sm text-gray-600">
              {getSeatTypeIcon()}
              <span className="ml-1">{bus.type}</span>
              <span className="mx-2">•</span>
              <FaStar className="text-yellow-400" />
              <span className="ml-1">{bus.rating}</span>
              <span className="mx-2">•</span>
              <span>{bus.duration}</span>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500">
            <FaTimes />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden border-b">
          <button 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="w-full p-3 flex justify-between items-center font-medium"
          >
            <span>Menu</span>
            <IoIosArrowForward className={`transition-transform ${showMobileMenu ? 'rotate-90' : ''}`} />
          </button>
          
          {showMobileMenu && (
            <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50">
              <button
                onClick={() => {
                  setActiveTab('seats');
                  setShowMobileMenu(false);
                }}
                className={`p-2 text-sm rounded ${activeTab === 'seats' ? 'bg-red-100 text-red-600' : 'bg-white'}`}
              >
                Seats
              </button>
              <button
                onClick={() => {
                  setActiveTab('route');
                  setShowMobileMenu(false);
                }}
                className={`p-2 text-sm rounded ${activeTab === 'route' ? 'bg-red-100 text-red-600' : 'bg-white'}`}
              >
                Bus Route
              </button>
              <button
                onClick={() => {
                  setActiveTab('amenities');
                  setShowMobileMenu(false);
                }}
                className={`p-2 text-sm rounded ${activeTab === 'amenities' ? 'bg-red-100 text-red-600' : 'bg-white'}`}
              >
                Amenities
              </button>
              <button
                onClick={() => {
                  setActiveTab('photos');
                  setShowMobileMenu(false);
                }}
                className={`p-2 text-sm rounded ${activeTab === 'photos' ? 'bg-red-100 text-red-600' : 'bg-white'}`}
              >
                Bus Photos
              </button>
              <button
                onClick={() => {
                  setActiveTab('boarding');
                  setShowMobileMenu(false);
                }}
                className={`p-2 text-sm rounded ${activeTab === 'boarding' ? 'bg-red-100 text-red-600' : 'bg-white'}`}
              >
                Boarding Points
              </button>
              <button
                onClick={() => {
                  setActiveTab('reviews');
                  setShowMobileMenu(false);
                }}
                className={`p-2 text-sm rounded ${activeTab === 'reviews' ? 'bg-red-100 text-red-600' : 'bg-white'}`}
              >
                Reviews
              </button>
              <button
                onClick={() => {
                  setActiveTab('policies');
                  setShowMobileMenu(false);
                }}
                className={`p-2 text-sm rounded ${activeTab === 'policies' ? 'bg-red-100 text-red-600' : 'bg-white'}`}
              >
                Policies
              </button>
            </div>
          )}
        </div>

        {/* Desktop tabs */}
        <div className="hidden md:flex border-b">
          <button
            onClick={() => setActiveTab('seats')}
            className={`px-4 py-3 font-medium text-sm ${activeTab === 'seats' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600'}`}
          >
            Seats
          </button>
          <button
            onClick={() => setActiveTab('route')}
            className={`px-4 py-3 font-medium text-sm ${activeTab === 'route' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600'}`}
          >
            Bus Route
          </button>
          <button
            onClick={() => setActiveTab('amenities')}
            className={`px-4 py-3 font-medium text-sm ${activeTab === 'amenities' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600'}`}
          >
            Amenities
          </button>
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-4 py-3 font-medium text-sm ${activeTab === 'photos' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600'}`}
          >
            Bus Photos
          </button>
          <button
            onClick={() => setActiveTab('boarding')}
            className={`px-4 py-3 font-medium text-sm ${activeTab === 'boarding' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600'}`}
          >
            Boarding & Dropping
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-3 font-medium text-sm ${activeTab === 'reviews' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600'}`}
          >
            Reviews
          </button>
          <button
            onClick={() => setActiveTab('policies')}
            className={`px-4 py-3 font-medium text-sm ${activeTab === 'policies' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-600'}`}
          >
            Booking Policies
          </button>
        </div>

        {showLoginForm ? (
          <AuthForm
            onLogin={(userData) => {
              setUser(userData);
              setShowLoginForm(false);
              setCurrentStep('passengers');
              if (onLoginSuccess) onLoginSuccess(userData);
            }}
            onSignup={(userData) => {
              setUser(userData);
              setShowLoginForm(false);
              setCurrentStep('passengers');
              if (onLoginSuccess) onLoginSuccess(userData);
            }}
            onClose={() => setShowLoginForm(false)}
            mode="signup"
          />
        ) : (
          renderTabContent()
        )}
      </div>
    </div>
  );
};

SeatSelection.propTypes = {
  busId: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  onProceed: PropTypes.func.isRequired,
  user: PropTypes.object,
  setUser: PropTypes.func,
  onLoginSuccess: PropTypes.func
};

export default SeatSelection;