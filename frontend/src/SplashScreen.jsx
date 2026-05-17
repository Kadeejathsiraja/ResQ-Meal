import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./logo.png";

export default function SplashScreen() {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 1800);
    const navTimer = setTimeout(() => navigate("/roles", { replace: true }), 2500);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-700 via-emerald-600 to-green-500 transition-opacity duration-700 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="text-center text-white animate-[fadeIn_700ms_ease-out]">
        <img src={logo} alt="ResQMeal Logo" className="h-28 w-auto mx-auto drop-shadow-2xl" />
        <h1 className="mt-4 text-4xl md:text-5xl font-black tracking-tight">ResQMeal</h1>
        <p className="mt-2 text-sm md:text-base text-emerald-100">Rescue food. Reduce waste. Feed smart.</p>
      </div>
    </div>
  );
}
