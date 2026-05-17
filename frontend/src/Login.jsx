import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      // Save user in localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login successful");

      // 🔥 Role-based navigation
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else if (res.data.user.role === "hotel") {
        navigate("/hotel");
      } else {
        navigate("/food");
      }

    } catch (err) {
      alert(err.response?.data || "Login failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={login}>Login</button>
      <br /><br />
      <br /><br />

      <button onClick={() => navigate("/hotel-register")}>
       Register your hotel
      </button>

      
    </div>
  );
}

export default Login;