import React, { useState, useEffect } from 'react';
import { 
  FaSearch, 
  FaQuestionCircle, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaCommentAlt,
  FaArrowRight,
  FaTicketAlt,
  FaExchangeAlt,
  FaCreditCard,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaUserCircle
} from 'react-icons/fa';
import { MdSupportAgent } from 'react-icons/md';

const HelpPage = () => {
  const [activeCategory, setActiveCategory] = useState('booking');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [helpCategories, setHelpCategories] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch help categories from API
  useEffect(() => {
    const fetchHelpCategories = async () => {
      try {
        const response = await fetch('https://mocki.io/v1/1c1b9a0d-5f5a-4b9a-9c9a-5e5b5a5d5c5b');
        if (!response.ok) {
          throw new Error('Failed to fetch help categories');
        }
        const data = await response.json();
        // Add icons to the categories from the mock API
        const categoriesWithIcons = data.map(category => ({
          ...category,
          icon: getCategoryIcon(category.id)
        }));
        setHelpCategories(categoriesWithIcons);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchHelpCategories();
  }, []);

  // Helper function to get icons for categories
  const getCategoryIcon = (categoryId) => {
    switch(categoryId) {
      case 'booking': return <FaTicketAlt className="text-red-500" />;
      case 'cancellation': return <FaExchangeAlt className="text-purple-500" />;
      case 'payment': return <FaCreditCard className="text-green-500" />;
      case 'travel': return <FaMapMarkedAlt className="text-orange-500" />;
      default: return <FaQuestionCircle className="text-blue-500" />;
    }
  };

  // Fetch FAQs from API
  useEffect(() => {
    const fetchFaqs = async () => {
      setIsLoading(true);
      try {
        let url = 'https://mocki.io/v1/5e5b5a5d-5c5b-4b9a-9c9a-5f5a4b9a9c9a';
        if (searchQuery) {
          url += `?search=${encodeURIComponent(searchQuery)}`;
        }
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Failed to fetch FAQs');
        }
        const data = await response.json();
        setFaqs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      fetchFaqs();
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Default categories in case API fails or during loading
  const defaultCategories = [
    {
      id: 'booking',
      icon: <FaTicketAlt className="text-red-500" />,
      title: 'Booking Help',
      questions: [
        "How do I book a bus ticket?",
        "Can I modify my booking?",
        "How to view my ticket?"
      ]
    },
    {
      id: 'cancellation',
      icon: <FaExchangeAlt className="text-purple-500" />,
      title: 'Cancellations',
      questions: [
        "What's the cancellation policy?",
        "How do I cancel my ticket?",
        "When will I get my refund?"
      ]
    },
    {
      id: 'payment',
      icon: <FaCreditCard className="text-green-500" />,
      title: 'Payments',
      questions: [
        "Payment failed but amount deducted",
        "Accepted payment methods",
        "Coupon code issues"
      ]
    },
    {
      id: 'travel',
      icon: <FaMapMarkedAlt className="text-orange-500" />,
      title: 'Travel Info',
      questions: [
        "Boarding point locations",
        "Luggage allowance",
        "Onboard amenities"
      ]
    }
  ];

  // Default FAQs in case API fails or during loading
  const defaultFaqs = [
    {
      question: "How early should I arrive at the boarding point?",
      answer: "We recommend arriving at least 30 minutes before departure. For overnight buses, arrive 45 minutes early."
    },
    {
      question: "Can I change my boarding point after booking?",
      answer: "Yes, you can modify your boarding point up to 4 hours before departure through the 'Manage Booking' section."
    },
    {
      question: "What safety measures are in place?",
      answer: "All our buses are regularly sanitized, drivers are temperature-checked, and masks are mandatory throughout the journey."
    }
  ];

  // Use API data if available, otherwise use defaults
  const displayCategories = helpCategories.length > 0 ? helpCategories : defaultCategories;
  const displayFaqs = faqs.length > 0 ? faqs : defaultFaqs;

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
          <h2 className="text-xl font-bold text-red-600 mb-2">Error Loading Help Content</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-gray-600">Showing default help content instead.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">How can we help you?</h1>
        <div className="max-w-2xl mx-auto relative">
          <input
            type="text"
            placeholder="Search help articles..."
            className="w-full p-4 pl-12 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {displayCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`p-6 rounded-xl transition-all duration-200 ${activeCategory === category.id ? 'bg-red-50 border-2 border-red-200' : 'bg-white border border-gray-200 hover:border-red-200'}`}
          >
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-full bg-white shadow-md mr-4">
                {category.icon}
              </div>
              <h3 className="text-lg font-semibold text-left">{category.title}</h3>
            </div>
            <ul className="space-y-2 text-left">
              {category.questions?.map((question, i) => (
                <li key={i} className="flex items-center text-gray-600 hover:text-red-600">
                  <FaArrowRight className="mr-2 text-xs text-red-400" />
                  {question}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="bg-white rounded-xl shadow-sm p-8 mb-16">
        <h2 className="text-2xl font-bold mb-8 flex items-center">
          <FaQuestionCircle className="text-red-500 mr-3" />
          Frequently Asked Questions
        </h2>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {displayFaqs.map((faq, index) => (
              <div 
                key={index} 
                className="border-b border-gray-100 pb-4"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center py-3 text-left"
                >
                  <h3 className="text-lg font-medium text-gray-800">{faq.question}</h3>
                  <span className={`transform transition-transform ${expandedFaq === index ? 'rotate-90' : ''}`}>
                    <FaArrowRight className="text-red-500" />
                  </span>
                </button>
                {expandedFaq === index && (
                  <p className="text-gray-600 mt-2 pl-2 animate-fadeIn">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-red-50 to-indigo-50 rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <MdSupportAgent className="text-red-600 mr-3 text-3xl" />
          Still need help? Contact our support team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-full bg-red-100 text-red-600 mr-4">
                <FaPhoneAlt />
              </div>
              <h3 className="text-lg font-semibold">Call Support</h3>
            </div>
            <p className="text-gray-600 mb-2">+1 (800) 123-4567</p>
            <p className="text-sm text-gray-500">24/7 availability</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                <FaCommentAlt />
              </div>
              <h3 className="text-lg font-semibold">Live Chat</h3>
            </div>
            <p className="text-gray-600 mb-2">Start chat in app</p>
            <p className="text-sm text-gray-500">8AM-10PM daily</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                <FaEnvelope />
              </div>
              <h3 className="text-lg font-semibold">Email Us</h3>
            </div>
            <p className="text-gray-600 mb-2">support@busbooking.com</p>
            <p className="text-sm text-gray-500">Response within 6 hours</p>
          </div>
        </div>
      </div>

      {/* Safety Information */}
      <div className="mt-16 bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <FaShieldAlt className="text-green-500 mr-3" />
          Your Safety Matters
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start">
            <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4 mt-1">
              <FaUserCircle />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">COVID-19 Safety Measures</h3>
              <p className="text-gray-600">
                All buses are sanitized after every trip, drivers undergo daily health checks, and masks are mandatory throughout your journey.
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="p-3 rounded-full bg-red-100 text-red-600 mr-4 mt-1">
              <FaShieldAlt />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Travel Insurance</h3>
              <p className="text-gray-600">
                Protect your trip with our optional travel insurance covering cancellations, medical emergencies, and lost luggage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;