// import React, { useState } from 'react'
// import {useNavigate} from 'react-router-dom'

// function Login() {
//     const navigate = useNavigate();
//     const[form, setForm] = useState({
//        email: '',
//        password: ''

//     })
//   return(
//     <div className=' flex h-fit mt-20 bg-white justify-center items-center'>
//       <div className='bg-white border-gray-300 shadow-md w-4/5 md:-2/5'>
//         <h2 className='text-black font-bold text-4xl text-center mt-8 '>Welcome Back</h2>
//         <h2 className='text-black font-semibold text-md text-center'>Log in here</h2>
   
//         <div className='p-4'>
//          <input 
//          className='border border-gray-400 rounded-md p-2 w-11/12 outline-none pl-4 items-center flex justify-center mx-auto mb-4'
//          type="email" 
//          placeholder='Enter your Email Address...'
//          value={form.email}
//          onChange={(e) => setForm({...form, email: e.target.value})}
//          required
//          />

//          <input 
//          className='border border-gray-400 rounded-md p-2 w-11/12 outline-none pl-4 items-center flex justify-center mx-auto mb-4'
//          type="password" 
//          placeholder='Enter your password...'
//          value={form.password}
//          onChange={(e) => setForm({...form, password: e.target.value})}
//          required
//          />



//         <p className='p-2 text-center rounded-md mt-4 w-11/12 bg-blue-600 text-white font-semibold
//         mx-auto cursor-pointer hover:bg-blue-700 transition-all ease-in-out mb-4'>Login</p>

//         <p className='text-center flex justify-center gap-1 font-semibold mb-2'>Don't have an account?<p onClick={() => navigate('')} className='text-blue-600 cursor-pointer hover:text-blue-700'>Sign Up</p></p>
//         </div>
//       </div>


//     </div>
//   )
// }

// export default Login
