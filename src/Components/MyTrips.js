import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiChevronUp, FiClock, FiCheckCircle, FiXCircle, FiPhone, FiMapPin } from 'react-icons/fi';

const MyTrips = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [expandedTrip, setExpandedTrip] = useState(null);

  // Sample trip data
  const tripsData = {
    upcoming: [],
    completed: [
      {
        id: 'TU-4872239630',
        date: '10 March 2025',
        day: 'Monday',
        route: 'Chandigarh to Jaipur',
        busOperator: 'Gajraj Travels',
        boardingPoint: 'Tribune Chowk, Chandigarh',
        droppingPoint: 'Jaipur Bus Stand',
        departureTime: '08:00 AM',
        arrivalTime: '02:00 PM',
        duration: '6h',
        status: 'completed',
        passengers: [
          { name: 'Ram', seat: 'A1', gender: 'Male' },
          { name: 'Sita', seat: 'A2', gender: 'Female' }
        ],
        payment: {
          mode: 'UPI',
          amount: '₹1,200',
          transactionId: 'TXN123456'
        },
        busType: 'AC Sleeper (2+1)',
        amenities: ['AC', 'Charging Point', 'Water Bottle']
      },
      {
        id: 'TU3570569214',
        date: '23 February 2025',
        day: 'Sunday',
        route: 'Jaipur to Chandigarh',
        busOperator: 'GK Travels',
        boardingPoint: 'Chomu Pulla, Jaipur',
        droppingPoint: 'Chandigarh ISBT',
        departureTime: '10:30 PM',
        arrivalTime: '05:30 AM',
        duration: '7h',
        status: 'completed',
        passengers: [
          { name: 'Ram', seat: 'B3', gender: 'Male' }
        ],
        payment: {
          mode: 'UPI',
          amount: '₹1,050',
          transactionId: 'TXN789012'
        },
        busType: 'Non-AC Sleeper (2+1)',
        amenities: ['Water Bottle']
      }
    ],
    cancelled: [],
    failed: []
  };

  const toggleTrip = (tripId) => {
    setExpandedTrip(expandedTrip === tripId ? null : tripId);
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FiCheckCircle className="text-green-500" />;
      case 'cancelled': return <FiXCircle className="text-red-500" />;
      default: return <FiClock className="text-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 md:mt-0 mt-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Trips</h1>
          <p className="text-gray-600">View and manage your upcoming and past trips</p>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto mb-6 border-b border-gray-200">
          {['upcoming', 'completed', 'cancelled', 'failed'].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} ({tripsData[tab].length})
            </button>
          ))}
        </div>

        {/* Empty State */}
        {tripsData[activeTab].length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FiClock className="text-gray-400 text-3xl" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              No {activeTab} trips found
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              {activeTab === 'upcoming'
                ? "You don't have any upcoming trips. Start planning your next journey!"
                : `You haven't ${activeTab} any trips yet.`}
            </p>
            {activeTab === 'upcoming' && (
             <Link to="/">
             <button className="mt-4 px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
               Book a Bus
             </button>
           </Link>
            )}
          </div>
        )}

        {/* Trip Cards */}
        {tripsData[activeTab].length > 0 && (
          <div className="space-y-4">
            {tripsData[activeTab].map((trip) => (
              <div key={trip.id} className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
                <div 
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleTrip(trip.id)}
                >
                  <div className="flex items-start">
                    {/* Date Box */}
                    <div className="flex-shrink-0 mr-4 text-center">
                      <div className="text-2xl font-bold text-red-600">{trip.date.split(' ')[0]}</div>
                      <div className="text-xs text-gray-500 uppercase">{trip.date.split(' ')[1]}</div>
                      <div className="text-lg text-gray-900">{trip.day}</div>
                    </div>

                    {/* Trip Info */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-gray-900">{trip.route}</h3>
                          <p className="text-sm text-gray-600">{trip.busOperator}</p>
                          <p className="text-xs text-gray-500 mt-1">{trip.busType}</p>
                        </div>
                        <div className="flex items-center">
                          {getStatusIcon(trip.status)}
                          <span className="ml-1 text-sm capitalize">{trip.status}</span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center text-sm text-gray-600">
                        <FiClock className="mr-1" />
                        <span>{trip.departureTime} - {trip.arrivalTime} ({trip.duration})</span>
                      </div>

                      <div className="mt-2 flex items-center text-sm text-gray-600">
                        <FiMapPin className="mr-1" />
                        <span>{trip.boardingPoint}</span>
                      </div>
                    </div>

                    {/* Expand/Collapse Icon */}
                    <div className="ml-4 flex-shrink-0">
                      {expandedTrip === trip.id ? (
                        <FiChevronUp className="text-gray-400" />
                      ) : (
                        <FiChevronDown className="text-gray-400" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedTrip === trip.id && (
                  <div className="border-t border-gray-100 px-4 py-4 bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Journey Details */}
                      <div>
                        <h4 className="font-medium text-gray-800 mb-3 flex items-center">
                          <FiMapPin className="mr-2" />
                          Journey Details
                        </h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Booking ID:</span>
                            <span className="font-medium">{trip.id}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Departure:</span>
                            <span>{trip.date}, {trip.departureTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Arrival:</span>
                            <span>{trip.date}, {trip.arrivalTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Boarding Point:</span>
                            <span className="text-right">{trip.boardingPoint}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Dropping Point:</span>
                            <span className="text-right">{trip.droppingPoint}</span>
                          </div>
                          {trip.amenities.length > 0 && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Amenities:</span>
                              <span className="text-right">{trip.amenities.join(', ')}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Passenger & Payment Details */}
                      <div>
                        <h4 className="font-medium text-gray-800 mb-3 flex items-center">
                          <FiPhone className="mr-2" />
                          Passenger & Payment
                        </h4>
                        <div className="space-y-3 text-sm">
                          {trip.passengers.map((passenger, index) => (
                            <div key={index} className="flex justify-between">
                              <span className="text-gray-600">Passenger {index + 1}:</span>
                              <span>
                                {passenger.name} ({passenger.gender}), Seat: {passenger.seat}
                              </span>
                            </div>
                          ))}
                          <div className="flex justify-between">
                            <span className="text-gray-600">Payment Mode:</span>
                            <span>{trip.payment.mode}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Amount Paid:</span>
                            <span className="font-medium">{trip.payment.amount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Transaction ID:</span>
                            <span>{trip.payment.transactionId}</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <button className="px-4 py-2 bg-red-500 text-white rounded-md text-xs font-medium hover:bg-red-700 hover:text-white transition-colors mr-3">
                            Download Ticket
                          </button>
                          <button className="px-4 py-2 bg-red-500 text-white rounded-md text-sm font-medium hover:bg-red-700 hover:text-white transition-colors">
                            Contact Support
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTrips;