import React from "react"
import Footer from '../Components/Footer';
import Header from '../Components/Header';
import {Link} from 'react-router-dom'
import local from '/local.png'



function Landing(){
    return(
    <>
       <div id="root" className="min-h-screen bg-gray-900 text-gray-100 ">
    <Header />  
  <main id="main" className="pt-20">
    <section id="hero" className="h-[400px] flex items-center justify-center pt-20  ">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold text-white-600  mb-6">Connect with Local Artists</h1>
        <p className="text-xl text-white-600 mb-8 max-w-2xl mx-auto">Discover, organize, and experience live music in your community</p>
        <img
          src={local}
          alt="Concert"
          className="w-full h-auto max-w-md mx-auto mb-6 filter brightness-0 invert"
        />
        <Link to ='/signup' className="py-2 px-3 text-sm bg-[#502] rounded hover:font-bold text-white  mt-4
         bg-[#502] text-white  text-lg">Get Started</Link>
      </div>
    </section>
    <section id="features" className="py-20">
      <div className="container mx-auto px-4 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          <div className="p-6 bg-gray-800 rounded-xl">
            <i className="fa-solid fa-bullhorn text-3xl text-white-800 mb-4"></i>
            <h3 className="text-xl font-bold text-white-800 mb-2">Advertise Local Concerts</h3>
            <p className="text-white-600">Promote your events to a targeted local audience passionate about live music</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-xl">
            <i className="fa-solid fa-users text-3xl text-white-800 mb-4"></i>
            <h3 className="text-xl font-bold text-white-800 mb-2">Follow Artists</h3>
            <p className="text-white-600">Stay updated with your favorite local artists and never miss their shows</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-xl">
            <i className="fa-solid fa-ticket text-3xl text-white-800 mb-4"></i>
            <h3 className="text-xl font-bold text-white-800 mb-2">Easy payments</h3>
            <p className="text-white-600">Manage payments seamlessly using stripe</p>
          </div>
          {/* <div className="p-6 bg-gray-800 rounded-xl">
            <i className="fa-solid fa-video text-3xl text-white-800 mb-4"></i>
            <h3 className="text-xl font-bold text-white-800 mb-2">Livestream Concerts</h3>
            <p className="text-white-600">Stream live performances directly to fans who can't make it in person</p>
          </div> */}
        </div>
      </div>
    </section>
  </main>
</div>
  <Footer />

    </>);

}

export default Landing