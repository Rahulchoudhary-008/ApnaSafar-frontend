import React, { useState } from "react";

const FlightBooking = () => {
  const [daysLeft] = useState(14);
  
  return (
    <div className="p-4 mt-6 text-white font-medium bg-gradient-to-r from-red-400 to-red-600 rounded-lg shadow-sm mt-20">
      <div className="text-center">
        <p className="text-lg font-bold">Flight Booking</p>
        <p className="mt-2">Coming in {daysLeft} days</p>
        <button className="mt-4 px-4 py-2 bg-white text-red-600 rounded-md font-semibold hover:bg-gray-100 transition">
          Notify Me
        </button>
      </div>
    </div>
  );
};

export default FlightBooking;