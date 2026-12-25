import { X } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "./Root";
import { toast } from "react-toastify";

const Wishlist = () => {
  const { wishlist, setWishlist, setCart, cart } = useContext(CartContext);
  const handleAddToCart = (gadget) => {
    const alreadyInCart = cart.find(
      (item) => item.product_id === gadget.product_id,
    );
    if (alreadyInCart) {
      return;
    }
    setCart([...cart, gadget]);
  };
  return (
    <div>
      <div className="w-10/12 mx-auto">
        <div>
          <h1 className="text-2xl font-bold mt-12">Wishlist</h1>
        </div>
        <div className="space-y-6 mt-8">
          {wishlist.length ? (
            ""
          ) : (
            <div>
              <h1 className="text-center text-4xl font-bold">
                Your wishlist is empty
              </h1>
            </div>
          )}
          {wishlist.map((item) => (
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
                <button
                  onClick={() => {
                    handleAddToCart(item)
                    toast.success('Item added to cart')
                  }}
                  className="py-3 px-6 rounded-4xl bg-purple-600 text-white font-bold hover:opacity-80 cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
              <div
                onClick={() =>{
                  setWishlist(
                    wishlist.filter((c) => c.product_id !== item.product_id),
                  )
                  toast.error('Item removed from Wishlist')
                }
                }
                className="absolute top-5 right-5 border-2 p-1.5 sm:p-2 rounded-full border-red-600 text-red-600 cursor-pointer"
              >
                <X color="red"></X>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
