import React from "react";
import logo from "../../assets/logo.png";
import { FaBars, FaShoppingCart, FaSms, FaTools } from "react-icons/fa";
import { BsThreeDots } from "react-icons/bs";
import { FaBell } from "react-icons/fa6";

const HomeBar = () => {
  return (
    <nav className="bg-[#615DFA] py-6 px-6 flex flex-wrap items-center font-poppins">

      {/* logo */}
      <div className="w-full md:w-[20%]">
        <img src={logo} alt="logo" />
      </div>

      {/* right side */}
      <div className="flex items-center flex-wrap justify-between w-full md:w-[80%] gap-6">

        {/* menu */}
        <div className="text-white flex items-center gap-10">
          <FaBars />

          <ul className="flex items-center gap-10 font-bold text-[14px]">
            <li>Careers</li>
            <li>Store</li>
            <li>FAQ</li>
            <BsThreeDots className="text-2xl" />
          </ul>
        </div>

        {/* search + icons */}
        <div className="flex items-center flex-wrap gap-6 w-full md:w-auto">

          {/* search bar */}
          <div className="relative w-full md:w-[415px]">
            <input
              type="text"
              placeholder="Search here..."
              className="w-full py-[14px] pl-4 pr-10 text-[14px] rounded-xl bg-[#4E4AC8] text-white placeholder:text-[#9c9af5] outline-none"
            />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-[#9c9af5] absolute right-4 top-1/2 -translate-y-1/2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* exp progress */}
          <div className="flex items-center text-[12px] pl-20 relative text-white">
            <p>Next</p>
            <p className="ml-6">35 EXP</p>

            <div className="absolute bg-[#41EFFF] w-[83px] h-[3px] top-5 rounded-[3px]"></div>
            <div className="absolute top-5 right-0 bg-[#4E4AC8] h-[3px] w-[40px] rounded-[3px]"></div>
          </div>

          {/* icons */}
          <div className="flex items-center  text-[#7A77FD] gap-x-[40px] pl-10 relative">

            <div className="absolute left-4 bg-[#7A77FD]  h-[32px] w-[2px] rounded"></div>

            <FaShoppingCart />
            <FaSms />
            <FaBell />

            <div className="absolute right-10 bg-[#7A77FD] h-[32px] w-[2px] rounded"></div>

            <FaTools />
          </div>

        </div>
      </div>
    </nav>
  );
};

export default HomeBar;