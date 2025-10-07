import React from 'react';
import {useSelector} from 'react-redux';
import Loader from './Loader';

export default function ConfirmEventPopup({confirmEvent,makeChanges,event,location}){
  console.log(location);
          const {validatingEvent}  = useSelector(state=>state.artist);
          


    return(

        <div id="popup-overlay" className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] text-white">
        
  <div id="popup-content" className="bg-gray-800 rounded-lg shadow-xl w-[90vh] p-4">
      {validatingEvent && <Loader/>}
    <div id="popup-header" className="border-b pb-4">
      <h2 className="text-2xl">Confirm Event Details</h2>
    </div>

    <div id="event-details" className="py-6 space-y-4">
      <div className="flex items-center gap-2">
        <i className="fa-regular fa-calendar text-white w-5"></i>
        <div>
          <p className="text-sm text-white">Event Name</p>
          <p>{event.name}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <i className="fa-regular fa-clock text-white w-5"></i>
        <div>
          <p className="text-sm text-white">Date & Time</p>
          <p>{event.date} • {event.start}- {event.end}  </p>
          <p>{event.timezone}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <i className="fa-solid fa-location-dot text-white w-5"></i>
        <div>
          <p className="text-sm text-white">Location</p>
          <p>{location?.vicinity}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <i className="fa-solid fa-door-closed text-white w-5"></i>
        <div>
          <p className="text-sm text-white">Room</p>
          <p>{event.room}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <i className="fa-solid fa-users text-white w-5"></i>
        <div>
          <p className="text-sm text-white">Capacity </p>
          <p>Maximum: {event.capacity} people</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <i className="fa-solid fa-dollar-sign text-white w-5"></i>
        <div>
          <p className="text-sm text-white">Registration Fee</p>
          <p>{event.price}</p>
        </div>
      </div>

      {/* <div className="flex items-start gap-2 w-full">
        <i className="fa-solid fa-circle-info text-white w-5 mt-1"></i>
        <div>
          <p className="text-sm text-white  max-h-72 overflow-y-auto pr-1">Description</p>
          <p>{event.description}</p>
        </div>
      </div> */}
      <div className="flex items-start gap-2 w-full">
        <i className="fa-solid fa-circle-info text-white w-5 mt-1 flex-shrink-0"></i>
        <div className="flex-1 max-w-full">
          <p className="text-sm text-white mb-1">Description</p>
          <div className="text-sm text-white break-words max-h-[20vh] overflow-y-auto pr-2 mr-2">
            {event.description}
          </div>
        </div>
      </div>

    </div>

    <div id="popup-footer" className=" pt-4 flex justify-end gap-3">
      <button  onClick={makeChanges}className="px-4 py-2  bg-[#778da9] rounded-lg bg">
        Cancel
      </button>
      <button onClick={confirmEvent}  className="px-4 py-2  text-white rounded-lg ">
        Confirm 
      </button>
    </div>
  </div>
</div>
        
    )
}