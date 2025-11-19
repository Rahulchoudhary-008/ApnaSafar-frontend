import React, { useState, useEffect } from 'react';
import { FaTimes, FaFilter } from 'react-icons/fa';

const Filters = ({
  showFilters,
  setShowFilters,
  selectedBusTypes,
  boardingPoints,
  droppingPoints,
  selectedBoardingPoints,
  selectedDroppingPoints,
  toggleBusType,
  toggleBoardingPoint,
  toggleDroppingPoint,
  setSelectedBusTypes,
  setSelectedBoardingPoints,
  setSelectedDroppingPoints,
  sortBy,
  setSortBy
}) => {
  const [busTypeCounts, setBusTypeCounts] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch bus type counts from API
  useEffect(() => {
    const fetchBusTypeCounts = async () => {
      try {
        setLoading(true);
        // Replace with your actual API endpoint
        const response = await fetch('https://api.example.com/buses/count-by-type');
        const data = await response.json();
        setBusTypeCounts(data);
      } catch (error) {
        console.error('Error fetching bus type counts:', error);
        // Fallback counts in case API fails
        setBusTypeCounts({
          'AC': 12,
          'Non-AC': 8,
          'Sleeper': 15,
          'Seater': 20
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBusTypeCounts();
  }, []);

  const busTypes = ['AC', 'Non-AC', 'Sleeper', 'Seater'];

  return (
    <>
      {/* Mobile Filter Toggle Button - Always visible on mobile */}
      <div className="md:hidden bg-white sticky top-16 z-40 p-3 border-b shadow-sm">
        <div className="flex justify-between items-center">
          <button
            className="flex items-center text-gray-700 hover:text-red-500"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter className="mr-2" />
            <span>Filters</span>
            {(selectedBusTypes.length > 0 || selectedBoardingPoints.length > 0 || selectedDroppingPoints.length > 0) && (
              <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {selectedBusTypes.length + selectedBoardingPoints.length + selectedDroppingPoints.length}
              </span>
            )}
          </button>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button
              className={`px-3 py-1 rounded-full text-sm ${sortBy === 'departure' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
              onClick={() => setSortBy('departure')}
            >
              Departure
            </button>
            <button
              className={`px-3 py-1 rounded-full text-sm ${sortBy === 'price' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
              onClick={() => setSortBy('price')}
            >
              Price
            </button>
            <button
              className={`px-3 py-1 rounded-full text-sm ${sortBy === 'rating' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
              onClick={() => setSortBy('rating')}
            >
              Rating
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Filters Panel */}
      <div className={`md:hidden fixed inset-0 z-50 bg-white transform transition-transform duration-300 ${showFilters ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 h-full overflow-y-auto">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-lg">Filters</h3>
            <button 
              className="text-gray-500"
              onClick={() => setShowFilters(false)}
            >
              <FaTimes size={20} />
            </button>
          </div>

          <div className="space-y-6">
            {/* Bus Types filter section */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Bus Types</span>
                <button 
                  className="text-xs text-red-500"
                  onClick={() => setSelectedBusTypes([])}
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {busTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => toggleBusType(type)}
                    className={`px-3 py-1 border rounded-full text-sm flex items-center ${
                      selectedBusTypes.includes(type)
                        ? 'bg-red-100 border-red-300 text-red-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {type}
                    {selectedBusTypes.includes(type) && (
                      <FaTimes className="ml-1 text-xs" />
                    )}
                    {!loading && (
                      <span className="ml-1 text-xs text-gray-500">
                        ({busTypeCounts[type] || 0})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Boarding Points filter section */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Boarding Points</span>
                <button 
                  className="text-xs text-red-500"
                  onClick={() => setSelectedBoardingPoints([])}
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {boardingPoints.slice(0, 5).map(point => (
                  <button
                    key={point}
                    onClick={() => toggleBoardingPoint(point)}
                    className={`px-3 py-1 border rounded-full text-sm flex items-center ${
                      selectedBoardingPoints.includes(point)
                        ? 'bg-red-100 border-red-300 text-red-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {point}
                    {selectedBoardingPoints.includes(point) && (
                      <FaTimes className="ml-1 text-xs" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Dropping Points filter section */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Dropping Points</span>
                <button 
                  className="text-xs text-red-500"
                  onClick={() => setSelectedDroppingPoints([])}
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {droppingPoints.slice(0, 5).map(point => (
                  <button
                    key={point}
                    onClick={() => toggleDroppingPoint(point)}
                    className={`px-3 py-1 border rounded-full text-sm flex items-center ${
                      selectedDroppingPoints.includes(point)
                        ? 'bg-red-100 border-red-300 text-red-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {point}
                    {selectedDroppingPoints.includes(point) && (
                      <FaTimes className="ml-1 text-xs" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t shadow-lg">
            <button
              className="w-full bg-red-500 text-white py-3 rounded-lg font-medium"
              onClick={() => setShowFilters(false)}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div> 

      {/* Desktop Layout */}
      <div className="hidden md:block bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-30 overflow-x-full">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Filters</h3>
          <button
            className="text-red-500 text-sm font-medium hover:underline"
            onClick={() => {
              setSelectedBusTypes([]);
              setSelectedBoardingPoints([]);
              setSelectedDroppingPoints([]);
            }}
          >
            Reset All
          </button>
        </div>

        {/* Bus Types Filter */}
        <div className="mb-8">
          <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Bus Types</h4>
          <div className="space-y-3">
            {busTypes.map(type => (
              <label key={type} className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedBusTypes.includes(type)}
                    onChange={() => toggleBusType(type)}
                    className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
                  />
                  <span className="ml-3 text-gray-700">{type}</span>
                </div>
                {loading ? (
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full animate-pulse">...</span>
                ) : (
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                    {busTypeCounts[type] || 0}
                  </span>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Boarding Time Filter */}
        <div className="mb-8">
          <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Boarding Time</h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Early Morning', time: '12AM - 6AM' },
              { label: 'Morning', time: '6AM - 12PM' },
              { label: 'Afternoon', time: '12PM - 6PM' },
              { label: 'Night', time: '6PM - 12AM' }
            ].map((slot, index) => (
              <button
                key={index}
                className={`border rounded-lg p-2 text-center hover:border-red-400 transition-colors ${selectedBusTypes.includes(slot.label) ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
              >
                <div className="text-sm font-medium">{slot.label}</div>
                <div className="text-xs text-gray-500">{slot.time}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Departure Time Filter */}
        <div className="mb-8">
          <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Departure Time</h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Early Morning', time: '12AM - 6AM' },
              { label: 'Morning', time: '6AM - 12PM' },
              { label: 'Afternoon', time: '12PM - 6PM' },
              { label: 'Night', time: '6PM - 12AM' }
            ].map((slot, index) => (
              <button
                key={index}
                className={`border rounded-lg p-2 text-center hover:border-red-400 transition-colors ${selectedBusTypes.includes(slot.label) ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
              >
                <div className="text-sm font-medium">{slot.label}</div>
                <div className="text-xs text-gray-500">{slot.time}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Cancellation Policy</h4>
          <div className="space-y-3">
            {[
              { label: 'Free Cancellation', value: 'free' },
              { label: 'Moderate Cancellation', value: 'moderate' },
              { label: 'Strict Cancellation', value: 'strict' }
            ].map((policy) => (
              <label key={policy.value} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
                />
                <span className="ml-3 text-gray-700">{policy.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Boarding Points Filter */}
        <div className="mb-8">
          <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Boarding Points</h4>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {boardingPoints.map((point, index) => (
              <label key={index} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBoardingPoints.includes(point)}
                  onChange={() => toggleBoardingPoint(point)}
                  className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
                />
                <div className="ml-3">
                  <div className="text-gray-700">{point}</div>
                  <div className="text-xs text-gray-500">30 mins before departure</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Dropping Points Filter */}
        <div className="mb-8">
          <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Dropping Points</h4>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {droppingPoints.map((point, index) => (
              <label key={index} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedDroppingPoints.includes(point)}
                  onChange={() => toggleDroppingPoint(point)}
                  className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
                />
                <div className="ml-3">
                  <div className="text-gray-700">{point}</div>
                  <div className="text-xs text-gray-500">Estimated arrival time</div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Filters;










































// import React, { useState, useEffect } from 'react';
// import { FaTimes, FaFilter } from 'react-icons/fa';
// import axios from 'axios';

// const Filters = ({
//   showFilters,
//   setShowFilters,
//   selectedBusTypes,
//   boardingPoints,
//   droppingPoints,
//   selectedBoardingPoints,
//   selectedDroppingPoints,
//   toggleBusType,
//   toggleBoardingPoint,
//   toggleDroppingPoint,
//   setSelectedBusTypes,
//   setSelectedBoardingPoints,
//   setSelectedDroppingPoints,
//   sortBy,
//   setSortBy,
//   onFiltersChange // Callback to notify parent when filters change
// }) => {
//   const [busTypes, setBusTypes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch bus types from API
//   useEffect(() => {
//     const fetchBusTypes = async () => {
//       try {
//         setLoading(true);
//         // Replace with your actual API endpoint
//         const response = await axios.get('https://api.example.com/bus-types');
//         setBusTypes(response.data);
//         setLoading(false);
//       } catch (err) {
//         setError(err.message);
//         setLoading(false);
//       }
//     };

//     fetchBusTypes();
//   }, []);

//   // Fetch boarding and dropping points (if not passed as props)
//   const [fetchedBoardingPoints, setFetchedBoardingPoints] = useState([]);
//   const [fetchedDroppingPoints, setFetchedDroppingPoints] = useState([]);

//   useEffect(() => {
//     if (!boardingPoints || boardingPoints.length === 0) {
//       const fetchPoints = async () => {
//         try {
//           // Replace with your actual API endpoint
//           const response = await axios.get('https://api.example.com/boarding-points');
//           setFetchedBoardingPoints(response.data);
//         } catch (err) {
//           console.error("Failed to fetch boarding points:", err);
//         }
//       };
//       fetchPoints();
//     }
//   }, [boardingPoints]);

//   useEffect(() => {
//     if (!droppingPoints || droppingPoints.length === 0) {
//       const fetchPoints = async () => {
//         try {
//           // Replace with your actual API endpoint
//           const response = await axios.get('https://api.example.com/dropping-points');
//           setFetchedDroppingPoints(response.data);
//         } catch (err) {
//           console.error("Failed to fetch dropping points:", err);
//         }
//       };
//       fetchPoints();
//     }
//   }, [droppingPoints]);

//   // Handle filter application
//   const handleApplyFilters = () => {
//     setShowFilters(false);
//     if (onFiltersChange) {
//       onFiltersChange({
//         busTypes: selectedBusTypes,
//         boardingPoints: selectedBoardingPoints,
//         droppingPoints: selectedDroppingPoints,
//         sortBy
//       });
//     }
//   };

//   // Reset all filters
//   const handleResetAll = () => {
//     setSelectedBusTypes([]);
//     setSelectedBoardingPoints([]);
//     setSelectedDroppingPoints([]);
//     setSortBy('departure');
    
//     if (onFiltersChange) {
//       onFiltersChange({
//         busTypes: [],
//         boardingPoints: [],
//         droppingPoints: [],
//         sortBy: 'departure'
//       });
//     }
//   };

//   // Use fetched points if not provided via props
//   const effectiveBoardingPoints = boardingPoints && boardingPoints.length > 0 
//     ? boardingPoints 
//     : fetchedBoardingPoints;
//   const effectiveDroppingPoints = droppingPoints && droppingPoints.length > 0 
//     ? droppingPoints 
//     : fetchedDroppingPoints;

//   if (loading) return <div className="p-4 text-center">Loading filters...</div>;
//   if (error) return <div className="p-4 text-center text-red-500">Error loading filters: {error}</div>;

//   return (
//     <>
//       {/* Mobile Filter Toggle Button - Always visible on mobile */}
//       <div className="md:hidden bg-white sticky top-16 z-40 p-3 border-b shadow-sm">
//         <div className="flex justify-between items-center">
//           <button
//             className="flex items-center text-gray-700 hover:text-red-500"
//             onClick={() => setShowFilters(!showFilters)}
//           >
//             <FaFilter className="mr-2" />
//             <span>Filters</span>
//             {(selectedBusTypes.length > 0 || selectedBoardingPoints.length > 0 || selectedDroppingPoints.length > 0) && (
//               <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                 {selectedBusTypes.length + selectedBoardingPoints.length + selectedDroppingPoints.length}
//               </span>
//             )}
//           </button>
//           <div className="flex items-center space-x-2">
//             <span className="text-sm text-gray-600">Sort by:</span>
//             <button
//               className={`px-3 py-1 rounded-full text-sm ${sortBy === 'departure' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
//               onClick={() => setSortBy('departure')}
//             >
//               Departure
//             </button>
//             <button
//               className={`px-3 py-1 rounded-full text-sm ${sortBy === 'price' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
//               onClick={() => setSortBy('price')}
//             >
//               Price
//             </button>
//             <button
//               className={`px-3 py-1 rounded-full text-sm ${sortBy === 'rating' ? 'bg-red-100 text-red-600' : 'bg-gray-100 hover:bg-gray-200'}`}
//               onClick={() => setSortBy('rating')}
//             >
//               Rating
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Filters Panel */}
//       <div className={`md:hidden fixed inset-0 z-50 bg-white transform transition-transform duration-300 ${showFilters ? 'translate-x-0' : '-translate-x-full'}`}>
//         <div className="p-4 h-full overflow-y-auto">
//           <div className="flex justify-between items-center mb-3">
//             <h3 className="font-bold text-lg">Filters</h3>
//             <button 
//               className="text-gray-500"
//               onClick={() => setShowFilters(false)}
//             >
//               <FaTimes size={20} />
//             </button>
//           </div>

//           <div className="space-y-6">
//             {/* Bus Types filter section */}
//             <div>
//               <div className="flex justify-between items-center mb-2">
//                 <span className="font-medium">Bus Types</span>
//                 <button 
//                   className="text-xs text-red-500"
//                   onClick={() => setSelectedBusTypes([])}
//                 >
//                   Clear
//                 </button>
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {busTypes.map(type => (
//                   <button
//                     key={type.id}
//                     onClick={() => toggleBusType(type.name)}
//                     className={`px-3 py-1 border rounded-full text-sm flex items-center ${
//                       selectedBusTypes.includes(type.name)
//                         ? 'bg-red-100 border-red-300 text-red-600'
//                         : 'border-gray-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     {type.name}
//                     {selectedBusTypes.includes(type.name) && (
//                       <FaTimes className="ml-1 text-xs" />
//                     )}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Boarding Points filter section */}
//             {effectiveBoardingPoints.length > 0 && (
//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-medium">Boarding Points</span>
//                   <button 
//                     className="text-xs text-red-500"
//                     onClick={() => setSelectedBoardingPoints([])}
//                   >
//                     Clear
//                   </button>
//                 </div>
//                 <div className="flex flex-wrap gap-2">
//                   {effectiveBoardingPoints.slice(0, 5).map(point => (
//                     <button
//                       key={point.id}
//                       onClick={() => toggleBoardingPoint(point.name)}
//                       className={`px-3 py-1 border rounded-full text-sm flex items-center ${
//                         selectedBoardingPoints.includes(point.name)
//                           ? 'bg-red-100 border-red-300 text-red-600'
//                           : 'border-gray-300 hover:bg-gray-50'
//                       }`}
//                     >
//                       {point.name}
//                       {selectedBoardingPoints.includes(point.name) && (
//                         <FaTimes className="ml-1 text-xs" />
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Dropping Points filter section */}
//             {effectiveDroppingPoints.length > 0 && (
//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-medium">Dropping Points</span>
//                   <button 
//                     className="text-xs text-red-500"
//                     onClick={() => setSelectedDroppingPoints([])}
//                   >
//                     Clear
//                   </button>
//                 </div>
//                 <div className="flex flex-wrap gap-2">
//                   {effectiveDroppingPoints.slice(0, 5).map(point => (
//                     <button
//                       key={point.id}
//                       onClick={() => toggleDroppingPoint(point.name)}
//                       className={`px-3 py-1 border rounded-full text-sm flex items-center ${
//                         selectedDroppingPoints.includes(point.name)
//                           ? 'bg-red-100 border-red-300 text-red-600'
//                           : 'border-gray-300 hover:bg-gray-50'
//                       }`}
//                     >
//                       {point.name}
//                       {selectedDroppingPoints.includes(point.name) && (
//                         <FaTimes className="ml-1 text-xs" />
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t shadow-lg">
//             <button
//               className="w-full bg-red-500 text-white py-3 rounded-lg font-medium"
//               onClick={handleApplyFilters}
//             >
//               Apply Filters
//             </button>
//           </div>
//         </div>
//       </div> 

//       {/* Desktop Layout */}
//       <div className="hidden md:block bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-30 overflow-x-full">
//         <div className="flex justify-between items-center mb-6">
//           <h3 className="text-xl font-bold text-gray-800">Filters</h3>
//           <button
//             className="text-red-500 text-sm font-medium hover:underline"
//             onClick={handleResetAll}
//           >
//             Reset All
//           </button>
//         </div>

//         {/* Bus Types Filter */}
//         <div className="mb-8">
//           <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Bus Types</h4>
//           <div className="space-y-3">
//             {busTypes.map(type => (
//               <label key={type.id} className="flex items-center justify-between cursor-pointer">
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={selectedBusTypes.includes(type.name)}
//                     onChange={() => toggleBusType(type.name)}
//                     className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
//                   />
//                   <span className="ml-3 text-gray-700">{type.name}</span>
//                 </div>
//                 <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
//                   {type.count || 0}
//                 </span>
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Boarding Time Filter */}
//         <div className="mb-8">
//           <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Boarding Time</h4>
//           <div className="grid grid-cols-2 gap-3">
//             {[
//               { label: 'Early Morning', time: '12AM - 6AM' },
//               { label: 'Morning', time: '6AM - 12PM' },
//               { label: 'Afternoon', time: '12PM - 6PM' },
//               { label: 'Night', time: '6PM - 12AM' }
//             ].map((slot, index) => (
//               <button
//                 key={index}
//                 className={`border rounded-lg p-2 text-center hover:border-red-400 transition-colors ${selectedBusTypes.includes(slot.label) ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
//               >
//                 <div className="text-sm font-medium">{slot.label}</div>
//                 <div className="text-xs text-gray-500">{slot.time}</div>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Departure Time Filter */}
//         <div className="mb-8">
//           <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Departure Time</h4>
//           <div className="grid grid-cols-2 gap-3">
//             {[
//               { label: 'Early Morning', time: '12AM - 6AM' },
//               { label: 'Morning', time: '6AM - 12PM' },
//               { label: 'Afternoon', time: '12PM - 6PM' },
//               { label: 'Night', time: '6PM - 12AM' }
//             ].map((slot, index) => (
//               <button
//                 key={index}
//                 className={`border rounded-lg p-2 text-center hover:border-red-400 transition-colors ${selectedBusTypes.includes(slot.label) ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
//               >
//                 <div className="text-sm font-medium">{slot.label}</div>
//                 <div className="text-xs text-gray-500">{slot.time}</div>
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="mb-8">
//           <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Cancellation Policy</h4>
//           <div className="space-y-3">
//             {[
//               { label: 'Free Cancellation', value: 'free' },
//               { label: 'Moderate Cancellation', value: 'moderate' },
//               { label: 'Strict Cancellation', value: 'strict' }
//             ].map((policy) => (
//               <label key={policy.value} className="flex items-center cursor-pointer">
//                 <input
//                   type="checkbox"
//                   className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
//                 />
//                 <span className="ml-3 text-gray-700">{policy.label}</span>
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Boarding Points Filter */}
//         {effectiveBoardingPoints.length > 0 && (
//           <div className="mb-8">
//             <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Boarding Points</h4>
//             <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
//               {effectiveBoardingPoints.map((point) => (
//                 <label key={point.id} className="flex items-center cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={selectedBoardingPoints.includes(point.name)}
//                     onChange={() => toggleBoardingPoint(point.name)}
//                     className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
//                   />
//                   <div className="ml-3">
//                     <div className="text-gray-700">{point.name}</div>
//                     <div className="text-xs text-gray-500">{point.time || '30 mins before departure'}</div>
//                   </div>
//                 </label>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Dropping Points Filter */}
//         {effectiveDroppingPoints.length > 0 && (
//           <div className="mb-8">
//             <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Dropping Points</h4>
//             <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
//               {effectiveDroppingPoints.map((point) => (
//                 <label key={point.id} className="flex items-center cursor-pointer">
//                   <input
//                     type="checkbox"
//                     checked={selectedDroppingPoints.includes(point.name)}
//                     onChange={() => toggleDroppingPoint(point.name)}
//                     className="h-4 w-4 text-red-500 rounded border-gray-300 focus:ring-red-500"
//                   />
//                   <div className="ml-3">
//                     <div className="text-gray-700">{point.name}</div>
//                     <div className="text-xs text-gray-500">{point.time || 'Estimated arrival time'}</div>
//                   </div>
//                 </label>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default Filters;