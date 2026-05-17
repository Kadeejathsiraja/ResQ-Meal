import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import logo from "./logo.png";
import NotificationsPopup from "./NotificationsPopup";

function UserOrders() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/orders/user/${user._id}`);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <nav className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <Link to="/food" className="flex items-center gap-2">
          <img src={logo} alt="ResQMeal Logo" className="h-8 w-auto" />
          <span className="text-2xl font-bold text-orange-600">ResQMeal</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/food" className="text-sm font-bold text-gray-600 hover:text-orange-600">Browse Food</Link>
          <NotificationsPopup user={user} />
          <button 
            onClick={logout}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors cursor-pointer text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-6 mt-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">My Past Orders</h2>
          <p className="text-gray-500">Track and view your food rescue history.</p>
        </div>

        <div className="space-y-6">
          {orders.length === 0 ? (
             <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
                <span className="text-5xl">📦</span>
                <h3 className="mt-4 text-xl font-bold text-gray-800">No orders yet</h3>
             </div>
          ) : (
             orders.map((order) => (
                <div key={order._id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                   <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                      <div>
                        <span className="text-sm text-gray-400 block">Order ID</span>
                         <span className="font-mono text-gray-800 font-bold tracking-wider">#{order._id.slice(-6).toUpperCase()}</span>
                      </div>
                      <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-sm ${
                        order.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 
                        order.status.includes('Pending') ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                         {order.status}
                      </span>
                   </div>

                   <div className="space-y-3 mb-6">
                      {order.items.map((item, idx) => (
                         <div key={idx} className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                               <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg overflow-hidden">
                                 {item.food && item.food.image ? <img src={item.food.image} className="w-full h-full object-cover"/> : "🍔"}
                               </div>
                               <div>
                                  <h4 className="font-bold text-gray-900">{item.food ? item.food.name : "Unknown Item"}</h4>
                                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                               </div>
                            </div>
                            <span className="font-bold text-gray-800">₹{item.food ? item.food.discountedPrice * item.quantity : 0}</span>
                         </div>
                      ))}
                   </div>

                   <div className="flex justify-between items-center pt-4 border-t border-dashed border-gray-200">
                      <span className="text-gray-500">Total Paid</span>
                      <span className="text-2xl font-black text-orange-600">₹{order.totalAmount}</span>
                   </div>
                </div>
             ))
          )}
        </div>
      </div>
    </div>
  );
}

export default UserOrders;
