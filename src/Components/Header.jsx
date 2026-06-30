import React from 'react'
import gbolly from'../assets/gbolly.jpg'
import{ Dock, Gauge, MonitorSmartphone, Palette } from 'lucide-react'
import { motion } from 'framer-motion'

function Header() {
  return (
 <>
    <div className='p-8 flex flex-col gap-10  md:flex-row md:justify-between md:items-center'>
       <div className='flex justify-between items-center gap-50'>
        <div>
          <motion.h3 
               initial={{ opacity:1, scale:2}}
               animate ={{opacity:1, scale:1}}
               transition={{duration:0.5}}
          className='text-orange-500 text-center md:text-left font-sans '>Hi I am <br />
             <span className='text-2xl font-bold '>Tudonu Gbonjubola</span>
          </ motion.h3>
           <h1 className='text-orange-500 text-3xl mt-10 text-center md:text-left md:text-4xl'>A Software Designer</h1>

            <motion.div 
               initial={{ opacity:0.5, scale:0.5}}
               animate ={{opacity:1, scale:1}}
               transition={{duration:0.5}}
            className='mt-7 flex flex-wrap gap-5 justify-center md:justify-start'>
               <MonitorSmartphone  className='text-white cursor-pointer rounded-md' />
               <Dock className='text-white cursor-pointer' />
               <Gauge  className='text-white cursor-pointer'/>
               <Palette className='text-white cursor-pointer'/>
            </motion.div>

              <div className='mt-8 justify-center flex flex-wrap gap-5  md:justify-start'>
                 <p className='text-white w-28 rounded-full bg-orange-500 p-2 text-center cursor-pointer'>Hire Me</p>
                 <p className=' border text-white w-32 rounded-full  p-2 text-center cursor-pointer'>Download CV</p>
              </div>
               
               < motion.div 
                   initial={{ opacity:0.5, scale:0.5}}
                   animate ={{opacity:1, scale:1}}
                   transition={{duration:0.5}}
               className='flex  flex-wrap gap-6 mt-10 justify-center  border-white bg-gray-900 md:justify-start'>
                 <div>
                   <h4 className='text-orange-500'>4+</h4>
                   <h4 className='text-white text-sm'>Years Experience</h4>
                 </div>

                 <div>
                    <h4 className='text-orange-500'>16+</h4>
                    <h4 className='text-white text-sm'>Projects Done</h4>
                 </div>

                  <div>
                    <h4 className='text-orange-500'>50+</h4>
                    <h4 className='text-white text-sm'>Happy client</h4>
                 </div>
             </ motion.div>
        </div>
          <div className='flex justify-center grayscale md:justify-between  ' >
            <img src={gbolly} className='h-100 w-100 hidden md:block   ' />
          </ div>
       </div>

    </div>
 </>
  )
}

export default Header
