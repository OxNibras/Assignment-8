import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { createContext, useState } from "react";
export const CartContext = createContext()
const Root = () => {
    const [cart,setCart] = useState([])
    const [wishlist,setWishlist] = useState([])
    return (
        <CartContext.Provider value={{cart,setCart,wishlist,setWishlist}}>
            <Navbar></Navbar>
            <div>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </CartContext.Provider>
    );
};

export default Root;