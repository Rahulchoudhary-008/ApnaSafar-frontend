import React, { useState } from "react";

const TrainBooking = () => {
  const [daysLeft] = useState(14);
  
  return (
    <div className="p-4 mt-6 text-white font-medium bg-gradient-to-r from-red-400 to-red-600 rounded-lg shadow-sm md:mt-0 mt-14">
      <div className="text-center">
        <p className="text-lg font-bold">Train Booking</p>
        <p className="mt-2">Coming in {daysLeft} days</p>
        <button className="mt-4 px-4 py-2 bg-white text-red-600 rounded-md font-semibold hover:bg-gray-100 transition">
          Notify Me
        </button>
      </div>
    </div>
  );
};

export default TrainBooking;