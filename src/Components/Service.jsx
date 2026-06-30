import React from 'react'
import {MonitorSpeaker, Palette } from 'lucide-react'
import { motion} from 'framer-motion'

function Service() {
  return (
  

    <>
      <motion.div
               initial={{ opacity:1, scale:2}}
               animate ={{opacity:1, scale:1}}
               transition={{duration:0.5}}
      className='pt-20 justify-between items-center'> 
         <h1 className='text-white text-3xl text-center mb-3'>Services </h1>
          <p className='text-white text-center mb-7'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt </p>
         
             <div className='p-4 gap-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:p-10'>


               <div className='bg-gray-900 p-4 text-amber-600 rounded-lg w-full mx-auto mb-3'> 
                 <MonitorSpeaker  className='text-amber-600 w-full cursor-pointer ' size={48}/>
                 <h3 className='text-amber-600  font-semibold text-xl mb-3 text-center'>Web developer</h3>
                 <p className='text-gray-500 text-sm leading-relaxed text-center'>Lorem ipsum dolor sit, amet consectetur <br /> adipisicing elit. Cupiditate commodi <br />adipisci vel totam id aperiam architecto <br /> expedita quaerat a quae?</p>
                </div>

                 <div className='bg-gray-900 p-4 text-amber-600 rounded-lg w-full mx-auto mb-3'> 
                   <Palette className='text-amber-600 w-full cursor-pointer' size={48}/>
                    <h3 className='text-amber-600  font-semibold text-xl mb-3 text-center'>Web developer</h3>
                    <p className='text-gray-500 text-sm leading-relaxed text-center'>Lorem ipsum dolor sit, amet consectetur <br /> adipisicing elit. Cupiditate commodi <br />adipisci vel totam id aperiam architecto <br /> expedita quaerat a quae?</p>
               </div>

                <div className='bg-gray-900 p-4 text-amber-600 rounded-lg w-full mx-auto mb-3'> 
                 <MonitorSpeaker  className='text-amber-600 w-full cursor-pointer ' size={48}/>
                 <h3 className='text-amber-600  font-semibold text-xl mb-3 text-center'>Web developer</h3>
                 <p className='text-gray-500 text-sm leading-relaxed text-center'>Lorem ipsum dolor sit, amet consectetur <br /> adipisicing elit. Cupiditate commodi <br />adipisci vel totam id aperiam architecto <br /> expedita quaerat a quae?</p>
                </div>

                 <div className='bg-gray-900 p-4 text-amber-600 rounded-lg w-full mx-auto mb-3'> 
                 <MonitorSpeaker  className='text-amber-600 w-full cursor-pointer ' size={48}/>
                 <h3 className='text-amber-600  font-semibold text-xl mb-3 text-center'>Web developer</h3>
                 <p className='text-gray-500 text-sm leading-relaxed text-center'>Lorem ipsum dolor sit, amet consectetur <br /> adipisicing elit. Cupiditate commodi <br />adipisci vel totam id aperiam architecto <br /> expedita quaerat a quae?</p>
                </div>

                 <div className='bg-gray-900 p-4 text-amber-600 rounded-lg w-full mx-auto mb-3'> 
                 <MonitorSpeaker  className='text-amber-600 w-full cursor-pointer ' size={48}/>
                 <h3 className='text-amber-600  font-semibold text-xl mb-3 text-center'>Web developer</h3>
                 <p className='text-gray-500 text-sm leading-relaxed text-center'>Lorem ipsum dolor sit, amet consectetur <br /> adipisicing elit. Cupiditate commodi <br />adipisci vel totam id aperiam architecto <br /> expedita quaerat a quae?</p>
                </div>

                 <div className='bg-gray-900 p-4 text-amber-600 rounded-lg w-full mx-auto mb-3'> 
                 <MonitorSpeaker  className='text-amber-600 w-full cursor-pointer ' size={48}/>
                 <h3 className='text-amber-600  font-semibold text-xl mb-3 text-center'>Web developer</h3>
                 <p className='text-gray-500 text-sm leading-relaxed text-center'>Lorem ipsum dolor sit, amet consectetur <br /> adipisicing elit. Cupiditate commodi <br />adipisci vel totam id aperiam architecto <br /> expedita quaerat a quae?</p>
                </div>
           </div>
         </motion.div>
    </>
  )
}

export default Service
