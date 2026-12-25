import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { createContext, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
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
            <ToastContainer></ToastContainer>
        </CartContext.Provider>
    );
};

export default Root;