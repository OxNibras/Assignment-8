const Footer = () => {
  return (
    <footer className="shadow-sm pt-11 px-4 md:px-33 text-center mt-25">
      <div className="space-y-2.5">
        <h1 className="text-4xl font-bold">Gadget Heaven</h1>
        <p className="text-gray-500 font-medium">
          Leading the way in cutting-edge technology and innovation.
        </p>
      </div>
      <hr className="bg-gray-300 border   my-6 border-gray-200" />
      <div className="md:flex md:px-1 lg:px-52 space-y-8 justify-between">
        <div>
          <h4 className="font-bold text-xl mb-2.5">Services</h4>
          <ul className="text-gray-500 font-medium space-y-1">
            <li>
              <a href="">Product Support</a>
            </li>
            <li>
              <a href="">Order Tracking</a>
            </li>
            <li>
              <a href="">Shipping and Delivery</a>
            </li>
            <li>
              <a href="">Returns</a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xl mb-2.5">Company</h4>
          <ul className="text-gray-500 font-medium space-y-1">
            <li>
              <a href="">About Us</a>
            </li>
            <li>
              <a href="">Careers</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
          </ul>
        </div>
        <div className="">
          <h4 className="font-bold text-xl mb-2.5 ">Legal</h4>
          <ul className="text-gray-500 font-medium space-y-1">
            <li>
              <a href="">Terms of Service</a>
            </li>
            <li>
              <a href="">Privacy Policy</a>
            </li>
            <li>
              <a href="">Cookie Policy</a>
            </li>
            
          </ul>
        </div>
      </div>
      <p className="mt-11 text-gray-600 text-sm font-medium pb-3">© 2026 GadgetsHeaven. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
