import React from 'react';
import { FaBus, FaRupeeSign, FaUser, FaTicketAlt } from 'react-icons/fa';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaBus className="text-red-500 text-2xl" />,
      title: "10,000+ Buses",
      description: "Largest network of bus operators across India"
    },
    {
      icon: <FaRupeeSign className="text-green-500 text-2xl" />,
      title: "Best Prices",
      description: "We guarantee the best prices with no hidden charges"
    },
    {
      icon: <FaUser className="text-blue-500 text-2xl" />,
      title: "24/7 Support",
      description: "Our customer support team is always available"
    },
    {
      icon: <FaTicketAlt className="text-purple-500 text-2xl" />,
      title: "Easy Booking",
      description: "Simple and secure booking process"
    }
  ];

  return (
    <div className="mt-12 bg-gradient-to-r from-red-50 to-gray-50 p-8 rounded-xl">
      <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Why Choose ApnaSafar?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mx-auto mb-4">
              {feature.icon}
            </div>
            <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};