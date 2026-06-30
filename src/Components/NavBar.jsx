import React from 'react'
import Header from './Header'
import {useState } from 'react'
import Service from './Service'
import { Menu, X } from'lucide-react'
import { useNavigate } from 'react-router-dom'

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
   const Navigate = useNavigate();
  return (
 <div className='bg-gray-950'>
  <div className='flex justify-between items-center bg-gray-950  p-4 z-70 sticky top-0 mb-24'>

    <button 
           className='md:hidden text-white  cursor-pointer focus:outline-none ' 
           onClick={() => setIsOpen(!isOpen) }>
            {isOpen ?  <X /> : <Menu />}
           </button>



    <h1 className='font-bold m-3 text-orange-500 text-xl'>GBOLLY TECH</h1>
    

      
    <div className='hidden md:block '> 
       <div className='flex gap-6  justify-center items-center '>   
         <p className='text-orange-400 cursor-pointer'>Home</p>
          <p className=' hover:text-orange-400 cursor-pointer text-white'>Service</p>
          <p className=' hover:text-orange-400 cursor-pointer text-white' >About Me</p>
         <p  className=' hover:text-orange-400 cursor-pointer text-white'>Portfolio</p>
       <p  className=' hover:text-orange-400 cursor-pointer text-white'>Contact Me</p>
     </div>
    </div> 
    <p className='border rounded-full mr-2 px-4 bg-white  text-orange-400 cursor-pointer p-2 mt-3 hover:bg-orange-400 hover:text-white mb-2 md:justify-end '>Hire Me</p>
    
         
           </div>
            {isOpen && (

              <div className='absolute top-14 w-2/5 bg-gray-950 shadow-md md:hidden border-8 left-0 '>
              <p className='text-orange-400 cursor-pointer '>Home</p>
              <p className=' hover:text-orange-400 cursor-pointer text-white border-white border-b p-4'>Service</p>
              <p className=' hover:text-orange-400 cursor-pointer text-white border-b border-white p-4' >About Me</p>
              <p  className=' hover:text-orange-400 cursor-pointer text-white border-b border-white p-4'>Portfolio</p>
              <p  className=' hover:text-orange-400 cursor-pointer text-white border-b border-white p-4'>Contact Me</p>
     </div>
          )}
      
      
  <Header />
  <Service />
  </div>
)
}

export default NavBar
