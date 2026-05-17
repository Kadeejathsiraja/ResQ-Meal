import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import logo from "./logo.png";

function HotelRegister() {
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        place,
        email,
        password,
        role: "hotel"
      });

      alert("Registration successful! Please wait for Admin approval.");
      navigate("/hotel-login");

    } catch (err) {
      alert(err.response?.data?.message || err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center font-sans p-6 relative overflow-hidden">
      
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white relative z-10">
        <div className="text-center mb-8">
          <img src={logo} alt="ResQMeal" className="h-14 w-auto mx-auto mb-4 drop-shadow" />
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Partner Application</h2>
          <p className="text-gray-500 mt-2">Register your restaurant & start listing food.</p>
        </div>

        <form onSubmit={register} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant/Hotel Name</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white outline-none transition-colors"
              placeholder="Example Kitchen"
              onChange={e => setName(e.target.value)} 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Email</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white outline-none transition-colors"
              placeholder="contact@restaurant.com"
              onChange={e => setEmail(e.target.value)} 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Place / Area</label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white outline-none transition-colors"
              placeholder="e.g. Dhanmondi, Dhaka"
              onChange={e => setPlace(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white outline-none transition-colors"
              placeholder="••••••••"
              onChange={e => setPassword(e.target.value)} 
            />
          </div>

          <button type="submit" className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-orange-200 hover:shadow-lg transform active:scale-[0.98] mt-4">
            Submit Application
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-gray-600">
            Already verified?{" "}
            <Link to="/hotel-login" className="text-orange-600 font-bold hover:underline">
              Partner Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default HotelRegister;