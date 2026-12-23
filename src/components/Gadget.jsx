import { useNavigate } from "react-router";

const Gadget = ({ gadget }) => {
  const { product_image, product_title, price,product_id } = gadget;
  const navigate = useNavigate()
  const handleDetails = id => {
    navigate(`productDetail/${id}`)
  }
  return (
    <div className="shadow p-5 max-h-102 space-y-4 rounded-2xl">
      <div className=" h-56 w-55 mx-auto  flex items-center justify-center bg-white rounded-xl ">
        <img
          className="object-contain bg-white"
          src={product_image}
          alt={product_title}
        />
      </div>
      <div>
        <div className="tooltip tooltip-bottom" data-tip={gadget.product_title}>
          <h2 className="line-clamp-1 text-xl font-bold">{gadget.product_title}</h2>
        </div>
        <p className="text-black/55 text-lg font-medium">Price: {price}$</p>
        <button onClick={()=>handleDetails(product_id)} className="py-2 transition-all duration-280 cursor-pointer mt-4 px-5 border-2 border-purple-600 rounded-4xl text-purple-600 font-semibold hover:bg-purple-600 hover:text-white">View Details</button>
      </div>
    </div>
  );
};

export default Gadget;
