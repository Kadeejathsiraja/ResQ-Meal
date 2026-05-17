import { useNavigate } from "react-router-dom";
import logo from "./logo.png";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 flex flex-col items-center justify-center font-sans text-gray-800 p-6">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-12">
          <img src={logo} alt="ResQMeal" className="h-24 w-auto mx-auto mb-4 drop-shadow-lg" />
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">Choose Your Role</h1>
          <p className="mt-2 text-gray-600">Premium food rescue platform for users, hotels, and admins.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => navigate("/user-login")}
            className="text-left bg-white rounded-2xl border border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-7"
          >
            <div className="text-4xl">😋</div>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">User</h2>
            <p className="mt-2 text-sm text-gray-600">Browse rescued food, place orders, and track pickups.</p>
          </button>

          <button
            onClick={() => navigate("/hotel-login")}
            className="text-left bg-white rounded-2xl border border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-7"
          >
            <div className="text-4xl">🏨</div>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">Hotel Owner</h2>
            <p className="mt-2 text-sm text-gray-600">List food, manage inventory, and process incoming orders.</p>
          </button>

          <button
            onClick={() => navigate("/admin")}
            className="text-left bg-white rounded-2xl border border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-7"
          >
            <div className="text-4xl">🛡️</div>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">Admin</h2>
            <p className="mt-2 text-sm text-gray-600">Approve hotels, verify payments, and monitor system activity.</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;