import React from 'react';
import { OffersSection } from './OffersSection';
import { 
    FaPercentage, 
    FaBus, 
    FaUser, 
    FaBolt, 
    FaShieldAlt, 
    FaTag, 
    FaChevronRight,
    FaUmbrellaBeach,
    FaUserCircle,
    FaPlane
  } from 'react-icons/fa';
import { MdLocalOffer } from 'react-icons/md';

const OffersPage = () => {
    const allOffers = [
        {
          id: 1,
          title: "First Trip Discount",
          code: "FIRST50",
          description: "Get 50% off on your first bus booking (max discount ₹200)",
          icon: <FaPercentage className="text-red-500 text-2xl" />,
          validUntil: "31 Dec 2025",
          terms: "Valid on all routes, min fare ₹500",
          highlight: true
        },
        {
          id: 2,
          title: "RSRTC Special",
          code: "RSRTC100",
          description: "Flat ₹100 off on all RSRTC buses",
          icon: <FaBus className="text-blue-500 text-2xl" />,
          validUntil: "15 Jun 2025",
          terms: "Valid only on RSRTC buses"
        },
        {
          id: 3,
          title: "Weekend Getaway",
          code: "WEEKEND20",
          description: "20% off on all weekend travels",
          icon: <FaUmbrellaBeach className="text-green-500 text-2xl" />,
          validUntil: "30 Jun 2025",
          terms: "Valid on Fri-Sun travel"
        },
        {
          id: 4,
          title: "Group Booking",
          code: "GROUP10",
          description: "10% discount for groups of 5 or more",
          icon: <FaUser className="text-purple-500 text-2xl" />,
          validUntil: "15 Jun 2025",
          terms: "Min 5 passengers"
        },
        {
          id: 5,
          title: "Early Bird",
          code: "EARLY25",
          description: "25% off for bookings made 30 days in advance",
          icon: <FaBolt className="text-yellow-500 text-2xl" />,
          validUntil: "28 May 2025",
          terms: "Book at least 30 days before travel"
        },
        {
          id: 6,
          title: "Safe Travel",
          code: "SAFE50",
          description: "₹50 off on buses with safety features",
          icon: <FaShieldAlt className="text-teal-500 text-2xl" />,
          validUntil: "30 May 2025",
          terms: "Valid on buses with safety rating 4+"
        },
        {
          id: 7,
          title: "RSRTC Express",
          code: "RSRTCX",
          description: "15% off on RSRTC Express buses",
          icon: <MdLocalOffer className="text-orange-500 text-2xl" />,
          validUntil: "20 May 2025",
          terms: "Valid only on express buses"
        },
        {
          id: 8,
          title: "Student Offer",
          code: "STUDENT",
          description: "12% off for students with valid ID",
          icon: <FaUserCircle className="text-indigo-500 text-2xl" />,
          validUntil: "30 May 2025",
          terms: "Student ID required"
        },
        {
            id: 9,
            title: "Airport Transfer",
            code: "AIRPORT20",
            description: "20% off on airport transfer buses",
            icon: <FaPlane className="text-sky-500 text-2xl" />,
            validUntil: "30 Apr 2024",
            terms: "Valid for airport routes only"
          },
    
        ];
        return (
            <div className="mx-auto px-4 py-8 bg-gray-50 min-h-screen">
              <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-center md:text-left md:mt-0 mt-5">All Available Offers</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {allOffers.map(offer => (
                    <div
                      key={offer.id}
                      className={`bg-white p-6 rounded-xl shadow-sm border ${offer.highlight ? 'border-red-300 border-2' : 'border-gray-200'} hover:shadow-md transition-all relative`}
                    >
                      {offer.highlight && (
                        <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                          POPULAR
                        </div>
                      )}
                      <div className="flex items-center mb-4">
                        <div className="mr-4">
                          {offer.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{offer.title}</h3>
                          <p className="text-sm text-gray-500">Use code: <span className="font-mono bg-gray-100 px-1 rounded">{offer.code}</span></p>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-3">{offer.description}</p>
                      <div className="text-xs text-gray-500 mb-2">
                        <span className="font-medium">Valid until:</span> {offer.validUntil}
                      </div>
                      <div className="text-xs text-gray-500 mb-3">
                        <span className="font-medium">Terms:</span> {offer.terms}
                      </div>
                      <button className="mt-2 text-red-600 font-medium text-sm hover:underline flex items-center">
                        Apply Offer <FaChevronRight className="ml-1 text-xs" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        };
        
        export default OffersPage;