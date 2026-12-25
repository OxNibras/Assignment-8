import { Heart, ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { CartContext } from "./Root";
import { toast } from "react-toastify";

const GadgetDetail = () => {
  const { cart, setCart, wishlist, setWishlist } = useContext(CartContext);
  const { productId } = useParams();
  const id = parseInt(productId);
  const data = useLoaderData();
  const handleAddToCart = (gadget) => {
    const alreadyInCart = cart.find(item => item.product_id === gadget.product_id)
    if(alreadyInCart){
      return toast.warning('This item is already in Cart!')
    }
    setCart([...cart, gadget]);
    toast.success('Item added to cart')
  };
  const handleAddToWishlist = (gadget) => {
    const alreadyInList = wishlist.find(item => item.product_id === gadget.product_id)
    if(alreadyInList){
      return toast.warning('Item is already in wishlist!')
    }
    setWishlist([...wishlist, gadget]);
    toast.success('Item added to Wishlist')
  };
  if (!Array.isArray(data)) {
    return;
  }

  const gadget = data.find((product) => product.product_id === id);

  if (!gadget) {
    return;
  }

  const {
    // product_id,
    product_title,
    product_image,
    // category,
    price,
    description,
    specification,
    availability,
    rating,
    // brand,
  } = gadget;
  return (
    <div className="">
      <div className="text-center pt-8 pb-65 bg-[#9538E2] ">
        <h1 className="text-4xl font-bold text-white">Product Details</h1>
        <p className="text-white max-w-3xl mx-auto mt-4">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to the coolest accessories, we have it all!
        </p>
      </div>
      <div className="w-11/12 lg:w-9/12 py-4 rounded-3xl mx-auto lg:flex items-center shadow -mt-60 bg-white lg:h-150 px-8 gap-8">
        <div className="">
          <img className="md:w-195 mb-8 lg:mb-0" src={product_image} alt={product_title} />
        </div>
        <div className="">
          <h1 className="text-xl md:text-4xl font-bold mb-4 lg:mb-0">{product_title}</h1>
          <p className="md:text-lg font-semibold">Price ${price}</p>
          {availability ? (
            <p className="py-2 font-medium w-40 flex justify-center px-3.5 my-4 bg-[#309C08]/10 rounded-4xl text-[#309C08] border border-[#309C08]">
              In Stock
            </p>
          ) : (
            <p className="py-2 font-medium w-4/12 flex justify-center px-3.5 my-4 bg-red-50 rounded-4xl text-red-500 border border-red-500">
              Out of Stock
            </p>
          )}
          <p className="text-gray-500 font-medium mb-4">{description}</p>
          <h4 className="text-lg font-semibold">Specification</h4>
          <ol className="list-decimal ml-5 my-4">
            {specification.map((spec) => (
              <li className="text-gray-500 font-medium" key={spec}>
                {spec}
              </li>
            ))}
          </ol>
          <h4 className="text-lg font-bold mb-4">Rating</h4>
          <div className="flex items-center gap-2">
            <div className="rating rating-half">
              {[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((val) => (
                <div
                  key={val}
                  className={`mask mask-star-2 ${
                    val % 1 === 0 ? "mask-half-2" : "mask-half-1"
                  } bg-amber-400`}
                  aria-label={`${val} star`}
                  aria-current={val <= rating ? "true" : undefined}
                />
              ))}
            </div>
            <span className="text-sm font-semibold">{rating}</span>
          </div>
          <div className="flex gap-4 mt-4">
            <button onClick={()=>handleAddToCart(gadget)} className="py-0 md:py-3  flex hover:opacity-80 active:scale-95 transition-all duration-280 cursor-pointer text-xs text-white items-center font-bold gap-2 px-5 md:text-lg md:px-5.5 rounded-4xl bg-[#9538E2]">
              Add to Cart <ShoppingCart size={19}></ShoppingCart>
            </button>
            <button onClick={()=>handleAddToWishlist(gadget)} className="p-4 cursor-pointer border hover:bg-gray-100 transition-all duration-280 active:scale-95   border-gray-300 rounded-full">
              <Heart></Heart>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GadgetDetail;
