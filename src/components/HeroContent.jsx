import React from "react";

const HeroContent = () => {
  return (
    <div className="flex flex-col gap-9 ">
      <h1 className="font-extrabold text-[108px] leading-[102px] text-black">
        YOUR FEET DESERVE THE BEST
      </h1>

      <p className="font-semibold text-[#5A5959] max-w-100">
        YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
        YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
      </p>

      <div className="flex gap-4">
        <button className="px-6 py-1.5 bg-[#D01C28] text-white font-medium rounded">
          Shop Now
        </button>
        <button className="px-6 py-1.5 border border-gray-500 text-[#5A5959] font-medium rounded">
          Category
        </button>
      </div>

      <div>
        <p className="text-sm mb-2 font-medium text-gray-700">
          Also Available On
        </p>
        <div className="flex gap-4 items-center">
          <img src="/images/flipkart.png" alt="Flipkart" className="h-6" />
          <img src="/images/amazon.png" alt="Amazon" className="h-6" />
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
