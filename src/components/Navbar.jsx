import React from "react";

const Navbar = () => {
  return (
    <div> 
    <nav className=" flex justify-between items-center max-w-[1288px] mx-auto h-[72px]">
      
      <img
        src="/images/brand_logo.png" 
        alt="Brand Logo"
        className="h-[42.75px] w-[76px] left-[85px] top-15  "
      />

      <ul className="flex gap-6 text-gray-700 font-semibold">
        <li>
          <a href="#" className="hover:text-amber-600">
          Menu
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-amber-600">
          Location
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-amber-600">
            About
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-amber-600">
            Contact
          </a>
        </li>
      </ul>

      {/* Button */}
      <button className=" p-y[6px]  px-4 bg-[#D01C28] h-8 text-white font-medium">
        Login
      </button>
    </nav>

     </div>
  );
};

export default Navbar;


// width: 333;
// height: 24;
// angle: 0 deg;
// opacity: 1;
// top: 24px;
// left: 553px;
// gap: 24px;
