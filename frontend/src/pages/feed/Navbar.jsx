import React from 'react'
import Navbuttons from '../../components/Navbuttons'
import { Link } from 'react-router-dom'
import { IoAdd } from "react-icons/io5";


function Navbar() {
  return (
    <div className='flex gap-5 h-[8vh] md:h-[10vh] w-full bg-black shadow-lg overflow-hidden'>
      <div className="logo h-[5vh] pl-7">
      </div>
      <div className="searchbar flex gap-5 p-3 w-[60vw]  ">
        <div className='flex gap-1 mt-2 ml-10'>
        <div className='h-8 w-8 border-[1.5px] border-[#A587E8] rounded-full flex justify-center items-center text-[grey]'>
       <Link to="/create" > <p><IoAdd className='text-[#A587E8] font-bold text-[20px]'/></p></Link>
        </div>
        <Navbuttons/>
        <Navbuttons/>
        </div>
      </div>
      <div className="right flex gap-46 w-[35vw] border-l-[1.5px] border-[#e6e7f6]">
        <Link to="/profile" ><div className="dp h-12 w-12 rounded-md m-2 ml-6 overflow-hidden">
            <img className='h-full w-full ' src="https://imgs.search.brave.com/oPAJzRMA2xRWMa25Ap2eD91D9Wq_QCMaYM2d6lT-x9s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9waG90/b3Njb2xsZWN0aW9u/LmluL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDI0LzA4L0FuaW1l/LURQLUZvci1JbnN0/YWdyYW00Mi5qcGc" alt="" />
        </div></Link>
        
        <div className="quick flex gap-1 p-4">
            <Navbuttons/>
            <Navbuttons/>
            <Navbuttons/>
        </div>
      </div>
    </div>
  )
}

export default Navbar
