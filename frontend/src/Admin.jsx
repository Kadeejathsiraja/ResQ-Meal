import { useEffect, useState } from "react";
import axios from "axios";
import NotificationsPopup from "./NotificationsPopup";
import logo from "./logo.png";

function Admin() {
  const [hotels, setHotels] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [foods, setFoods] = useState([]);
  const [activeTab, setActiveTab] = useState("hotels"); // hotels | orders | users
  const user = JSON.parse(localStorage.getItem("user"));
  const [proofPreview, setProofPreview] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [hotelFoodSearch, setHotelFoodSearch] = useState("");
  const [hotelFoodStockOnly, setHotelFoodStockOnly] = useState(false);
  const [qtyDraft, setQtyDraft] = useState({});

  useEffect(() => {
    fetchHotels();
    fetchOrders();
    fetchUsers();
    fetchFoods();
  }, []);

  const fetchHotels = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/hotels");
      setHotels(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFoods = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/food");
      setFoods(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const approveHotel = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/auth/approve-hotel/${id}`);
      fetchHotels();
    } catch (err) {
      console.error(err);
    }
  };

  const rejectHotel = async (id) => {
    if(!window.confirm("Are you sure you want to reject this hotel?")) return;
    try {
      await axios.post(`http://localhost:5000/api/auth/reject-hotel/${id}`);
      fetchHotels();
    } catch (err) {
      console.error(err);
    }
  };

  const approveOrder = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/orders/status/${id}`, {
        status: "Confirmed"
      });
      alert("Payment Approved & Order Confirmed");
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Error approving payment");
    }
  };

  const openHotelFoodsModal = (hotel) => {
    setSelectedHotel(hotel);
    setHotelFoodSearch("");
    setHotelFoodStockOnly(false);
    const initialDraft = {};
    foods
      .filter((f) => f.hotel?._id === hotel._id)
      .forEach((f) => {
        initialDraft[f._id] = String(f.quantity ?? 0);
      });
    setQtyDraft(initialDraft);
  };

  const updateFoodQuantity = async (foodId) => {
    try {
      const quantity = Math.max(0, parseInt(qtyDraft[foodId], 10) || 0);
      await axios.patch(`http://localhost:5000/api/food/${foodId}/quantity`, { quantity });
      await fetchFoods();
      await fetchOrders();
      alert("Quantity updated");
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

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const pendingHotelCount = hotels.filter((h) => !h.approved).length;
  const pendingPaymentCount = orders.filter((o) => o.status === "Pending Payment Approval").length;
  const confirmedTodayCount = orders.filter(
    (o) =>
      ["Confirmed", "Ready for Pickup", "Completed"].includes(o.status) &&
      new Date(o.updatedAt || o.createdAt) >= startOfToday
  ).length;
  const revenueToday = orders.reduce((sum, o) => {
    if (new Date(o.createdAt) < startOfToday) return sum;
    if (!["Confirmed", "Ready for Pickup", "Completed"].includes(o.status)) return sum;
    return sum + Number(o.totalAmount || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Admin Navbar */}
      <nav className="bg-indigo-700 text-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={logo} alt="ResQMeal Logo" className="h-8 w-auto" />
          <h1 className="text-2xl font-bold flex items-center gap-2">
            ResQMeal <span className="text-indigo-200 text-sm font-normal">Admin Panel</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <NotificationsPopup user={user} />
          <button 
            onClick={logout}
            className="px-4 py-2 bg-indigo-800 hover:bg-indigo-900 rounded-md transition-colors cursor-pointer text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6 mt-4">
        {/* Admin Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pending Hotels</p>
            <p className="mt-2 text-3xl font-black text-gray-900">{pendingHotelCount}</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Payments to Verify</p>
            <p className="mt-2 text-3xl font-black text-indigo-700">{pendingPaymentCount}</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Confirmed Today</p>
            <p className="mt-2 text-3xl font-black text-gray-900">{confirmedTodayCount}</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Revenue Today</p>
            <p className="mt-2 text-3xl font-black text-indigo-700">₹{Math.round(revenueToday)}</p>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-gray-200 mb-8 bg-white p-2 rounded-t-xl shadow-sm">
          <button 
            className={`flex-1 py-3 px-4 font-semibold text-sm transition-all rounded-lg cursor-pointer ${activeTab === 'hotels' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('hotels')}
          >
            Hotel Management
          </button>
          <button 
            className={`flex-1 py-3 px-4 font-semibold text-sm transition-all rounded-lg cursor-pointer ${activeTab === 'orders' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders & Payments
          </button>
          <button 
            className={`flex-1 py-3 px-4 font-semibold text-sm transition-all rounded-lg cursor-pointer ${activeTab === 'users' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('users')}
          >
            Registered Users
          </button>
        </div>

        {/* ---------------- HOTELS TAB ---------------- */}
        {activeTab === "hotels" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Hotel Partners & Requests</h2>
              <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full">
                Total: {hotels.length}
              </span>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {hotels.map((hotel) => (
                <div key={hotel._id} className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden flex flex-col">
                  <div className={`h-2 ${hotel.approved ? 'bg-green-500' : 'bg-yellow-400'}`}></div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-lg text-gray-900 truncate">{hotel.name}</h3>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-sm ${hotel.approved ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-yellow-100 text-yellow-800 border border-yellow-200'}`}>
                        {hotel.approved ? "Approved Partner" : "Pending Review"}
                      </span>
                    </div>
                    
                    <div className="text-sm text-gray-600 mb-6 space-y-2 flex-1">
                      <p className="flex items-center gap-2">
                        <span>📧</span> <span className="truncate">{hotel.email}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span>📅</span> <span>Joined {new Date(hotel.createdAt || Date.now()).toLocaleDateString()}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span>📍</span> <span>{hotel.place || "Location not provided"}</span>
                      </p>
                      <div className="pt-2">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Listed Foods</p>
                        {foods.filter((f) => f.hotel?._id === hotel._id).length === 0 ? (
                          <p className="text-xs text-gray-400">No foods listed yet.</p>
                        ) : (
                          <ul className="space-y-1">
                            {foods
                              .filter((f) => f.hotel?._id === hotel._id)
                              .slice(0, 4)
                              .map((f) => (
                                <li key={f._id} className="text-xs flex justify-between gap-2">
                                  <span className="truncate text-gray-700">{f.name}</span>
                                  <span className="font-semibold text-gray-500">{f.quantity} left</span>
                                </li>
                              ))}
                            {foods.filter((f) => f.hotel?._id === hotel._id).length > 4 && (
                              <li className="text-xs text-gray-400">
                                +{foods.filter((f) => f.hotel?._id === hotel._id).length - 4} more items
                              </li>
                            )}
                          </ul>
                        )}
                      </div>
                    </div>

                    {!hotel.approved && (
                      <div className="flex gap-2 mt-auto border-t border-gray-100 pt-4">
                        <button 
                          onClick={() => rejectHotel(hotel._id)}
                          className="flex-1 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                        >
                          Reject
                        </button>
                        <button 
                          onClick={() => approveHotel(hotel._id)}
                          className="flex-1 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm cursor-pointer"
                        >
                          Approve
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => openHotelFoodsModal(hotel)}
                      className="mt-3 w-full py-2 text-sm font-semibold rounded-lg border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer"
                    >
                      View All Foods
                    </button>
                  </div>
                </div>
              ))}
              {hotels.length === 0 && (
                <div className="col-span-full text-center py-12 bg-white rounded-xl border border-gray-100">
                  <p className="text-gray-500">No hotels registered yet.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ---------------- ORDERS TAB ---------------- */}
        {activeTab === "orders" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Order Verification</h2>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                  {/* Left Side: Order Info */}
                  <div className="p-6 md:w-2/3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-lg font-bold text-gray-900">
                          Order from {order.user?.name || "Unknown"}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold 
                          ${order.status === 'Pending Payment Approval' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' : 
                          order.status === 'Confirmed' ? 'bg-blue-100 text-blue-700 border border-blue-200' : 
                          order.status === 'Completed' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-gray-100 text-gray-700'}`}>
                          {order.status}
                        </span>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3 mb-4 border border-gray-100">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Order Items ({order.items.length})</p>
                        <ul className="space-y-1">
                          {order.items.map((item, index) => (
                            <li key={index} className="text-sm flex gap-2">
                              <span className="w-6 text-center text-gray-400 font-mono">{item.quantity}x</span>
                              <span className="font-medium text-gray-800">{item.food?.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <p className="font-bold text-lg text-gray-900">Total: <span className="text-orange-600">₹{order.totalAmount || "N/A"}</span></p>
                  </div>

                  {/* Right Side: Payment Proof */}
                  <div className="bg-gray-50 md:w-1/3 p-6 border-t md:border-t-0 md:border-l border-gray-100 flex flex-col justify-center items-center">
                    <p className="text-sm font-semibold text-gray-600 mb-3 text-center">Payment Proof</p>
                    {order.paymentProof ? (
                      <div className="mb-4 text-center">
                        {String(order.paymentProof).startsWith("data:image") ? (
                          <div className="w-full">
                            <div className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                              <img
                                src={order.paymentProof}
                                alt="Payment proof"
                                className="w-full max-h-64 object-contain"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => setProofPreview(order.paymentProof)}
                              className="mt-3 inline-block px-4 py-2 border-2 border-indigo-200 text-indigo-700 bg-white hover:bg-indigo-50 font-medium rounded-lg text-sm transition-colors cursor-pointer shadow-sm"
                            >
                              Open Full Size 🔎
                            </button>
                          </div>
                        ) : (
                          <div className="w-full space-y-2">
                            <img
                              src={order.paymentProof}
                              alt="Payment proof"
                              className="w-full max-h-64 object-contain rounded-xl border border-gray-200 bg-white shadow-sm"
                            />
                            <button
                              type="button"
                              onClick={() => setProofPreview(order.paymentProof)}
                              className="inline-block px-4 py-2 border-2 border-indigo-200 text-indigo-700 bg-white hover:bg-indigo-50 font-medium rounded-lg text-sm transition-colors cursor-pointer shadow-sm"
                            >
                              Open Full Size 🔎
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-400 italic mb-4">No proof provided</p>
                    )}

                    {order.status === "Pending Payment Approval" && (
                      <button 
                        onClick={() => approveOrder(order._id)}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md transition-all cursor-pointer transform hover:scale-[1.02]"
                      >
                        ✅ Verify & Approve
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {orders.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                  <p className="text-gray-500">No orders placed yet.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ---------------- USERS TAB ---------------- */}
        {activeTab === "users" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Consumer Overview</h2>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map(user => (
                    <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                        No standard users registered yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {proofPreview && (
        <div
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setProofPreview("")}
        >
          <div
            className="max-w-5xl w-full bg-white rounded-2xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-3">
              <button
                type="button"
                onClick={() => setProofPreview("")}
                className="px-3 py-1 text-sm font-semibold text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
            </div>
            <img src={proofPreview} alt="Payment proof full size" className="w-full max-h-[80vh] object-contain rounded-xl" />
          </div>
        </div>
      )}

      {selectedHotel && (
        <div
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedHotel(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{selectedHotel.name} - Foods</h3>
                <p className="text-sm text-gray-500">{selectedHotel.place || "Location not provided"}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotel(null)}
                className="px-3 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
            </div>

            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Search food..."
                value={hotelFoodSearch}
                onChange={(e) => setHotelFoodSearch(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={hotelFoodStockOnly}
                  onChange={(e) => setHotelFoodStockOnly(e.target.checked)}
                />
                In stock only
              </label>
            </div>

            <div className="p-5 overflow-y-auto max-h-[60vh]">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {foods
                  .filter((f) => f.hotel?._id === selectedHotel._id)
                  .filter((f) => f.name.toLowerCase().includes(hotelFoodSearch.toLowerCase()))
                  .filter((f) => (hotelFoodStockOnly ? f.quantity > 0 : true))
                  .map((food) => (
                    <div key={food._id} className="rounded-xl border border-gray-200 bg-gray-50 overflow-hidden">
                      <div className="h-36 bg-white">
                        {food.image ? (
                          <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="h-full flex items-center justify-center text-gray-400">No image</div>
                        )}
                      </div>
                      <div className="p-3">
                        <h4 className="font-bold text-gray-900">{food.name}</h4>
                        <p className="text-sm text-gray-600">₹{food.discountedPrice} <span className="line-through text-gray-400">₹{food.originalPrice}</span></p>
                        <div className="mt-3 flex gap-2">
                          <input
                            type="number"
                            min="0"
                            value={qtyDraft[food._id] ?? ""}
                            onChange={(e) => setQtyDraft((prev) => ({ ...prev, [food._id]: e.target.value }))}
                            className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          />
                          <button
                            type="button"
                            onClick={() => updateFoodQuantity(food._id)}
                            className="px-3 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                          >
                            Update
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;