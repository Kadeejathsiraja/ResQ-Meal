import { useEffect, useState } from "react";
import axios from "axios";
import NotificationsPopup from "./NotificationsPopup";
import logo from "./logo.png";

function Hotel() {
  const [orders, setOrders] = useState([]);
  const [myFoods, setMyFoods] = useState([]);
  const [activeTab, setActiveTab] = useState("orders"); // orders | menu
  
  // Add food form state
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountedPrice, setDiscountedPrice] = useState("");

  useEffect(() => {
    fetchOrders();
    fetchMyFoods();
    const interval = setInterval(() => {
      fetchOrders();
      fetchMyFoods();
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      const user = JSON.parse(localStorage.getItem("user"));
      const myId = user?._id;
      const filtered = (res.data || []).filter((order) =>
        (order.items || []).some((it) => it.food?.hotel && it.food.hotel.toString() === myId)
      );
      setOrders(filtered);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMyFoods = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/food");
      const user = JSON.parse(localStorage.getItem("user"));
      // Filter the global food list by this hotel's ID to show "My Menu"
      const filtered = res.data.filter(f => f.hotel && f.hotel._id === user?._id);
      setMyFoods(filtered);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.post(`http://localhost:5000/api/orders/status/${id}`, { status });
      alert("Status updated");
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddFood = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    
    const formData = new FormData();
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    formData.append("name", name);
    formData.append("quantity", String(qty));
    formData.append("originalPrice", originalPrice);
    formData.append("discountedPrice", discountedPrice);
    if (imageFile) {
      formData.append("imageFile", imageFile);
    }

    try {
      await axios.post("http://localhost:5000/api/food/add", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Food added successfully!");
      setName("");
      setImageFile(null);
      setQuantity("");
      setOriginalPrice("");
      setDiscountedPrice("");
      setActiveTab("menu");
      fetchMyFoods();
    } catch (err) {
      console.error(err);
      alert("Error adding food");
    }
  };

  const deleteFood = async (id) => {
    if (!window.confirm("Delete this food item?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/food/${id}`);
      fetchMyFoods();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Could not delete");
    }
  };

  const updateFoodQuantity = async (id, nextQty) => {
    try {
      const quantity = Math.max(0, Number(nextQty || 0));
      await axios.patch(`http://localhost:5000/api/food/${id}`, { quantity });
      fetchMyFoods();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Could not update quantity");
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const user = JSON.parse(localStorage.getItem("user"));
  const myId = user?._id;

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const todaysOrders = orders.filter((o) => new Date(o.createdAt) >= startOfToday);
  const todaysSales = todaysOrders.reduce((sum, order) => {
    if (!["Confirmed", "Ready for Pickup", "Completed"].includes(order.status)) return sum;
    const lineTotal = (order.items || []).reduce((acc, item) => {
      if (item.food?.hotel?.toString?.() !== myId) return acc;
      const price = Number(item.food?.discountedPrice || 0);
      const qty = Number(item.quantity || 0);
      return acc + price * qty;
    }, 0);
    return sum + lineTotal;
  }, 0);

  const foodLeft = myFoods.reduce((sum, f) => sum + Number(f.quantity || 0), 0);
  const pendingPrepCount = orders.filter((o) => o.status === "Confirmed").length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={logo} alt="ResQMeal Logo" className="h-8 w-auto" />
          <h1 className="text-2xl font-bold text-orange-600">
            {user?.name || "ResQMeal"} <span className="text-gray-500 text-sm font-normal">({user?.place || "Location"})</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <NotificationsPopup user={user} />
          <button 
            onClick={logout}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors cursor-pointer text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6 mt-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Today’s Sales</p>
            <p className="mt-2 text-3xl font-black text-orange-600">₹{Math.round(todaysSales)}</p>
            <p className="mt-1 text-sm text-gray-500">{todaysOrders.length} orders today</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Food Left</p>
            <p className="mt-2 text-3xl font-black text-gray-900">{foodLeft}</p>
            <p className="mt-1 text-sm text-gray-500">Total servings across menu</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Needs Preparation</p>
            <p className="mt-2 text-3xl font-black text-gray-900">{pendingPrepCount}</p>
            <p className="mt-1 text-sm text-gray-500">Confirmed orders to process</p>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex space-x-2 mb-8 border-b border-gray-200">
          <button 
            className={`px-6 py-3 font-medium text-sm transition-colors cursor-pointer ${activeTab === 'orders' ? 'border-b-2 border-orange-500 text-orange-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('orders')}
          >
            Incoming Orders
          </button>
          <button 
            className={`px-6 py-3 font-medium text-sm transition-colors cursor-pointer ${activeTab === 'menu' ? 'border-b-2 border-orange-500 text-orange-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('menu')}
          >
            My Menu
          </button>
          <button 
            className={`px-6 py-3 font-medium text-sm transition-colors cursor-pointer ${activeTab === 'add' ? 'border-b-2 border-orange-500 text-orange-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('add')}
          >
            + Add New Food
          </button>
        </div>

        {/* Tab Content: Orders */}
        {activeTab === "orders" && (
          <div>
            <h2 className="text-xl font-bold mb-6 text-gray-800">Order Management</h2>
            {orders.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500">No orders yet.</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {orders.map((order) => (
                  <div key={order._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col transition-shadow hover:shadow-md">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Customer</p>
                        <p className="font-semibold text-lg">{order.user?.name || "Unknown"}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium 
                        ${order.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' : 
                          order.status === 'Ready for Pickup' ? 'bg-orange-100 text-orange-700' : 
                          order.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="flex-1 bg-gray-50 rounded-lg p-4 mb-4 border border-gray-100">
                      <p className="text-sm font-medium text-gray-700 mb-2">Order Items:</p>
                      <ul className="space-y-2">
                        {order.items.map((item, index) => (
                          <li key={index} className="flex justify-between text-sm">
                            <span className="text-gray-800">{item.food?.name}</span>
                            <span className="text-gray-600 font-medium">x{item.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex justify-end gap-2 mt-auto">
                      {order.status === "Confirmed" && (
                        <button 
                          className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer w-full"
                          onClick={() => updateStatus(order._id, "Ready for Pickup")}
                        >
                          Mark as Ready
                        </button>
                      )}
                      {order.status === "Ready for Pickup" && (
                        <button 
                          className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer w-full"
                          onClick={() => updateStatus(order._id, "Completed")}
                        >
                          Mark as Completed
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content: My Menu */}
        {activeTab === "menu" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">My Listed Foods</h2>
              <button 
                onClick={() => setActiveTab('add')}
                className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium hover:bg-orange-200 transition-colors cursor-pointer"
              >
                Add New
              </button>
            </div>
            
            {myFoods.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-gray-400">🍽️</span>
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-1">No foods listed yet</h3>
                <p className="text-gray-500 mb-4">Start adding your leftover food to reduce waste!</p>
                <button 
                  onClick={() => setActiveTab('add')}
                  className="px-5 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors cursor-pointer"
                >
                  Add First Item
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {myFoods.map((food) => (
                  <div key={food._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden bg-gray-100 relative">
                      {food.image ? (
                        <img src={food.image} alt={food.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                      ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                      )}
                      
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                        {food.quantity} left
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">{food.name}</h3>
                      <div className="flex items-center gap-2 mt-auto pt-3">
                        <span className="text-lg font-bold text-orange-600">₹{food.discountedPrice}</span>
                        <span className="text-sm text-gray-400 line-through">₹{food.originalPrice}</span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <input
                          type="number"
                          min="0"
                          defaultValue={food.quantity}
                          onBlur={(e) => updateFoodQuantity(food._id, e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => deleteFood(food._id)}
                          className="px-3 py-2 rounded-lg text-sm font-semibold bg-red-50 text-red-700 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content: Add Food */}
        {activeTab === "add" && (
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">List New Food Item</h2>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <form onSubmit={handleAddFood} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
                    placeholder="e.g. Veg Biryani, Chicken Curry..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Original Price (₹)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
                      placeholder="Actual price"
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Discounted Price (₹)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
                      placeholder="Selling price"
                      value={discountedPrice}
                      onChange={(e) => setDiscountedPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity Available</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
                    placeholder="Number of servings"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Food Image</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors relative">
                    <div className="space-y-1 text-center">
                      <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <div className="flex text-sm text-gray-600 justify-center">
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-orange-600 hover:text-orange-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-orange-500 px-2 py-1">
                          <span>Upload a file</span>
                          <input 
                            type="file" 
                            className="sr-only" 
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files[0])}
                          />
                        </label>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                      {imageFile && <p className="text-sm font-semibold text-green-600 mt-2">Selected: {imageFile.name}</p>}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors cursor-pointer"
                  >
                    🚀 Publish Food
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Hotel;