import React, { useState } from 'react';
import {
  FaUserCircle, FaSignOutAlt, FaChevronDown, FaRegUser
} from 'react-icons/fa';

const UserDropdown = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 focus:outline-none hover:bg-red-700 px-3 py-1 rounded-full transition-colors"
      >
        {user ? (
          <>
            <FaUserCircle className="text-white text-xl" />
            <span className="text-white text-sm hidden md:inline">{user.name.split(' ')[0]}</span>
          </>
        ) : (
          <>
            <FaRegUser className="text-white text-lg" />
            <span className="text-white text-sm hidden md:inline">Login</span>
          </>
        )}
        <FaChevronDown className={`text-white text-xs transition-transform ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
          {user ? (
            <>
              <div className="px-4 py-3 border-b">
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Bookings</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile Settings</a>
              <button
                onClick={onLogout}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center border-t"
              >
                <FaSignOutAlt className="mr-2" />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
              >
                <FaUserCircle className="mr-2" />
                Login / Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default UserDropdown;