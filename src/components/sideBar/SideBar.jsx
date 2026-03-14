import React from 'react'
import profile from "../../assets/profile.jpg"
import coberphoto from "../../assets/coberphoto.png"

const SideBar = () => {
  return (
    <section className='font-poppins w-75 bg-[#FFFFFF]'>

        <div className='  relative'>
             <img src={coberphoto} alt="" />
            <img className='w-27.5 border-5 rounded-full ml-22.5 top-4 absolute border-white' src={profile} alt="" />
        </div>
        <div className=' mt-18.75 '>
              <h3 className='font-bold  text-center'>MD SHAMIM</h3>
              <p className='text-[12px] text-center font-medium text-[#AFB0C0]'>shamim.@gmail.com</p>
        </div>

    </section>
  )
}

export default SideBar