



import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="min-h-screen w-full bg-gray-100 px-4 py-8">
      {cart.length > 0 ? (
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">
          
          {/* Cart Items */}
          <div className="w-full lg:w-3/5 space-y-4">
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-2/5 bg-white p-6 rounded-2xl shadow-md h-fit">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Cart</h2>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Summary</h3>
            <p className="text-gray-700 mb-4">
              <span className="font-medium">Total Items:</span> {cart.length}
            </p>
            <p className="text-xl font-semibold text-gray-800 mb-6">
              Total Amount: <span className="text-green-600">${totalAmount.toFixed(2)}</span>
            </p>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition duration-200">
              Checkout Now
            </button>
          </div>

        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
          <h1 className="text-3xl font-bold text-gray-700">Your Cart is Empty</h1>
          <Link to="/">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition duration-200">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
