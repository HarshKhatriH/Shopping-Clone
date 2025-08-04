


import { FcDeleteDatabase } from "react-icons/fc";
import { useDispatch } from "react-redux";
import { remove } from "../redux/Slices/CartSlice";
import { toast } from "react-hot-toast";

const CartItem = ({ item, itemIndex }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item Removed");
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-4 border rounded-lg shadow-md mb-4 bg-white">

      {/* Product Image */}
      <div className="w-28 h-28 flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
      </div>

      {/* Product Details */}
      <div className="flex-1 ml-4">
        <h1 className="text-lg font-semibold mb-1">{item.title}</h1>
        <p className="text-sm text-gray-600 line-clamp-2 mb-2">{item.description}</p>

        {/* Price and Delete */}
        <div className="flex items-center justify-between mt-2">
          <p className="text-lg font-bold text-green-700">${item.price}</p>

          <button
            onClick={removeFromCart}
            className="text-red-500 hover:text-red-700 transition"
            title="Remove from cart"
          >
            <FcDeleteDatabase size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
