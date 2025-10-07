//Name
//date
//location
//genre
//going
//price ? 
import React from 'react';

export default function EventBox(){

return(
  <div id="events-grid" className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-start">
                    <div className="space-y-4">
                        <h3 className="text-xl">Summer Art Festival 2025</h3>
                        <div className="space-y-2">
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-regular fa-clock w-5"></i>
                                <span>7:00 PM - 10:00 PM</span>
                            </div>
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-regular fa-calendar w-5"></i>
                                <span>June 15, 2025</span>
                            </div>
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-solid fa-location-dot w-5"></i>
                                <span>Central Park Gallery</span>
                            </div>
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-solid fa-users w-5"></i>
                                <span>247 Attendees</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <button className="text-neutral-600 hover:text-neutral-900">
                            <i className="fa-solid fa-pen-to-square text-xl"></i>
                        </button>
                        <button className="text-neutral-600 hover:text-neutral-600">
                            <i className="fa-solid fa-trash text-xl"></i>
                        </button>
                    </div>
                </div>
                <div className="mt-6 flex items-center space-x-6">
                    <div className="bg-neutral-200 rounded-lg w-32 h-32 flex items-center justify-center">
                        <span className="text-neutral-600">Event Poster</span>
                    </div>
                    <button className="text-neutral-600 hover:text-neutral-900 flex items-center">
                        <i className="fa-solid fa-upload mr-2"></i>
                        Update Poster
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-start">
                    <div className="space-y-4">
                        <h3 className="text-xl">Contemporary Art Workshop</h3>
                        <div className="space-y-2">
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-regular fa-clock w-5"></i>
                                <span>2:00 PM - 5:00 PM</span>
                            </div>
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-regular fa-calendar w-5"></i>
                                <span>July 3, 2025</span>
                            </div>
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-solid fa-location-dot w-5"></i>
                                <span>Downtown Arts Center</span>
                            </div>
                            <div className="flex items-center text-neutral-600">
                                <i className="fa-solid fa-users w-5"></i>
                                <span>89 Attendees</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <button className="text-neutral-600 hover:text-neutral-900">
                            <i className="fa-solid fa-pen-to-square text-xl"></i>
                        </button>
                        <button className="text-neutral-600 hover:text-neutral-600">
                            <i className="fa-solid fa-trash text-xl"></i>
                        </button>
                    </div>
                </div>
                <div className="mt-6 flex items-center space-x-6">
                    <div className="bg-neutral-200 rounded-lg w-32 h-32 flex items-center justify-center">
                        <span className="text-neutral-600">Event Poster</span>
                    </div>
                    <button className="text-neutral-600 hover:text-neutral-900 flex items-center">
                        <i className="fa-solid fa-upload mr-2"></i>
                        Update Poster
                    </button>
                </div>
            </div>
        </div>

)}
