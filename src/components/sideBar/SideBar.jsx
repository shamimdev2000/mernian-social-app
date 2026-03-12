import React from 'react'
import profile from "../../assets/profile.jpg"

const SideBar = () => {
  return (
    <section className='font-poppins w-[300px] bg-[#FFFFFF]'>

        <div className='bg-[#45437F]  relative h-[75px]'>
            <img className='w-[110px] border-5 rounded-full ml-22.5 mt-[15px] absolute border-white' src={profile} alt="" />
        </div>
        <div className=' mt-18.75 '>
              <h3 className='font-bold  text-center'>MD SHAMIM</h3>
              <p className='text-[12px] text-center font-medium text-[#AFB0C0]'>shamim.@gmail.com</p>
        </div>

    </section>
  )
}

export default SideBar