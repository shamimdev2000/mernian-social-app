import React from 'react'
import logo from "../../assets/logo.png"
import { FaBars } from "react-icons/fa";
import { BsThreeDots } from "react-icons/bs";
import { FaShoppingCart ,FaSms,FaTools } from "react-icons/fa";
import { FaBell } from "react-icons/fa6";



const HomeBar = () => {
  return (
    <nav className='bg-[#615DFA] py-7.5 pl-6 flex  items-center font-poppins '>

        <div className='w-[20%]'>
            <img src={logo} className='' alt="" />
        </div>
       <div className='flex items-center  w-[80%] '> 
  <div className='text-white justify-between  flex items-center gap-[48px]'>
          <FaBars />
            <ul className='flex items-center gap-[48px] font-bold text-[14px] '>
                <li>Careers</li>
                <li>Store</li>
                <li>FAQ</li>
                < BsThreeDots className='text-2xl'/>
            </ul>
        </div>

   <div class="flex justify-between items-center gap-25">
  
  <div class="relative w-[415px] ml-[74px]">
    <input 
      type="text" 
      placeholder="Search here..."
      class="w-full py-[15px] pl-4 pr-[299px] text-[14px] rounded-xl bg-[#4E4AC8] text-[#6965E0] outline-none"
    />

    <svg xmlns="http://www.w3.org/2000/svg"
      class="w-5 h-5 text-[#6965E0] absolute right-4 top-1/2 -translate-y-1/2"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>

  </div>
  <div className='flex items-center pl-[80px] text-[12px] relative text-white'>
           <p>Next</p>
           <p className='pl-11.5'>35 EXP</p>
           <div className='absolute bg-[#41EFFF] w-[83px] h-[3px] top-5 rounded-[3px]'> </div>
           <div className='absolute top-5 right-0 bg-[#4E4AC8] h-[3px] w-[40px] inline-block rounded-[3px] '></div>
          
        </div>

        <div className='relative flex items-center ml-[40px] text-[#7A77FD] w-[20px] gap-x-8.25'>
           <div className='absolute  right-0 bg-[#7A77FD] h-[32px] w-[2px] inline-block rounded-[3px] '></div>
          <div className=''> </div>
          <div><FaShoppingCart /></div>
          <div> <FaSms /></div>
          <div><FaBell /></div>
         <div className='absolute  left-40 bg-[#7A77FD] h-[32px] w-[2px] inline-block rounded-[3px] '></div>
          <div> <FaTools /></div>
        </div>
   </div>

        
       </div>
    </nav>
  )
}

export default HomeBar