import { useLocation } from "react-router";
import vrImage from "../assets/banner.jpg";
import Gadgets from "./Gadgets";
import { useEffect } from "react";
const Home = () => {
  useEffect(() => {
    document.title = "Gadget Heaven || Home";
  });
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <div>
      <div
        className={` w-11/12  rounded-4xl ${isHome ? "rounded-t-none" : ""} text-center mx-auto lg:pb-55 pb-10 md:pt-11 md:px-22 px-2 lg:px-44 space-y-6 text-white bg-[#9538E2]`}
      >
        <h1 className="lg:text-5xl text-xl md:text-3xl font-semibold">
          Upgrade Your Tech Accessorize with Gadget Heaven Accessories
        </h1>
        <p className="max-w-3xl mx-auto">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to the coolest accessories, we have it all!
        </p>
        <button
          onClick={() =>
            document
              .getElementById("gadgets")
              .scrollIntoView({ behavior: "smooth" })
          }
          className="cursor-pointer hover:opacity-85 font-semibold py-2 px-5 bg-white rounded-4xl text-[#9538E2] "
        >
          Shop Now
        </button>
      </div>
      <div className="hidden lg:flex relative z-10 -mt-45 mx-auto w-8/12 border-[3px] border-white rounded-3xl p-3">
        <img
          className="h-100 mx-auto  object-cover  rounded-2xl w-full"
          src={vrImage}
          alt=""
        />
      </div>
      <Gadgets></Gadgets>
    </div>
  );
};

export default Home;
