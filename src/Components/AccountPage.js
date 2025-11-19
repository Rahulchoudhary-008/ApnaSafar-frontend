import { useState } from 'react';
import { 
  FiUser, FiCreditCard, FiSettings, 
  FiHelpCircle, FiLogOut, FiCalendar,
  FiMapPin, FiBell, FiGift, FiGlobe,
  FiDollarSign, FiPlus, FiMinus
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
  
const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [walletBalance, setWalletBalance] = useState(1250);
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'credit', amount: 500, description: 'Wallet top-up', date: '15 April 2025' },
    { id: 2, type: 'debit', amount: 250, description: 'Bus booking', date: '10 April 2025' },
    { id: 3, type: 'credit', amount: 1000, description: 'Referral bonus', date: '5 Jun 2025' },
  ]);

  const addMoney = (amount) => {
    setWalletBalance(prev => prev + amount);
    setTransactions(prev => [
      {
        id: Date.now(),
        type: 'credit',
        amount,
        description: 'Wallet top-up',
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      },
      ...prev
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center  mt-10 md:mt-0">
          <h1 className="text-xl font-semibold">My Account</h1>
          <div className="flex items-center space-x-4">
          <Link 
          to = '/help'>
            <button className="p-2 rounded-full hover:bg-gray-100 transition">
              <FiHelpCircle className="text-gray-600 text-lg" />
            </button>
            </Link>

          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* User Profile Summary */}
        <div className="bg-gradient-to-r from-red-600 to-purple-600 rounded-xl p-6 text-white mb-6 shadow-lg">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
              <FiUser className="text-white text-2xl" />
            </div>
            <div>
              <h2 className="text-xl font-medium">+91 70730 10916</h2>
              <p className="text-blue-100">Member since April 2025</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide mb-6 bg-white rounded-lg shadow-xs border border-gray-200">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 font-medium whitespace-nowrap ${activeTab === 'profile' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('wallet')}
            className={`px-6 py-3 font-medium whitespace-nowrap ${activeTab === 'wallet' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Wallet
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-6 py-3 font-medium whitespace-nowrap ${activeTab === 'bookings' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            My Bookings
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-3 font-medium whitespace-nowrap ${activeTab === 'settings' ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Settings
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'profile' && (
            <>
              <SectionCard title="Personal Information">
                <InfoRow label="Full Name" value="Rahul Choudhary" editable />
                <InfoRow label="Email" value="rahul.Choudhary@example.com" editable />
                <InfoRow label="Phone" value="+91 7073010916" editable />
                <InfoRow label="Date of Birth" value="01 jun 2004" editable />
              </SectionCard>

              <SectionCard title="Travel Preferences">
                <div className="space-y-4">
                  <PreferenceToggle 
                    icon={<FiMapPin />}
                    label="Preferred Boarding Point"
                    value="MG Road Metro Station"
                  />
                  <PreferenceToggle 
                    icon={<FiCalendar />}
                    label="Default Travel Dates"
                    value="Weekends"
                  />
                  <PreferenceToggle 
                    icon={<FiUser />}
                    label="Frequent Travelers"
                    value="2 Adults"
                  />
                </div>
              </SectionCard>
            </>
          )}

          {activeTab === 'wallet' && (
            <>
              <div className="bg-white rounded-xl shadow-xs p-6 border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium flex items-center">
                    <FiDollarSign className="mr-2 text-red-500" />
                    Wallet Balance
                  </h3>
                  <span className="text-2xl font-bold">₹{walletBalance.toLocaleString()}</span>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[100, 250, 500, 1000, 2000, 'Other'].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => amount !== 'Other' && addMoney(amount)}
                      className="py-3 border border-red-500 rounded-lg font-medium hover:bg-red-50 transition"
                    >
                      {amount === 'Other' ? (
                        <span>Other</span>
                      ) : (
                        <span>₹{amount}</span>
                      )}
                    </button>
                  ))}
                </div>

                <button className="w-full py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition flex items-center justify-center space-x-2">
                  <FiPlus />
                  <span>Add Money</span>
                </button>
              </div>

              <SectionCard title="Recent Transactions">
                {transactions.length > 0 ? (
                  <div className="space-y-4">
                    {transactions.map(transaction => (
                      <TransactionItem key={transaction.id} {...transaction} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <FiCreditCard className="mx-auto text-3xl mb-2" />
                    <p>No transactions yet</p>
                  </div>
                )}
              </SectionCard>
            </>
          )}

          {activeTab === 'bookings' && (
            <>
              <SectionCard title="Upcoming Trips">
                <div className="text-center py-8 text-gray-400">
                  <FiCalendar className="mx-auto text-3xl mb-2" />
                  <p>No upcoming trips</p>
                </div>
              </SectionCard>

              <SectionCard title="Past Bookings">
                <BookingItem
                  from="Delhi"
                  to="Jaipur"
                  date="15 Nov 2023"
                  status="Completed"
                  amount="₹1,250"
                  busType="AC Sleeper"
                />
                <BookingItem
                  from="Bangalore"
                  to="Chennai"
                  date="5 Oct 2023"
                  status="Cancelled"
                  amount="₹850"
                  busType="Non-AC Seater"
                />
              </SectionCard>
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <SectionCard title="Notification Preferences">
                <ToggleItem
                  icon={<FiBell />}
                  label="Booking alerts"
                  checked={true}
                />
                <ToggleItem
                  icon={<FiGift />}
                  label="Promotions & offers"
                  checked={true}
                />
              </SectionCard>

              <SectionCard title="App Settings">
                <PreferenceSelect 
                  icon={<FiGlobe />}
                  label="Language"
                  value="English"
                />
                <PreferenceSelect 
                  icon={<FiDollarSign />}
                  label="Currency"
                  value="INR"
                />
                <PreferenceSelect 
                  icon={<FiMapPin />}
                  label="Home City"
                  value="Jaipur"
                />
              </SectionCard>

              <button className="w-full flex items-center justify-center space-x-2 py-3 text-red-500 hover:bg-red-50 rounded-lg transition">
                <FiLogOut />
                <span>Sign Out</span>
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

// Reusable Components
const SectionCard = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow-xs p-6 border border-gray-100">
    <h3 className="text-lg font-medium mb-4">{title}</h3>
    {children}
  </div>
);

const InfoRow = ({ label, value, editable }) => (
  <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
    {editable && (
      <button className="text-red-500 text-sm font-medium hover:text-red-700 px-2 py-1 rounded hover:bg-red-50">
        Edit
      </button>
    )}
  </div>
);

const ToggleItem = ({ icon, label, checked }) => (
  <label className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 cursor-pointer">
    <div className="flex items-center space-x-3">
      <div className="text-gray-500">{icon}</div>
      <span>{label}</span>
    </div>
    <div className="relative inline-block w-10 mr-2 align-middle select-none">
      <input 
        type="checkbox" 
        defaultChecked={checked}
        className="sr-only"
      />
      <div className={`block w-10 h-6 rounded-full ${checked ? 'bg-red-500' : 'bg-gray-300'}`}></div>
      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform ${checked ? 'translate-x-4' : ''}`}></div>
    </div>
  </label>
);

const PreferenceSelect = ({ icon, label, value }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 px-2 rounded">
    <div className="flex items-center space-x-3">
      <div className="text-gray-500">{icon}</div>
      <span>{label}</span>
    </div>
    <div className="flex items-center space-x-2">
      <span className="text-gray-500">{value}</span>
      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
);

const BookingItem = ({ from, to, date, status, amount, busType }) => (
  <div className="py-4 border-b border-gray-100 last:border-0">
    <div className="flex justify-between items-start mb-2">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
          <FiCalendar className="text-red-500" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">{from}</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <span className="font-medium">{to}</span>
          </div>
          <p className="text-sm text-gray-500">{date} • {busType}</p>
        </div>
      </div>
      <span className={`px-2 py-1 text-xs rounded-full ${
        status === 'Completed' ? 'bg-green-100 text-green-800' : 
        status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
      }`}>
        {status}
      </span>
    </div>
    <div className="flex justify-between items-center mt-2 pl-16">
      <button className="text-red-500 text-sm font-medium hover:text-red-700">
        View Details
      </button>
      <span className="font-medium">{amount}</span>
    </div>
  </div>
);

const TransactionItem = ({ type, amount, description, date }) => (
  <div className="flex justify-between items-center">
    <div className="flex items-center space-x-3">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
        type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
      }`}>
        {type === 'credit' ? <FiPlus /> : <FiMinus />}
      </div>
      <div>
        <p className="font-medium">{description}</p>
        <p className="text-sm text-gray-500">{date}</p>
      </div>
    </div>
    <span className={`font-medium ${
      type === 'credit' ? 'text-green-600' : 'text-red-600'
    }`}>
      {type === 'credit' ? '+' : '-'}₹{amount}
    </span>
  </div>
);

const PreferenceToggle = ({ icon, label, value }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div className="flex items-center space-x-3">
        <div className="text-gray-500">{icon}</div>
        <div>
          <p className="font-medium">{label}</p>
          <p className="text-sm text-gray-500">{value}</p>
        </div>
      </div>
      <button className="text-red-500 text-sm font-medium hover:text-red-700 px-2 py-1 rounded hover:bg-red-50">
        Change
      </button>
    </div>
  );

export default AccountPage;