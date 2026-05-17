import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import SplashScreen from "./SplashScreen";
import UserLogin from "./UserLogin";
import HotelLogin from "./HotelLogin";
import AdminLogin from "./AdminLogin";
import UserSignup from "./UserSignup";
import HotelRegister from "./HotelRegister";

import UserDashboard from "./UserDashboard";
import FoodList from "./FoodList";
import UserOrders from "./UserOrders";
import Admin from "./Admin";
import Hotel from "./Hotel";
import Cart from "./Cart";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<SplashScreen />} />
        <Route path="/roles" element={<Home />} />

        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/hotel-login" element={<HotelLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/user-signup" element={<UserSignup />} />
        <Route path="/hotel-register" element={<HotelRegister />} />

        {/* User Food Flow */}
        <Route path="/food" element={<ProtectedRoute allowedRoles={["user"]}><UserDashboard /></ProtectedRoute>} />
        <Route path="/food/:hotelId" element={<ProtectedRoute allowedRoles={["user"]}><FoodList /></ProtectedRoute>} />
        <Route path="/user-orders" element={<ProtectedRoute allowedRoles={["user"]}><UserOrders /></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><Admin /></ProtectedRoute>} />
        <Route path="/hotel" element={<ProtectedRoute allowedRoles={["hotel"]}><Hotel /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute allowedRoles={["user"]}><Cart /></ProtectedRoute>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;