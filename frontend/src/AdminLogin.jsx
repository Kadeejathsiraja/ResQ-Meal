import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import logo from "./logo.png";

function AdminLogin() {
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

      if (res.data.user.role !== "admin") {
        return alert("Not an admin account. Access Denied.");
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/admin");

    } catch (err) {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center font-sans p-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
        <div className="text-center mb-8">
          <img src={logo} alt="ResQMeal" className="h-14 w-auto mx-auto mb-4 drop-shadow" />
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Admin Portal</h2>
          <p className="text-gray-400 mt-2">Secure access for platform oversight.</p>
        </div>

        <form onSubmit={login} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Administrator Email</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white outline-none transition-colors placeholder-gray-600"
              placeholder="admin@system.com"
              onChange={e => setEmail(e.target.value)} 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Access Passphrase</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white outline-none transition-colors placeholder-gray-600"
              placeholder="••••••••"
              onChange={e => setPassword(e.target.value)} 
            />
          </div>

          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/30 transform active:scale-[0.98]">
            Authenticate
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-700 pt-6">
          <Link to="/" className="text-gray-500 text-sm hover:text-gray-300 transition-colors">&larr; Return to Application</Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;