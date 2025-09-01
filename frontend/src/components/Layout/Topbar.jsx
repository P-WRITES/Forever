import React from 'react'
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className='bg-[#ea2e0e] text-white'>
            <div className='container mx-auto flex justify-between items-center py-3 px-3'>
        <div className='hidden md:flex items-center space-x-4'>
          <a href="#" className='hover:text-gray-300'>
            <TbBrandMeta className="h-5 w-5"/>
          </a>
          <a href="#" className='hover:text-gray-300'>
            <IoLogoInstagram className="h-5 w-5"/>
          </a>
          <a href="#" className='hover:text-gray-300'>
            <RiTwitterXLine className="h-4 w-5"/>
          </a>
        </div>
        <div className='text-sm text-center flex-grow'>
          <span>We ship worldwide fas and very reliable</span>
        </div>
        <div className='text-sm'>
          <a href="tell: +254757383849" className='hover:text-gray- hidden md:block'>
            +254 757383849
          </a>
        </div>
      </div>


    </div>
  )
}

export default Topbar


