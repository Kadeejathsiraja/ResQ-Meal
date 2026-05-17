import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import logo from "./logo.png";

function Cart() {
  const [cart, setCart] = useState([]);
  const [paymentProof, setPaymentProof] = useState("");
  const [isReadingImage, setIsReadingImage] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const increaseQty = (index) => {
    const updated = [...cart];
    // Optional: could limit to available stock if saved
    updated[index].quantity += 1;

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const decreaseQty = (index) => {
    const updated = [...cart];

    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
    } else {
      updated.splice(index, 1); // remove item
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const placeOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!paymentProof) {
      alert("Please add payment proof (paste or upload) before placing the order.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/orders/place", {
        user: user._id,
        items: cart.map(item => ({
          food: item._id,
          quantity: item.quantity
        })),
        totalAmount: cart.reduce(
          (sum, item) => sum + item.discountedPrice * item.quantity,
          0
        ),
        paymentProof
      });

      alert("Order placed successfully! Waiting for admin approval.");

      localStorage.removeItem("cart");
      window.location.href = "/food";
    } catch (err) {
      console.error(err);
      alert("There was an error placing your order. Please try again.");
    }
  };

  const total = cart.reduce(
    (sum, item) => sum + item.discountedPrice * item.quantity,
    0
  );

  const readImageAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleProofFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }
    setIsReadingImage(true);
    try {
      const dataUrl = await readImageAsDataUrl(file);
      setPaymentProof(dataUrl);
    } catch (err) {
      console.error(err);
      alert("Could not read image. Try again.");
    } finally {
      setIsReadingImage(false);
    }
  };

  const handlePasteProof = async (e) => {
    const items = e.clipboardData?.items || [];
    const imageItem = Array.from(items).find((it) => it.type?.startsWith("image/"));
    if (!imageItem) return;
    e.preventDefault();
    const file = imageItem.getAsFile();
    if (!file) return;

    setIsReadingImage(true);
    try {
      const dataUrl = await readImageAsDataUrl(file);
      setPaymentProof(dataUrl);
    } catch (err) {
      console.error(err);
      alert("Could not paste image. Try uploading instead.");
    } finally {
      setIsReadingImage(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Navbar Minimal */}
      <nav className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <Link to="/food" className="flex items-center gap-2">
          <img src={logo} alt="ResQMeal Logo" className="h-8 w-auto" />
          <span className="text-2xl font-bold text-orange-600">ResQMeal</span>
        </Link>
        <Link 
          to="/food"
          className="px-4 py-2 text-orange-600 font-medium hover:text-orange-700 transition-colors"
        >
          &larr; Back to Menu
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto p-4 md:p-8 mt-4">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Your Cart</h2>
        
        {cart.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🛒</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h3>
            <p className="text-gray-500 mb-8">Looks like you haven't added any delicious rescued meals yet.</p>
            <Link 
              to="/food"
              className="px-8 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition shadow-sm hover:shadow-orange-200 hover:shadow-lg"
            >
              Browse Food
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left: Cart Items */}
            <div className="lg:w-2/3 space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 items-center">
                  <div className="w-full sm:w-24 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <span>No Img</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-gray-500 text-sm mb-3">from {item.hotel?.name || "Partner Restaurant"}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <p className="text-xl font-bold text-orange-600">₹{item.discountedPrice}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl">
                    <button 
                      onClick={() => decreaseQty(index)}
                      className="w-8 h-8 flex items-center justify-center bg-white text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg shadow-sm font-bold transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-bold text-lg">{item.quantity}</span>
                    <button 
                      onClick={() => increaseQty(index)}
                      className="w-8 h-8 flex items-center justify-center bg-white text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg shadow-sm font-bold transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Checkout Pane */}
            <div className="lg:w-1/3">
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Order Summary</h3>
                
                <div className="flex justify-between items-center mb-4 text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="font-medium">₹{total}</span>
                </div>
                
                <div className="flex justify-between items-center mb-6 text-gray-600">
                  <span>Platform Fee</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                
                <div className="border-t border-dashed border-gray-200 pt-6 mb-8 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total Amount</span>
                  <span className="text-3xl font-black text-orange-600">₹{total}</span>
                </div>

                <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 text-center mb-6">
                  <h4 className="font-bold text-gray-900 mb-2">Scan QR to Pay</h4>
                  <p className="text-xs text-gray-500 mb-4">Pay via any UPI App like GPay, PhonePe, Paytm</p>
                  
                  <div className="bg-white p-2 rounded-xl inline-block shadow-sm mb-4 border border-gray-100">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=yourupi@bank&am=${total}&cu=INR`}
                      alt="UPI QR Code"
                      className="mx-auto block"
                    />
                  </div>
                  
                  <div className="text-left mt-4 text-sm">
                    <label className="block font-medium text-gray-700 mb-2">Payment Proof 📸</label>
                    <div
                      onPaste={handlePasteProof}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500 transition-colors"
                      tabIndex={0}
                      role="textbox"
                      aria-label="Paste payment screenshot"
                    >
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="text-xs font-semibold text-gray-600">
                          Paste screenshot here (Ctrl+V) or upload
                        </span>
                        <button
                          type="button"
                          onClick={() => setPaymentProof("")}
                          className="text-xs font-bold text-gray-500 hover:text-gray-700"
                        >
                          Clear
                        </button>
                      </div>

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProofFileChange}
                        className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200 cursor-pointer"
                      />

                      {isReadingImage && (
                        <p className="mt-3 text-xs text-gray-500">Reading image…</p>
                      )}

                      {paymentProof && paymentProof.startsWith("data:image") && (
                        <div className="mt-4">
                          <p className="text-xs font-semibold text-gray-600 mb-2">Preview</p>
                          <div className="rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                            <img
                              src={paymentProof}
                              alt="Payment proof preview"
                              className="w-full max-h-64 object-contain"
                            />
                          </div>
                        </div>
                      )}

                      {paymentProof && !paymentProof.startsWith("data:image") && (
                        <div className="mt-4">
                          <label className="block text-xs font-semibold text-gray-600 mb-2">
                            Or paste a link (optional)
                          </label>
                          <input
                            type="url"
                            placeholder="https://..."
                            value={paymentProof}
                            onChange={(e) => setPaymentProof(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={placeOrder}
                  disabled={!paymentProof}
                  className={`w-full py-4 rounded-xl text-lg font-bold transition-all shadow-sm ${
                    paymentProof 
                      ? "bg-orange-600 text-white hover:bg-orange-700 hover:shadow-orange-200/50 hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:scale-[0.98]" 
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Confirm & Place Order
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;