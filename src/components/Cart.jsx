import { useContext } from "react";
import { CartContext } from "./Root";

const Cart = () => {
    const {cart} = useContext(CartContext)
    return (
        <div>
            {
                cart.map(item => <div key={item.product_id}></div>)
            }
        </div>
    );
};

export default Cart;