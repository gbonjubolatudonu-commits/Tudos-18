  import React from 'react'
  // import Login from './assets/Components/Login'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
  
  function App() {
    return (
      <>
       < Routes>
        <Route path='/' element={<NavBar />} /> 
        {/* <Route path='/login' element={<Login />} />  */}
       </Routes>
      </>
    )
  }
  
  export default App
  




// import React from 'react'
// function App() {
//   return (
//     <div>

//     <div className='bg-emerald-600 p-4 flex justify-between items-center'>
//       <h1 className='text-white font-bold'>GBOLLY</h1>
//       <div className='flex gap-10'>
//        <p className='text-white cursor-pointer font-bold'>Home</p>
//         <p className='text-white cursor-pointer font-bold'>Contact</p>
//         <p className='text-white cursor-pointer font-bold'>About</p>
//       </div>
//       <p className='bg-emerald-600 border border-white
//        text-white p-1 px-2 cursor-pointer rounded-sm hover:bg-white
//        hover:text-emerald-600 transition-all ease-in-out'>Explore</p>

   
//     </div>
//     </div>