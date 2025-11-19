import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaBus, FaTrain, FaPlane, FaHome,
  FaTicketAlt, FaTag, FaUser,
  FaPhone, FaChevronDown
} from 'react-icons/fa';

const Header = ({ user, setUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTransport, setActiveTransport] = useState('bus');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileUserDropdownOpen, setMobileUserDropdownOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleUserDropdown = () => {
    setUserDropdownOpen(!userDropdownOpen);
  };

  const toggleMobileUserDropdown = () => {
    setMobileUserDropdownOpen(!mobileUserDropdownOpen);
  };

  const handleTransportClick = (transport) => {
    setActiveTransport(transport);
    switch (transport) {
      case 'bus':
        navigate('/BusList');
        break;
      case 'train':
        navigate('/TrainBooking');
        break;
      case 'flight':
        navigate('/FlightBooking');
        break;
      case 'wallet':
        navigate('/wallet');
        break;
      default:
        navigate('/');
    }
  };

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden md:block bg-red-600 shadow-md fixed top-0 w-full z-50 text-white font-large">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-2 h-20% text-lg">
            {/* Left Side - Logo and Navigation */}
            <div className="flex items-center space-x-8">
              {/* Logo */}
              <Link to="/" className="flex items-center">
                <FaBus className="text-2xl" />
                <h1 className="text-xl font-bold ml-2">ApnaSafar</h1>
              </Link>

              {/* Desktop Navigation */}
              <nav className="flex space-x-6">
                <Link
                  to="/"
                  className={`py-2 px-1 ${isActive('/') ? 'border-b-2 border-white' : 'opacity-90 hover:opacity-100'}`}
                >
                  Home
                </Link>
                <Link
                  to="/my-trips"
                  className={`py-2 px-1 ${isActive('/my-trips') ? 'border-b-2 border-white' : 'opacity-90 hover:opacity-100'}`}
                >
                  My Trips
                </Link>
                <Link
                  to="/offers"
                  className={`py-2 px-1 ${isActive('/offers') ? 'border-b-2 border-white' : 'opacity-90 hover:opacity-100'}`}
                >
                  Offers
                </Link>
                <Link
                  to="/help"
                  className={`py-2 px-1 ${isActive('/help') ? 'border-b-2 border-white' : 'opacity-90 hover:opacity-100'}`}
                >
                  Help
                </Link>
              </nav>
            </div>

            {/* Right Side - User Controls */}
            <div className="flex items-center space-x-4">
              {/* User Dropdown */}
              <div className="relative">
                <div
                  className="flex items-center space-x-1 cursor-pointer px-2 py-1 rounded hover:bg-white hover:bg-opacity-20"
                  onClick={toggleUserDropdown}
                >
                  <FaUser className="text-lg" />
                  <FaChevronDown className={`text-sm transition-transform ${userDropdownOpen ? 'transform rotate-180' : ''}`} />
                </div>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    {user ? (
                      <>
                        <Link
                          to="/account"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          My Account
                        </Link>
                        <button
                          onClick={() => {
                            setUser(null);
                            setUserDropdownOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Logout
                        </button>
                        {/* <Link 
                        to='/account'>
                        <button
                        onClick={() => {
                          setUser(null);
                          setMobileUserDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                      My Wallet 
                      </button>
                      </Link>*/}
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          Login
                        </Link>
                        <Link
                          to="/signup"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setUserDropdownOpen(false)}
                        >
                          Sign Up
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Support Button */}
              <div className="flex items-center">
                <Link
                  to="/help"
                  aria-label="24/7 Customer Support"
                  className="group flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-full transition-all duration-200 hover:bg-opacity-30 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                >
                  <FaPhone className="text-base text-white group-hover:scale-110 transition-transform" />
                  <span className="text-base font-medium text-white">24x7 Support</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="md:hidden bg-white fixed top-0 w-full z-50 shadow-sm">
        {/* Top Bar with Logo and Menu Button */}
        <div className="flex justify-between items-center p-3 border-b bg-red-600">
          <div className="flex items-center">
            <FaBus className="text-white text-lg mr-2" />
            <h1 className="text-lg font-bold text-white">ApnaSafar</h1>
          </div>

          <div className="flex items-center space-x-3">
            {/* Mobile User Dropdown */}
            <div className="relative">
              <div
                className="flex items-center space-x-1 cursor-pointer px-2 py-1 rounded hover:bg-white hover:bg-opacity-20"
                onClick={toggleMobileUserDropdown}
              >
                <FaUser className="text-white text-lg" />
                <FaChevronDown className={`text-white text-sm transition-transform ${mobileUserDropdownOpen ? 'transform rotate-180' : ''}`} />
              </div>

              {mobileUserDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  {user ? (
                    <>
                      <Link
                        to="/account"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setMobileUserDropdownOpen(false)}
                      >
                        My Account
                      </Link>
                      <button
                        onClick={() => {
                          setUser(null);
                          setMobileUserDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setMobileUserDropdownOpen(false)}
                      >
                        Login
                      </Link>
                      <Link
                        to="/signup"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setMobileUserDropdownOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Transportation Tabs */}
        <div className="flex border-b">
          {[
            { id: 'bus', icon: <FaBus className="text-lg" /> },
            { id: 'train', icon: <FaTrain className="text-lg" /> },
            { id: 'flight', icon: <FaPlane className="text-lg" /> },
            // { id: 'wallet', icon: <FaWallet className="text-lg" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              className={`flex-1 py-2 flex flex-col items-center text-xs font-medium ${activeTransport === tab.id
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-500'
                }`}
              onClick={() => handleTransportClick(tab.id)}
            >
              {tab.icon}
              {tab.id.charAt(0).toUpperCase() + tab.id.slice(1)}
            </button>
          ))}
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="flex justify-around">
          <Link
            to="/"
            className={`flex flex-col items-center py-2 px-4 ${isActive('/') ? 'text-red-600' : 'text-gray-500'}`}
          >
            <FaHome className="text-lg mb-1" />
            <span className="text-xs">Home</span>
          </Link>
          <Link
            to="/my-trips"
            className={`flex flex-col items-center py-2 px-4 ${isActive('/my-trips') ? 'text-red-600' : 'text-gray-500'}`}
          >
            <FaTicketAlt className="text-lg mb-1" />
            <span className="text-xs">My Trips</span>
          </Link>
          <Link
            to="/offers"
            className={`flex flex-col items-center py-2 px-4 ${isActive('/offers') ? 'text-red-600' : 'text-gray-500'}`}
          >
            <FaTag className="text-lg mb-1" />
            <span className="text-xs">Offers</span>
          </Link>
          <Link
            to="/account"
            className={`flex flex-col items-center py-2 px-4 ${isActive('/account') ? 'text-red-600' : 'text-gray-500'}`}
          >
            <FaUser className="text-lg mb-1" />
            <span className="text-xs">Account</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;