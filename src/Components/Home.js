import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaMapMarkerAlt, FaExchangeAlt, FaCalendarAlt, 
  FaSearch, FaBus, FaSpinner
} from 'react-icons/fa';
import { OffersSection } from './OffersSection';
import { WhyChooseUs } from './WhyChooseUs';

const Home = () => {
  const [from, setFrom] = useState('Hyderabad');
  const [to, setTo] = useState('Bangalore');
  const [date, setDate] = useState(new Date());
  const [suggestionsFrom, setSuggestionsFrom] = useState([]);
  const [suggestionsTo, setSuggestionsTo] = useState([]);
  const [activeInput, setActiveInput] = useState(null);
  const [popularRoutes, setPopularRoutes] = useState([]);
  const [loadingRoutes, setLoadingRoutes] = useState(true);
  const [routeError, setRouteError] = useState(null);
  const navigate = useNavigate();

  const cities = [
    'Hyderabad', 'Bangalore', 'Chennai', 'Mumbai', 'Delhi',
    'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Goa'
  ];

  useEffect(() => {
    // Simulate API fetch for popular routes
    const fetchPopularRoutes = async () => {
      try {
        setLoadingRoutes(true);
        // In a real app, you would replace this with an actual API call
        // const response = await fetch('https://api.yourbusservice.com/popular-routes');
        // const data = await response.json();
        
        // Mock API response
        const mockData = [
          { id: 1, from: 'Hyderabad', to: 'Bangalore', startingPrice: 499, busCount: 15 },
          { id: 2, from: 'Delhi', to: 'Jaipur', startingPrice: 399, busCount: 12 },
          { id: 3, from: 'Mumbai', to: 'Goa', startingPrice: 599, busCount: 8 },
          { id: 4, from: 'Chennai', to: 'Bangalore', startingPrice: 449, busCount: 10 }
        ];
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        setPopularRoutes(mockData);
      } catch (error) {
        setRouteError('Failed to load popular routes. Please try again later.');
        console.error('Error fetching popular routes:', error);
      } finally {
        setLoadingRoutes(false);
      }
    };

    fetchPopularRoutes();
  }, []);

  const handleInputChange = (value, type) => {
    const filterCities = cities.filter(city =>
      city.toLowerCase().includes(value.toLowerCase())
    );
    if (type === 'from') {
      setFrom(value);
      setSuggestionsFrom(filterCities.filter(city => city !== to));
    } else {
      setTo(value);
      setSuggestionsTo(filterCities.filter(city => city !== from));
    }
  };

  const selectCity = (city, type) => {
    if (type === 'from') {
      setFrom(city);
      setSuggestionsFrom([]);
    } else {
      setTo(city);
      setSuggestionsTo([]);
    }
    setActiveInput(null);
  };

  const handleSearch = () => {
    if (!from || !to) {
      alert('Please enter both origin and destination.');
      return;
    }
    if (from === to) {
      alert('Origin and destination cannot be the same.');
      return;
    }
    navigate('/BusList', { state: { from, to, date } });
  };

  return (
    <div className="relative -top-10">
      <div className="relative z-10 rounded-xl gap-3 mx-auto mt-11 p-4 md:p-6 max-w-5xl">
        {/* Search Form - Desktop */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="hidden md:flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 bg-white rounded-xl shadow-xl p-2"
        >
          {/* From Input */}
          <div className="relative flex-1 w-full">
            <div className="text-xs text-gray-500 font-medium mb-1">FROM</div>
            <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500 transition-colors">
              <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
              <input
                type="text"
                value={from}
                onChange={(e) => handleInputChange(e.target.value, 'from')}
                onFocus={() => setActiveInput('from')}
                onBlur={() => setTimeout(() => setSuggestionsFrom([]), 200)}
                className="bg-transparent w-full focus:outline-none font-medium text-md"
                placeholder="Current city"
              />
            </div>
            {activeInput === 'from' && suggestionsFrom.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {suggestionsFrom.map((city, index) => (
                  <div
                    key={index}
                    className="p-3 hover:bg-gray-100 cursor-pointer transition-colors"
                    onClick={() => selectCity(city, 'from')}
                  >
                    {city}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Swap Button */}
          <button
            type="button"
            onClick={() => {
              const temp = from;
              setFrom(to);
              setTo(temp);
            }}
            className="hidden md:flex bg-white border border-gray-300 p-3 rounded-full shadow-sm hover:bg-gray-50 transform hover:rotate-180 transition-all duration-300"
            aria-label="Swap locations"
          >
            <FaExchangeAlt className="text-gray-600" />
          </button>

          {/* To Input */}
          <div className="relative flex-1 w-full">
            <div className="text-xs text-gray-500 font-medium mb-1">TO</div>
            <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500 transition-colors">
              <FaMapMarkerAlt className="text-red-500 mr-2 text-lg" />
              <input
                type="text"
                value={to}
                onChange={(e) => handleInputChange(e.target.value, 'to')}
                onFocus={() => setActiveInput('to')}
                onBlur={() => setTimeout(() => setSuggestionsTo([]), 200)}
                className="bg-transparent w-full focus:outline-none font-medium text-md"
                placeholder="Destination city"
              />
            </div>
            {activeInput === 'to' && suggestionsTo.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {suggestionsTo.map((city, index) => (
                  <div
                    key={index}
                    className="p-3 hover:bg-gray-100 cursor-pointer transition-colors"
                    onClick={() => selectCity(city, 'to')}
                  >
                    {city}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Date Input */}
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">DATE</label>
            <div className="flex items-center border-b border-gray-300 focus-within:border-blue-500">
              <FaCalendarAlt className="text-red-500 mr-2" />
              <DatePicker
                selected={date}
                onChange={(date) => setDate(date)}
                minDate={new Date()}
                dateFormat="EEE, d MMM"
                className="w-full p-2 focus:outline-none text-md"
                placeholderText="Select date"
              />
            </div>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="w-full md:w-auto bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center shadow-lg transition-all transform hover:scale-105 mt-2 md:mt-0"
          >
            <FaSearch className="mr-2" />
            SEARCH BUSES
          </button>
        </form>

        {/* Search Form - Mobile */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="md:hidden bg-white rounded-xl shadow-xl p-4 mb-4 mt-7"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-12 gap-2 items-end">
              <div className="col-span-5 relative">
                <div className="text-xs text-gray-500 font-medium mb-1">FROM</div>
                <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500">
                  <FaMapMarkerAlt className="text-red-500 mr-2" />
                  <input
                    type="text"
                    value={from}
                    onChange={(e) => handleInputChange(e.target.value, 'from')}
                    onFocus={() => setActiveInput('from')}
                    onBlur={() => setTimeout(() => setSuggestionsFrom([]), 200)}
                    className="bg-transparent w-full focus:outline-none font-medium text-sm"
                  />
                </div>
                {activeInput === 'from' && suggestionsFrom.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {suggestionsFrom.map((city, index) => (
                      <div
                        key={index}
                        className="p-2 hover:bg-gray-100 cursor-pointer transition-colors"
                        onClick={() => selectCity(city, 'from')}
                      >
                        {city}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="col-span-2 flex justify-center pb-2">
                <button
                  type="button"
                  onClick={() => {
                    const temp = from;
                    setFrom(to);
                    setTo(temp);
                  }}
                  className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors"
                  aria-label="Swap locations"
                >
                  <FaExchangeAlt className="text-gray-600 text-sm" />
                </button>
              </div>

              <div className="col-span-5 relative">
                <div className="text-xs text-gray-500 font-medium mb-1">TO</div>
                <div className="flex items-center border-b-2 border-gray-200 pb-2 focus-within:border-red-500">
                  <FaMapMarkerAlt className="text-red-500 mr-2" />
                  <input
                    type="text"
                    value={to}
                    onChange={(e) => handleInputChange(e.target.value, 'to')}
                    onFocus={() => setActiveInput('to')}
                    onBlur={() => setTimeout(() => setSuggestionsTo([]), 200)}
                    className="bg-transparent w-full focus:outline-none font-medium text-sm"
                  />
                </div>
                {activeInput === 'to' && suggestionsTo.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {suggestionsTo.map((city, index) => (
                      <div
                        key={index}
                        className="p-2 hover:bg-gray-100 cursor-pointer transition-colors"
                        onClick={() => selectCity(city, 'to')}
                      >
                        {city}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Date */}
            <div className="relative">
              <div className="text-xs text-gray-500 font-medium mb-1">DATE</div>
              <div className="flex items-center border-b-2 border-gray-200 pb-2">
                <FaCalendarAlt className="text-red-500 mr-2" />
                <DatePicker
                  selected={date}
                  onChange={(date) => setDate(date)}
                  minDate={new Date()}
                  dateFormat="EEE, d MMM"
                  className="bg-transparent w-full focus:outline-none font-medium text-sm"
                />
              </div>
            </div>

            {/* Search */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center shadow-lg mt-4 hover:scale-105 transition-transform"
            >
              <FaSearch className="mr-2" />
              SEARCH BUSES
            </button>
          </div>
        </form>

        {/* Popular Routes Section */}
        <div className='bg-white shadow-xl rounded-xl mx-auto mt-4 p-4 md:p-6 max-w-5xl'>
          <div className="mt-4">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Popular Bus Routes</h3>
            {loadingRoutes ? (
              <div className="flex justify-center items-center py-8">
                <FaSpinner className="animate-spin text-red-500 text-2xl mr-2" />
                <span>Loading popular routes...</span>
              </div>
            ) : routeError ? (
              <div className="text-center py-8 text-red-500">{routeError}</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {popularRoutes.map((route) => (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => {
                      setFrom(route.from);
                      setTo(route.to);
                      // Scroll to search form
                      document.getElementById('search-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="border rounded-xl p-4 hover:border-red-400 hover:shadow-md transition-all text-left group"
                  >
                    <div className="font-medium text-gray-800 group-hover:text-red-600">
                      {route.from} to {route.to}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      Starting from ₹{route.startingPrice}
                    </div>
                    <div className="mt-2 text-xs text-red-500 font-medium flex items-center">
                      <FaBus className="mr-1" />
                      {route.busCount} buses available
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Additional Sections */}
        <OffersSection />
        <WhyChooseUs />
      </div>
    </div>
  );
};

export default Home;