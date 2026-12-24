// import { BringToFront } from "lucide-react"0;
import { useEffect, useState } from "react";
import Gadget from "./Gadget";

const Gadgets = () => {
  const [gadgets, setGadgets] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  useEffect(() => {
    fetch("./gadgetsData.json")
      .then((res) => res.json())
      .then((data) => setGadgets(data));
  }, []);
  const categories = [
    "All",
    "Smartphones",
    "Laptops",
    "Smartwatches",
    "Headphones",
    "Cameras",
    "Gaming",
    "Accessories",
  ];
  const filteredGadgets =
    selectedCategory === "All"
      ? gadgets
      : gadgets.filter((gadget) => gadget.category === selectedCategory);

  return (
    <div id="gadgets" className="w-10/12 mx-auto mt-24 ">
      <h1 className="text-4xl font-bold text-center mb-12">
        Explore Cutting-Edge Gadgets
      </h1>

      <div className="md:flex gap-12 ">
        <div className="flex mb-9 flex-col gap-6 shadow p-6 rounded-2xl max-h-153">
          {categories.map((category) => (
            <button
              className={`py-3 mx-auto px-5.5 rounded-4xl    cursor-pointer font-semibold hover:scale-105 transition-all duration-250 w-46 ${selectedCategory === category ? "bg-[#9538E2] text-white" : "text-gray-600 bg-gray-100"} `}
              key={category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-12">
          {filteredGadgets.map((gadget) => (
            <Gadget key={gadget.product_id} gadget={gadget}></Gadget>
          ))}
          {filteredGadgets.length === 0 && (
            <div className="col-span-full  text-center flex flex-col items-center justify-center lg:ml-60 ">
              <h2 className="text-5xl  font-bold text-gray-800">
                No Gadgets Found!
              </h2>
              <p className="text-gray-500 text-lg mt-2">
                Try selecting another category.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gadgets;
