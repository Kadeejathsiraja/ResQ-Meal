import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import logo from "./logo.png";
import NotificationsPopup from "./NotificationsPopup";

function UserDashboard() {
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/hotels");
      // Only show approved hotels
      setHotels(res.data.filter(h => h.approved));
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const filteredHotels = hotels.filter(h => h.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <nav className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <Link to="/food" className="flex items-center gap-2">
          <img src={logo} alt="ResQMeal Logo" className="h-8 w-auto" />
          <span className="text-2xl font-bold text-orange-600">ResQMeal</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/user-orders" className="text-sm font-bold text-gray-600 hover:text-orange-600">Past Orders</Link>
          <NotificationsPopup user={user} />
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-orange-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </Link>
          <button 
            onClick={logout}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors cursor-pointer text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6 mt-4">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Partner Restaurants</h2>
            <p className="text-gray-500 mt-1">Select a restaurant to view their rescued meals.</p>
          </div>
          <div className="relative flex-1 sm:w-80 w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-400">🔍</span>
            </div>
            <input
              type="text"
              placeholder="Search restaurant..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors outline-none"
            />
          </div>
        </div>

        {/* Hotel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHotels.map((hotel) => (
            <div
              key={hotel._id}
              onClick={() => navigate(`/food/${hotel._id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
            >
              <div className="h-32 bg-gradient-to-r from-orange-400 to-amber-500 flex items-center justify-center p-6 text-center">
                <span className="text-5xl drop-shadow-md">🏪</span>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-2xl text-gray-900 mb-2">{hotel.name}</h3>
                <p className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                  <span>📍 {hotel.place || "Location not provided"}</span>
                </p>
                <div className="mt-auto flex justify-between items-center text-orange-600 font-bold group-hover:underline">
                  View Menu &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm mt-8">
            <span className="text-4xl">🏪</span>
            <h3 className="mt-4 text-xl font-bold text-gray-800">No Restaurants Found</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;
