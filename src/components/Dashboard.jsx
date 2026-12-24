import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

const Dashboard = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isCart = pathname.includes("cart");
  const isWishlist = pathname.includes("wishlist");
  useEffect(() => {
    document.title = "Gadgets Heaven || Dashboard";
  }, []);
  return (
    <div>
      <div className="text-center text-white bg-[#9538E2] py-8">
        <h2 className="text-3xl  font-bold mb-4">Dashboard</h2>
        <p className="max-w-3xl mx-auto">
          You can see your wishlist and the total cart here and make a purchase
          of whatever you want, enjoy you shopping!
        </p>
        <div className="mt-8 ">
          <button
            onClick={() => navigate("cart")}
            className={`md:py-3 transition-all py-2 px-8 duration-300 md:px-16 rounded-4xl cursor-pointer rounded-r-none border-2 text-lg border-white ${isCart ? "bg-white text-[#9538E2] font-bold" : "bg-transparent text-white font-medium"}`}
          >
            Cart
          </button>
          <button
            onClick={() => navigate("wishlist")}
            className={`transition-all text-lg duration-300 py-2 px-8 md:py-3 md:px-16 rounded-4xl ${isWishlist ? "bg-white cursor-pointer text-[#9538E2] font-bold" : "bg-transparent text-white font-medium"} rounded-l-none border-2 border-white`}
          >
            Wishlist
          </button>
        </div>
      </div>
      <Outlet></Outlet>
    </div>
  );
};

export default Dashboard;
