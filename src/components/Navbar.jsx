import React from "react";

const Navbar = () => {
  return (
    <nav className=" m-auto flex justify-between  bg-white max-w-1280 h-[72px]">
      {/* Logo */}
      <img
        src="/images/brand_logo.png" 
        alt="Brand Logo"
        className="h-[42.75px] w-[76px] left-[85px] top-15  "
      />

      {/* Navigation Links */}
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
      <button className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700 transition">
        Login
      </button>
    </nav>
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
