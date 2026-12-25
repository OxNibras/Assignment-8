import { useContext, useState } from "react";
import { CartContext } from "./Root";
import { SlidersVertical, X } from "lucide-react";
import { toast } from "react-toastify";

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);
  const [paidTotal, setPaidTotal] = useState(0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  const handleSort = () => {
    const sortedCart = [...cart].sort((a, b) => b.price - a.price);
    setCart(sortedCart);
  };
  const handlePurchase = () => {
    setPaidTotal(totalPrice);
    document.getElementById("my_modal_1").showModal();
    setCart([]);
  };
  return (
    <div className="w-10/12 mx-auto items-center">
      <div className="mt-12 flex justify-between">
        <div>
          <h1 className="md:text-2xl hidden md:flex  font-bold">Cart</h1>
        </div>
        <div className="flex gap-6 items-center ">
          <h4 className="md:text-2xl text-sm  font-bold">
            Total cost: {totalPrice && "$"}
            {totalPrice}
          </h4>
          <button
            onClick={handleSort}
            className="flex gap-2 py-1.5 px-3 md:py-3 md:px-5.5 border-2 font-semibold text-purple-700 border-purple-600 text-xs md:text-lg rounded-4xl hover:bg-purple-50 cursor-pointer"
          >
            Sort <p className="hidden md:flex">by Price </p>
            <SlidersVertical
              className="hidden md:flex"
              color="#9538E2"
            ></SlidersVertical>
          </button>
          <button
            onClick={handlePurchase}
            className="md:py-3 py-1.5 px-3 hover:opacity-80 text-xs md:text-lg cursor-pointer md:px-5.5 rounded-4xl bg-purple-600 text-white font-semibold"
          >
            Purchase
          </button>
        </div>
      </div>
      <div className="space-y-6 mt-8">
        {cart.length ? (
          ""
        ) : (
          <div>
            <h1 className="text-center text-4xl font-bold">
              Your cart is empty
            </h1>
          </div>
        )}
        {cart.map((item) => (
          <div
            key={item.product_id}
            className="md:flex relative gap-8 p-8 items-center shadow-sm rounded-2xl "
          >
            <div className=" ">
              <img
                className="w-40 mb-6 md:mb-0 h-40 object-contain rounded-lg"
                src={item.product_image}
                alt={item.product_title}
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold">{item.product_title}</h3>
              <p className="text-gray-500 font-medium">{item.description}</p>
              <h5 className="text-xl font-semibold">Price: ${item.price}</h5>
            </div>
            <div
              onClick={() => {
                setCart(cart.filter((c) => c.product_id !== item.product_id))
                toast.error('Item removed from Cart')
              }
              }
              className="absolute top-5 right-5 border-2 p-1.5 sm:p-2 rounded-full border-red-600 text-red-600 cursor-pointer"
            >
              <X color="red"></X>
            </div>
          </div>
        ))}
      </div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box text-center rounded-2xl p-8">
          <div className="flex justify-center mb-4">
            <div className="bg-green-500 p-4 rounded-full shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h3 className="font-bold text-2xl text-black mb-3">
            Payment Successful
          </h3>

          <hr className="border-gray-200 mb-4" />

          <p className="text-gray-500 font-medium mb-2">
            Thanks for purchasing.
          </p>
          <p className="text-gray-500 font-medium text-lg mb-6">
            Total: {paidTotal}
          </p>

          <div className="modal-action mt-0">
            <form method="dialog" className="w-full">
              <button className="btn w-full bg-gray-200 hover:bg-gray-300 text-black border-none rounded-full text-base font-semibold">
                Close
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Cart;
