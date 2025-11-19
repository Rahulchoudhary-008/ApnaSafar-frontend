import React from 'react';
import {
  FaStar, FaRupeeSign, FaInfoCircle, FaBus, FaWifi, FaPlug, FaSnowflake, FaWater, FaSuitcase
} from 'react-icons/fa';
import { MdKingBed } from 'react-icons/md';

const BusList = ({
  from = 'Hyderabad',
  to = 'Bangalore',
  sortBy,
  setSortBy,
  showFilters,
  setShowFilters,
  selectedBusTypes = [],
  selectedBoardingPoints = [],
  selectedDroppingPoints = [],
  handleViewSeats
}) => {
  // Complete bus data with all required properties
  const buses = [
    {
      id: 1,
      name: 'SRS Travels',
      type: 'Non-AC Seater (2+2)',
      busType: 'Non-AC',
      departure: '21:00',
      arrival: '05:30',
      duration: '8h 30m',
      discountPrice: '₹799',
      discountPercent: 13,
      availableSeats: 20,
      cancellation: 'Strict cancellation',
      rating: '4.7',
      reviews: '1.1k',
      amenities: ['water'],
      boardingPoints: [],
      droppingPoints: [],
      seats: 42,
      liveTracking: true
    },
    {
      id: 2,
      name: 'RSRTC Express',
      type: 'Non-AC Seater (2+2)',
      busType: 'Non-AC',
      departure: '21:30',
      arrival: '05:00',
      duration: '7h 30m',
      discountPrice: '₹699',
      discountPercent: 15,
      availableSeats: 15,
      cancellation: 'Moderate cancellation',
      rating: '3.9',
      reviews: '1.8k',
      amenities: ['water'],
      boardingPoints: [],
      droppingPoints: [],
      seats: 42,
      liveTracking: true
    },
    {
      id: 3,
      name: 'Sri Krishna Travels',
      type: 'Non-AC Sleeper (2+1)',
      busType: 'Non-AC',
      departure: '20:00',
      arrival: '04:00',
      duration: '8h 0m',
      discountPrice: '₹799',
      rating: '3.9',
      reviews: '1.5k',
      availableSeats: 8,
      amenities: ['water'],
      cancellation: 'Moderate cancellation',
      boardingPoints: ['LB Nagar', 'Uppal'],
      droppingPoints: ['Silk Board', 'Yeshwantpur'],
      seats: 30,
      liveTracking: true
    },
    {
      id: 4,
      name: 'Orange Tours',
      type: 'AC Seater (2+2)',
      busType: 'AC',
      departure: '23:45',
      arrival: '07:15',
      duration: '7h 30m',
      discountPrice: '₹899',
      rating: '4.0',
      reviews: '1.8k',
      availableSeats: 15,
      amenities: ['wifi', 'charging', 'ac', 'water'],
      cancellation: 'Free cancellation',
      operator: 'Premium Partner',
      boardingPoints: ['Secunderabad', 'JBS Parade Ground'],
      droppingPoints: ['Majestic Bus Stand', 'Electronic City'],
      seats: 42,
      liveTracking: true
    },
    {
      id: 5,
      name: 'VRL Travels',
      type: 'AC Multi-Axle (2+2)',
      busType: 'AC',
      departure: '19:30',
      arrival: '03:30',
      duration: '8h 0m',
      discountPrice: '₹1399',
      rating: '4.3',
      reviews: '2.1k',
      availableSeats: 4,
      amenities: ['wifi', 'charging', 'ac', 'water', 'blanket', 'snacks'],
      cancellation: 'Free cancellation',
      operator: 'Premium Partner',
      boardingPoints: ['Shamshabad Airport', 'Gachibowli'],
      droppingPoints: ['Kempegowda Airport', 'Whitefield'],
      seats: 36,
      liveTracking: true
    },
    {
      id: 6,
      name: 'SRS Travels',
      type: 'Non-AC Seater (2+2)',
      busType: 'Non-AC',
      departure: '21:00',
      arrival: '05:30',
      duration: '8h 30m',
      discountPrice: '₹599',
      rating: '3.7',
      reviews: '1.1k',
      availableSeats: 18,
      amenities: ['water'],
      cancellation: 'Strict cancellation',
      boardingPoints: ['Uppal', 'LB Nagar'],
      droppingPoints: ['Yeshwantpur', 'Silk Board'],
      seats: 42,
      liveTracking: true
    },
    {
      id: 7,
      name: 'RSRTC Volvo AC',
      type: 'AC Sleeper (2+1)',
      busType: 'AC',
      departure: '22:00',
      arrival: '06:30',
      duration: '8h 30m',
      discountPrice: '₹1199',
      rating: '4.3',
      reviews: '2.5k',
      availableSeats: 10,
      amenities: ['wifi', 'charging', 'ac', 'water', 'blanket'],
      cancellation: 'Free cancellation',
      operator: 'RSRTC',
      boardingPoints: ['Jaipur Sindhi Camp', 'Jaipur Airport'],
      droppingPoints: ['Delhi ISBT', 'Gurgaon Bus Stand'],
      seats: 36,
      liveTracking: true
    },
    {
      id: 8,
      name: 'RSRTC Express',
      type: 'Non-AC Seater (2+2)',
      busType: 'Non-AC',
      departure: '21:30',
      arrival: '05:00',
      duration: '7h 30m',
      discountPrice: '₹699',
      rating: '3.9',
      reviews: '1.8k',
      availableSeats: 20,
      amenities: ['water'],
      cancellation: 'Moderate cancellation',
      operator: 'RSRTC',
      boardingPoints: ['Jaipur Sindhi Camp', 'Ajmer Bus Stand'],
      droppingPoints: ['Delhi ISBT', 'Noida Bus Stand'],
      seats: 42,
      liveTracking: true
    },
    {
      id: 9,
      name: 'RSRTC Deluxe',
      type: 'AC Seater (2+2)',
      busType: 'AC',
      departure: '23:00',
      arrival: '07:30',
      duration: '8h 30m',
      discountPrice: '₹999',
      rating: '4.1',
      reviews: '2.0k',
      availableSeats: 8,
      amenities: ['ac', 'water', 'charging'],
      cancellation: 'Free cancellation',
      operator: 'RSRTC',
      boardingPoints: ['Udaipur Bus Stand', 'Jaipur Airport'],
      droppingPoints: ['Delhi ISBT', 'Faridabad Bus Stand'],
      seats: 36,
      liveTracking: true
    }
  ];

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case 'wifi': return <FaWifi className="text-blue-500" title="WiFi" />;
      case 'charging': return <FaPlug className="text-green-500" title="Charging Port" />;
      case 'ac': return <FaSnowflake className="text-blue-400" title="AC" />;
      case 'water': return <FaWater className="text-blue-300" title="Water Bottle" />;
      case 'blanket': return <MdKingBed className="text-purple-500" title="Blanket" />;
      default: return null;
    }
  };

  const filteredBuses = buses.filter(bus => {
    // Filter by bus type
    if (selectedBusTypes.length > 0 && !selectedBusTypes.includes(bus.busType)) {
      return false;
    }
    // Filter by boarding points
    if (selectedBoardingPoints.length > 0 &&
      !bus.boardingPoints.some(point => selectedBoardingPoints.includes(point))) {
      return false;
    }
    // Filter by dropping points
    if (selectedDroppingPoints.length > 0 &&
      !bus.droppingPoints.some(point => selectedDroppingPoints.includes(point))) {
      return false;
    }
    return true;
  });

  const sortedBuses = [...filteredBuses].sort((a, b) => {
    if (sortBy === 'discountPrice') {
      return parseInt(a.discountPrice.replace('₹', '')) - parseInt(b.discountPrice.replace('₹', ''));
    } else if (sortBy === 'rating') {
      return parseFloat(b.rating) - parseFloat(a.rating);
    } else {
      return a.departure.localeCompare(b.departure);
    }
  });

  return (
    <div className="w-full">
      {/* Mobile View */}
      <div className="md:hidden space-y-2 px-4 pt-4 mt-8">
        {sortedBuses.map(bus => (
          <div key={bus.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 space-y-2">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="font-bold">{bus.name}</h2>
                <p className="text-sm text-gray-500">{bus.type}</p>
              </div>
              <div className="flex items-center">
                <FaStar className="text-yellow-400 mr-1" />
                <span>{bus.rating}</span>
              </div>
            </div>

            <div className="flex justify-between items-center my-4">
              <div className="text-center">
                <div className="font-bold">{bus.departure}</div>
                <div className="text-xs text-gray-500">{from}</div>
              </div>
              
              <div className="text-center">
                <div className="text-xs text-gray-500">{bus.duration}</div>
                <div className="border-t border-dashed border-gray-300 my-1 w-16 mx-auto"></div>
                <div className="text-xs text-gray-500">{bus.cancellation}</div>
              </div>
              
              <div className="text-center">
                <div className="font-bold">{bus.arrival}</div>
                <div className="text-xs text-gray-500">{to}</div>
              </div>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {(bus.amenities || []).map(amenity => (
                <div
                  key={amenity}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                  title={amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                >
                  {getAmenityIcon(amenity)}
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-3 border-t">
              <div>
                <div className="flex items-center">
                 
                  <span className="font-bold text-red-600">{bus.discountPrice}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">{bus.availableSeats} seats left</div>
              </div>
              
              <button
                onClick={() => handleViewSeats(bus)}
                className="bg-red-600 text-white px-4 py-2 rounded text-sm"
              >
                View Seats
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View */}
      <div className="hidden md:block w-full px-2 md:px-0">
        <div className="space-y-4">
          {sortedBuses.map(bus => (
            <div key={bus.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-red-300 transition-all -space-y-2">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <h3 className="font-bold text-lg md:text-xl text-gray-800">{bus.name}</h3>
                    {bus.operator === 'Premium Partner' && (
                      <span className="self-start md:self-center bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                        Premium Partner
                      </span>
                    )}
                  </div>
                  <div className="text-gray-500 flex flex-wrap items-center mt-1 gap-2">
                    {bus.type.includes('AC') ? <FaSnowflake className="text-blue-400" /> : null}
                    <span className="text-sm">{bus.type}</span>
                    {bus.liveTracking && (
                      <span className="text-green-600 text-xs bg-green-50 px-2 py-0.5 rounded-full flex items-center">
                        <FaInfoCircle className="mr-1" />
                        Live Tracking
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center bg-green-50 px-3 py-1 rounded-full self-start md:self-center">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="font-medium">{bus.rating}</span>
                  <span className="text-xs text-gray-500 ml-1">({bus.reviews})</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 md:gap-4 my-4 md:my-6">
                <div className="text-center">
                  <div className="font-bold text-xl md:text-2xl">{bus.departure}</div>
                  <div className="text-xs md:text-sm text-gray-500">{from}</div>
                </div>

                <div className="text-center">
                  <div className="text-xs md:text-sm text-gray-500">{bus.duration}</div>
                  <div className="relative mt-2 md:mt-3">
                    <div className="border-t-2 border-dashed border-gray-300 absolute top-1/2 w-full"></div>
                    <div className="relative flex justify-center">
                      <div className="bg-white p-1 rounded-full border border-gray-300">
                        <FaBus className="text-gray-400 text-xs" />
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-green-600 mt-2 md:mt-3 flex items-center justify-center">
                    <FaInfoCircle className="mr-1" />
                    {bus.cancellation}
                  </div>
                </div>

                <div className="text-center">
                  <div className="font-bold text-xl md:text-2xl">{bus.arrival}</div>
                  <div className="text-xs md:text-sm text-gray-500">{to}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4">
                {(bus.amenities || []).map(amenity => (
                  <div
                    key={amenity}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                    title={amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                  >
                    {getAmenityIcon(amenity)}
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 pt-4">
                <div>
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-red-600">
                    
                      {bus.discountPrice}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {bus.availableSeats} seats left • {bus.seats} seats
                  </div>
                </div>
                <button
                  onClick={() => handleViewSeats(bus)}
                  className="w-full md:w-auto bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg font-medium shadow-md transition-all transform hover:scale-105 text-sm md:text-base"
                >
                  View Seats
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusList;