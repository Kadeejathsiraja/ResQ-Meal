import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import logo from "./logo.png";
import NotificationsPopup from "./NotificationsPopup";

function FoodList() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const { hotelId } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/food");
      let allFoods = res.data;
      if (hotelId) {
        allFoods = allFoods.filter(f => f.hotel && f.hotel._id === hotelId);
      }
      setFoods(allFoods);
    } catch (err) {
      console.error(err);
    }
  };

  const getCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  const [cartCount, setCartCount] = useState(getCartCount());

  const addToCart = (food) => {
    if (food.quantity === 0) {
      alert("Item is sold out!");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find(item => item._id === food._id);

    const currentCartQuantity = existingItem ? existingItem.quantity : 0;
    if (currentCartQuantity >= food.quantity) {
      alert("Cannot add more. Stock limit reached for this item!");
      return;
    }

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...food, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    setCartCount(getCartCount());
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(search.toLowerCase()) || 
                          (food.hotel?.name && food.hotel.name.toLowerCase().includes(search.toLowerCase()));
    const matchesMin = minPrice === "" || Number(food.discountedPrice) >= Number(minPrice);
    const matchesMax = maxPrice === "" || Number(food.discountedPrice) <= Number(maxPrice);
    if (filter === "available") {
      return matchesSearch && matchesMin && matchesMax && food.quantity > 0;
    }
    return matchesSearch && matchesMin && matchesMax;
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <Link to="/food" className="flex items-center gap-2">
          <img src={logo} alt="ResQMeal Logo" className="h-8 w-auto" />
          <span className="text-2xl font-bold text-orange-600 hidden sm:inline">ResQMeal</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/food" className="text-sm font-bold text-gray-600 hover:text-orange-600 hidden sm:block">All Partners</Link>
          <NotificationsPopup user={user} />
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-orange-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-orange-600 rounded-full">
                {cartCount}
              </span>
            )}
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
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Available Food</h2>
            <p className="text-gray-500 mt-1">Rescue excess food at amazing prices!</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
              <input
                type="text"
                placeholder="Search food menu..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors outline-none"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-gray-700 font-medium cursor-pointer"
            >
              <option value="all">All Items</option>
              <option value="available">In Stock Only</option>
            </select>
            <input
              type="number"
              min="0"
              placeholder="Min ₹"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-gray-700 w-28"
            />
            <input
              type="number"
              min="0"
              placeholder="Max ₹"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white text-gray-700 w-28"
            />
          </div>
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFoods.map((food) => {
            const isSoldOut = food.quantity === 0;
            const isLowStock = food.quantity > 0 && food.quantity <= 3;

            return (
              <div
                key={food._id}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group transition-all duration-300 hover:shadow-md ${isSoldOut ? 'opacity-75 grayscale-[50%]' : 'hover:-translate-y-1'}`}
              >
                {/* Image Section */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  {food.image ? (
                    <img 
                      src={food.image} 
                      alt={food.name} 
                      className={`w-full h-full object-cover transition-transform duration-500 ${!isSoldOut && 'group-hover:scale-110'}`} 
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <span className="text-4xl text-gray-300 mb-2">🍔</span>
                      <span className="text-sm font-medium">No Image</span>
                    </div>
                  )}

                  {/* Stock Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {isSoldOut ? (
                      <span className="bg-red-500/95 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                        Sold Out
                      </span>
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-sm text-white ${isLowStock ? 'bg-orange-500/95' : 'bg-gray-900/80'}`}>
                        {food.quantity} Left
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-xl text-gray-900 mb-1 leading-tight">{food.name}</h3>
                  
                  <div className="flex items-center gap-2 mt-4 mb-5">
                    <span className="text-2xl font-black text-orange-600">₹{food.discountedPrice}</span>
                    <span className="text-sm font-medium text-gray-400 line-through decoration-gray-300">₹{food.originalPrice}</span>
                    {food.originalPrice > food.discountedPrice && (
                      <span className="ml-auto bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-md">
                        {Math.round(((food.originalPrice - food.discountedPrice) / food.originalPrice) * 100)}% OFF
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => addToCart(food)}
                    disabled={isSoldOut}
                    className={`mt-auto w-full py-3 px-4 rounded-xl flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                      isSoldOut 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-orange-600 text-white hover:bg-orange-700 hover:shadow-orange-200/50 hover:shadow-lg active:scale-[0.98] cursor-pointer'
                    }`}
                  >
                    {isSoldOut ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredFoods.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm mt-8">
            <span className="text-4xl">🍽️</span>
            <h3 className="mt-4 text-xl font-bold text-gray-800">No Food Found</h3>
            <p className="mt-2 text-gray-500">Looks like this partner hasn't listed any items or they're filtered out.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FoodList;