import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import logo from "./logo.png";

function HotelLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      if (res.data.user.role !== "hotel") {
        return alert("Not a hotel partner account.");
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/hotel");

    } catch (err) {
      alert(err.response?.data?.message || err.response?.data || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center font-sans p-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white">
        <div className="text-center mb-8">
          <img src={logo} alt="ResQMeal" className="h-14 w-auto mx-auto mb-4 drop-shadow" />
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Partner Login</h2>
          <p className="text-gray-500 mt-2">Manage your restaurant & feed the community.</p>
        </div>

        <form onSubmit={login} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Partner Email</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white outline-none transition-colors placeholder-gray-400"
              placeholder="hotel@example.com"
              onChange={e => setEmail(e.target.value)} 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:bg-white outline-none transition-colors placeholder-gray-400"
              placeholder="••••••••"
              onChange={e => setPassword(e.target.value)} 
            />
          </div>

          <button type="submit" className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-orange-200 hover:shadow-lg transform active:scale-[0.98]">
            Access Dashboard
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-gray-600">
            Want to partner with us?{" "}
            <Link to="/hotel-register" className="text-orange-600 font-bold hover:underline">
              Register Here
            </Link>
          </p>
          <div className="mt-4">
            <Link to="/" className="text-gray-400 text-sm hover:text-gray-600">&larr; Back to Platform Directory</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelLogin;