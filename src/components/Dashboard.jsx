import { Outlet, useLocation, useNavigate } from "react-router";

const Dashboard = () => {
    const {pathname} = useLocation()
    const navigate = useNavigate()
    const isCart = pathname.includes('cart')
    const isWishlist = pathname.includes('wishlist')
    return (
        <div>
          <div  className="text-center text-white bg-[#9538E2] py-8">
            <h2 className="text-3xl  font-bold mb-4">Dashboard</h2>
            <p className="max-w-3xl mx-auto">You can see your wishlist and the total cart here and make a purchase of whatever you want, enjoy you shopping!</p>
            <div className="mt-8 ">
                <button onClick={()=>navigate('cart')} className={`py-3 transition-all duration-300 px-16 rounded-4xl cursor-pointer rounded-r-none border-2 border-white ${isCart? 'bg-white text-[#9538E2] font-bold': 'bg-transparent text-white font-medium'}`}>Cart</button>
                <button onClick={()=>navigate('wishlist')} className={`transition-all duration-300 py-3 px-16 rounded-4xl ${isWishlist? 'bg-white cursor-pointer text-[#9538E2] font-bold': 'bg-transparent text-white font-medium'} rounded-l-none border-2 border-white`}>Wishlist</button>
            </div>
            </div>
            <Outlet></Outlet>
        </div>
    );
};

export default Dashboard;