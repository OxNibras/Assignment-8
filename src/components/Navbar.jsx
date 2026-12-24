import { Heart, Menu, ShoppingCart } from "lucide-react";
import { useContext, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { CartContext } from "./Root";

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [open, setOpen] = useState(false);
  const { cart, wishlist } = useContext(CartContext);
  return (
    <nav
      className={`flex-wrap md:pb-8 flex justify-between w-11/12 mx-auto pt-5 md:items-center  ${
        isHome
          ? "bg-[#9538E2] text-white mt-9 px-2 md:px-20 rounded-t-3xl md:rounded-t-4xl"
          : "bg-white"
      }`}
    >
      <div className="flex flex-col items-start  lg:order-2">
        <Menu onClick={() => setOpen(!open)} className="lg:hidden"></Menu>

        <div
          className={`flex transition-all duration-300 flex-col items-c gap-1 lg:flex-row lg:gap-12 absolute ${open ? "text-black top-23" : "-top-60 "} lg:static lg:bg-transparent  bg-white rounded-2xl p-4  space-y-1 `}
        >
          <NavLink
            to={"/"}
            className={({ isActive }) => `${isActive && "font-black"}`}
          >
            Home
          </NavLink>
          <NavLink
            to={"dashboard/cart"}
            className={({ isActive }) =>
              `${isActive && "text-purple-600 font-semibold"}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to={"news"}
            className={({ isActive }) =>
              `${isActive && "text-purple-600 font-semibold"}`
            }
          >
            Tech News
          </NavLink>
        </div>
      </div>
      <div className="lg:order-1">
        <h1 className="md:text-2xl font-bold ">Gadget Heaven</h1>
      </div>
      <div className="flex gap-4 items-start lg:order-3 mb-5 md:mb-0">
        <NavLink to={"dashboard/cart"}>
          <div className="border border-gray-300 rounded-full p-2.5 bg-white cursor-pointer">
            <ShoppingCart className="cursor-pointer" size={20} color="black" />
          </div>
        </NavLink>
        {cart.length ? (
          <div className="text-xs rounded-full -ml-8 -mt-1 font-bold bg-yellow-300 text-white px-2 py-1 ">
            {cart.length}
          </div>
        ) : (
          ""
        )}
        <NavLink to={"dashboard/wishlist"}>
          <div className="border border-gray-300 cursor-pointer rounded-full p-2.5 bg-white">
            <Heart className="cursor-pointer" color="black" size={20} />
          </div>
        </NavLink>
        {wishlist.length ? (
          <div className="text-xs rounded-full -ml-8 -mt-1 font-bold bg-red-400 text-white px-2 py-1 ">
            {wishlist.length}
          </div>
        ) : (
          ""
        )}
      </div>
    </nav>
  );
};

export default Navbar;
