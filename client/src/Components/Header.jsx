import {Link} from 'react-router-dom';
import React from 'react';  


  export default function Header({showSignup = true,showLogin =true, isUser = true}) {
    return(
  
  <header id="header" className="fixed w-full bg-black-800 backdrop-blur-sm border-b border-gray-800 z-50 text-white-800">
    <div className=" w-full  py-4">
      <nav className="flex items-center justify-between w-full px-4">
        <div  id="div2"className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
          <i className="fa-solid fa-music text-2xl "></i>
          <Link to ='/' className="px-1 py-2 font-bold hover:cursor-pointer hover:text-[#825]">Local Concert</Link>         

          </div>
          <div>
            <Link to ='/about' className="px-4 py-2 font-bold hover:cursor-pointer hover:text-[#825]">About Us</Link>         
          </div>
            <div>
            <Link to ='/faq' className="px-4 py-2 font-bold hover:cursor-pointer hover:text-[#825]">FAQ</Link>         
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <Link to ='/signUp' className="px-4 py-2 font-bold hover:cursor-pointer hover:text-[#825]">Login</Link>         
        </div>
      </nav>
    </div>
  </header>
    )}