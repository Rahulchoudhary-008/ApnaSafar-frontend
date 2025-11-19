import React from 'react';
import PropTypes from 'prop-types';
import {
  FaCheckCircle, FaBus, FaUser, FaMapMarkerAlt, FaClock,
  FaRupeeSign, FaPhone, FaEnvelope, FaTicketAlt, FaQrcode
} from 'react-icons/fa';
import { MdDirectionsBus, MdKingBed } from 'react-icons/md';

const BusBookingSummary = ({ 
  bookingDetails,
  onProceedToPayment,
  onModifyBooking,
  user
}) => {
  // Calculate convenience fee (5% of total, min ₹20, max ₹100)
  const convenienceFee = Math.min(Math.max(Math.round(bookingDetails.totalAmount * 0.05), 20), 100);
  const totalPayable = bookingDetails.totalAmount + convenienceFee;

  return (
    <div className="max-w-4xl mx-auto p-4 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-green-100 p-4 border-b border-green-200">
          <div className="flex items-center">
            <FaCheckCircle className="text-green-500 text-3xl mr-3" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Booking Confirmed</h1>
              <p className="text-sm text-gray-600">Your seats have been temporarily reserved</p>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6">
          {/* Booking Summary */}
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-4 flex items-center">
              <FaTicketAlt className="mr-2 text-red-500" />
              Booking Summary
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bus Details */}
              <div className="border rounded-lg p-4">
                <div className="flex items-start mb-3">
                  <div className="bg-red-100 p-2 rounded-full mr-3">
                    <MdDirectionsBus className="text-red-500 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold">{bookingDetails.bus.name}</h3>
                    <p className="text-sm text-gray-600">{bookingDetails.bus.type}</p>
                  </div>
                </div>

                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Departure:</span>
                  <span className="font-medium">{bookingDetails.bus.departure}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Arrival:</span>
                  <span className="font-medium">{bookingDetails.bus.arrival}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{bookingDetails.bus.duration}</span>
                </div>
              </div>

              {/* Journey Details */}
              <div className="border rounded-lg p-4">
                <div className="flex items-start mb-3">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <FaMapMarkerAlt className="text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-bold">{bookingDetails.bus.from}</h3>
                        <p className="text-xs text-gray-600">
                          {bookingDetails.boardingPoint.name || bookingDetails.boardingPoint}
                        </p>
                      </div>
                      <div className="text-right">
                        <h3 className="font-bold">{bookingDetails.bus.to}</h3>
                        <p className="text-xs text-gray-600">
                          {bookingDetails.droppingPoint.name || bookingDetails.droppingPoint}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center text-sm">
                  <div className="bg-yellow-100 p-1 rounded-full mr-2">
                    <FaClock className="text-yellow-500 text-xs" />
                  </div>
                  <span>Reporting Time: {bookingDetails.bus.departure} (30 mins before departure)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Passenger Details */}
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-4 flex items-center">
              <FaUser className="mr-2 text-blue-500" />
              Passenger Details
            </h2>

            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border rounded-lg">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-700">Seat No.</th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-700">Name</th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-700">Age</th>
                    <th className="py-2 px-4 text-left text-sm font-medium text-gray-700">Gender</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(bookingDetails.passengerDetails).map(([seat, details]) => (
                    <tr key={seat} className="border-t">
                      <td className="py-3 px-4 text-sm">{seat}</td>
                      <td className="py-3 px-4 text-sm font-medium">{details.name}</td>
                      <td className="py-3 px-4 text-sm">{details.age}</td>
                      <td className="py-3 px-4 text-sm capitalize">{details.gender}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fare Summary */}
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-4 flex items-center">
              <FaRupeeSign className="mr-2 text-green-500" />
              Fare Summary
            </h2>

            <div className="border rounded-lg p-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Base Fare ({bookingDetails.seats.length} seats)</span>
                <span className="font-medium">₹{bookingDetails.totalAmount}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Convenience Fee</span>
                <span className="font-medium">₹{convenienceFee}</span>
              </div>
              <div className="border-t border-dashed my-3"></div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount</span>
                <span>₹{totalPayable}</span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-4 flex items-center">
              <FaUser className="mr-2 text-purple-500" />
              Contact Information
            </h2>

            <div className="border rounded-lg p-4">
              <div className="flex items-center mb-3">
                <FaUser className="text-gray-500 mr-3" />
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-gray-600">Primary Contact</p>
                </div>
              </div>
              <div className="flex items-center mb-3">
                <FaPhone className="text-gray-500 mr-3" />
                <div>
                  <p className="font-medium">{user.phone}</p>
                  <p className="text-sm text-gray-600">Mobile Number</p>
                </div>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="text-gray-500 mr-3" />
                <div>
                  <p className="font-medium">{user.email}</p>
                  <p className="text-sm text-gray-600">Email Address</p>
                </div>
              </div>
            </div>
          </div>

          {/* Important Information */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <h3 className="font-bold text-yellow-800 mb-2">Important Information</h3>
            <ul className="list-disc pl-5 text-sm text-yellow-800 space-y-1">
              <li>Your seats are temporarily reserved for 15 minutes</li>
              <li>Complete payment within this time to confirm your booking</li>
              <li>E-ticket will be sent to your email and mobile after payment</li>
              <li>Please carry a valid government ID of passengers for verification</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <button
              onClick={onModifyBooking}
              className="px-6 py-3 rounded-lg font-medium border border-gray-300 hover:bg-gray-100 flex-1"
            >
              Modify Booking
            </button>
            <button
              onClick={onProceedToPayment}
              className="px-6 py-3 rounded-lg font-medium bg-red-600 hover:bg-red-700 text-white flex-1"
            >
              Proceed to Payment (₹{totalPayable})
            </button>
          </div>
        </div>
      </div>

      {/* Sample Ticket Preview (for reference) */}
      <div className="mt-8 bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
        <div className="bg-red-600 p-3 text-white text-center font-bold">
          Your E-Ticket Will Look Like This
        </div>
        <div className="p-4">
          <div className="flex justify-between items-center mb-4 border-b pb-4">
            <div>
              <h3 className="font-bold text-lg">BusTicket</h3>
              <p className="text-sm text-gray-600">Booking ID: BT2023123456</p>
            </div>
            <div className="bg-white p-2 rounded border">
              <FaQrcode className="text-3xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">From</p>
              <p className="font-bold">{bookingDetails.bus.from}</p>
              <p className="text-xs text-gray-600">
                {bookingDetails.boardingPoint.name || bookingDetails.boardingPoint}
              </p>
            </div>
            <div className="flex justify-center items-center">
              <MdDirectionsBus className="text-2xl text-gray-500" />
            </div>
            <div>
              <p className="text-sm text-gray-600">To</p>
              <p className="font-bold">{bookingDetails.bus.to}</p>
              <p className="text-xs text-gray-600">
                {bookingDetails.droppingPoint.name || bookingDetails.droppingPoint}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
            <div>
              <p className="text-gray-600">Date</p>
              <p className="font-medium">15 Dec 2023</p>
            </div>
            <div>
              <p className="text-gray-600">Departure</p>
              <p className="font-medium">{bookingDetails.bus.departure}</p>
            </div>
            <div>
              <p className="text-gray-600">Bus Type</p>
              <p className="font-medium">{bookingDetails.bus.type}</p>
            </div>
            <div>
              <p className="text-gray-600">Seats</p>
              <p className="font-medium">
                {bookingDetails.seats.join(', ')}
              </p>
            </div>
          </div>

          <div className="bg-gray-100 p-3 rounded text-center text-sm">
            Show this ticket to the bus operator. Please arrive at boarding point 30 mins before departure.
          </div>
        </div>
      </div>
    </div>
  );
};

BusBookingSummary.propTypes = {
  bookingDetails: PropTypes.shape({
    bus: PropTypes.shape({
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      from: PropTypes.string.isRequired,
      to: PropTypes.string.isRequired,
      departure: PropTypes.string.isRequired,
      arrival: PropTypes.string.isRequired,
      duration: PropTypes.string.isRequired,
    }).isRequired,
    seats: PropTypes.arrayOf(PropTypes.string).isRequired,
    passengerDetails: PropTypes.object.isRequired,
    boardingPoint: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        name: PropTypes.string,
        address: PropTypes.string,
        reportingTime: PropTypes.string,
      })
    ]).isRequired,
    droppingPoint: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        name: PropTypes.string,
        address: PropTypes.string,
        arrivalTime: PropTypes.string,
      })
    ]).isRequired,
    totalAmount: PropTypes.number.isRequired,
  }).isRequired,
  onProceedToPayment: PropTypes.func.isRequired,
  onModifyBooking: PropTypes.func.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
  }).isRequired,
};

export default BusBookingSummary;