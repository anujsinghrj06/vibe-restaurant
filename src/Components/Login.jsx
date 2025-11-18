import React, { useState } from 'react'

const Login = () => {
    const [btnName,setBtnName]=useState("Login")
  return (
    <div className='btn'>
      
          <button className='bg-red-500  text-amber-50  shadow-2xl rounded-2xl px-5 py-2 cursor-pointer' onClick={()=>{
              btnName === ("Login" )? setBtnName('logout') : setBtnName("Login")
      }} >
              {btnName}
      </button>
    </div>
  )
}

export default Login
