import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Home from './Components/Home';
import BusBooking from './Components/BusBooking';
import MyTrips from './Components/MyTrips';
import OffersPage from './Components/OffersPage';
import HelpPage from './Components/HelpPage';
import AccountPage from './Components/AccountPage';
import FlightBooking from './Components/FlightBooking';
import TrainBooking from './Components/TrainBooking';
import LoginForm from './Components/loginForm';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser =
      localStorage.getItem('travelAppUser') ||
      localStorage.getItem('busBookingUser') ||
      localStorage.getItem('trainBookingUser') ||
      localStorage.getItem('flightBookingUser');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <Router>
      <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
        <Header user={user} setUser={setUser} />
        <main className="mt-16 pb-16 flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/BusList"
              element={<BusBooking user={user} setUser={setUser} />}
            />
            <Route path="/My-trips" element={<MyTrips user={user} />} />
            <Route path="/offers" element={<OffersPage user={user} />} />
            <Route path="/help" element={<HelpPage user={user} />} />
            <Route path="/account" element={<AccountPage user={user} />} />
            <Route
              path="/login"
              element={<LoginForm user={user} setUser={setUser} />}
            />
            <Route
              path="/FlightBooking"
              element={<FlightBooking user={user} setUser={setUser} />}
            />
            <Route
              path="/TrainBooking"
              element={<TrainBooking user={user} setUser={setUser} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
