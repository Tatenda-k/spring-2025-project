
import axios from 'axios';
import React,{useEffect,useState,useRef} from 'react';
import {ArtistNav,DeletePopup,Gallery,Footer} from '../Components'
import {Link} from 'react-router-dom'
import {toast} from 'react-toastify';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import {useDispatch,useSelector} from 'react-redux';
import {setValidEvent } from '../features/artist/artistSlice';

export default function ArtistEvents(){

const[events,setEvents] = useState([]);
const[showDelete,setShowDelete] = useState(false);
const [loading,setLoading] = useState(true);
const [selectedEvent, setSelectedEvent] = useState(null);
const[index,setIndex] = useState(null);
const dispatch = useDispatch();

const recentEventRef = useRef(null);

const {validEvent}  = useSelector(state=>state.artist);


useEffect(()=>{
    (async () => {
        try{
        const resp = await axios.get('/api/v1/events/myEvents',{});
        setEvents(resp.data.events);
        console.log(resp.data.events);
        }
        catch(error){
            toast.error('error fetching events, refresh')
        }        
        setLoading(false);
    })();
    return () => {
    };
},[])

useEffect(()=>{
    if(validEvent && !loading && events.length >0){
       
     
    setTimeout(() => {
      recentEventRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    dispatch(setValidEvent());
}

},[loading,events])

const cancelClick=()=>{
    setShowDelete(false);
}
const cancelEvent= async (eventId)=>{
    try{

    await axios.delete('/api/v1/events/cancelEvent',{data: { eventId } });

        toast.success('event deleted')
    
    }
    catch(error){
        toast.error('error deleting event');
    }

    setShowDelete(false);
    setEvents(prevEvents=>prevEvents.filter((_,i)=> i != index));
}


return(
    <>
   <div id="root" className=" bg-neutral-50 pt-10 min-h-screen  w-full">
    <ArtistNav/>
    <main id="main" className="w-full min-h-[85vh] px-4 py-8 text-white bg-gray-900">
        
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl">Event Management</h2>
            <Link          
                to="/artist/createEvent"
                className="inline-flex items-center bg-[#502] brightness-90 text-white px-6 py-2 rounded-lg hover:brightness-125 hover:cursor-pointer scrollbar-hide"
                >
                <i className="fa-solid fa-plus mr-2"></i>
                Create Event
                </Link>

        </div>   
        { showDelete && <DeletePopup  event={true} eventName={selectedEvent.Name} deleteClick = {cancelEvent} eventId={selectedEvent.ID} cancel={cancelClick}/>}
       
        <div id="events-grid" className="space-y-6">{!loading?
            events.map((event,index)=>(
            <div key={index} 
                ref={index == events.length -1 ? recentEventRef : null} >
                <div key={index} className="bg-gray-800  rounded-xl shadow-sm p-10">
                <div className="flex ">
                    <div className="flex-1 flex flex-col min-w-0">
                        <h3 className="text-xl m-2 text-[#a3b18a]">{event?.Name}</h3>
                        <div className="space-y-2">
                             <div className="flex items-center text-white mr-2">
                                <i className="fa-regular fa-clock w-5"></i>
                                <span>{event?.Date} {event?.Start} - {event?.End}</span>
                            </div>
                          <div className="flex items-start text-white mb-4">
                            <i className="fa-solid fa-circle-info w-5 flex-shrink-0 mt-1"></i>
                            <div className="ml-2 flex-1 min-w-0">
                            <div className="overflow-y-auto max-h-48 break-words text-sm">
                                {event?.Description}
                            </div>
                            </div>
                        </div>
                    
                            <div className="flex items-center text-white mr-2">
                               <a> <i className="fa-solid fa-location-dot w-5 hover:cursor-pointer" href={event?.url}></i></a>
                                <span>{event?.location?.vicinity}   {event?.Room}</span>
                            </div>
                            <div className="flex items-center text-white ">
                                <i className="fa-solid fa-users w-5 mr-2"></i>
                                <span>{event?.Sold || 0} Attendees (Capacity  {event?.Capacity}) Cost: ${event?.Price} </span>
                                 {/* <span> Threshold {event?.Threshold} </span> */}
                            </div>
                        </div>
                    </div>
                       <div className="flex  space-y-2 ml-6">
                        {/* <button className="text-white hover:text-neutral-900 self-start bg-transparent">
                            <i className="fa-solid fa-pen-to-square text-xl"></i>
                        </button> */}
                        <button
                            onClick={() => {
                            setShowDelete(true);
                            setSelectedEvent(event);
                            setIndex(index);
                            }}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded self-start"
                        >
                            Cancel
                        </button>
                        </div>
                </div>
                <div className="mt-6 flex items-center space-x-6 p-2">
                    <div className="bg-neutral-200 rounded-lg w-[20vw] h-[20vh] flex items-center justify-center">
                        {/* <span className="text-white">Event Poster</span> */}
                        {/* <img  className = 'h-full'src={event.Poster}/> */}
                        <Gallery imageLink = {event?.Poster} poster={true} eventId ={event?.ID} />
                    </div>
                   
                </div>
            </div>
            </div>
            )     
           )
        :  
                
    <div className="bg-gray-700 rounded-xl shadow-sm p-6 animate-pulse">
      <div className="flex justify-between items-start">
           <div className="space-y-4 w-2/3">
          <div className="h-6 bg-gray-300 rounded w-1/2"></div> 
          <div className="space-y-2">           
              <div  className="flex items-center text-white">
                <div className="w-6 h-6 bg-gray-300 rounded"></div> 
                <div className="ml-2 h-6 bg-gray-300 rounded w-2/3"></div> 
              </div>
            <div  className="flex items-center text-white">
                <div className="w-6 h-6 bg-gray-300 rounded"></div> 
                <div className="ml-2 h-6 bg-gray-300 rounded w-2/3"></div> 
              </div>
            <div  className="flex items-center text-white">
                <div className="w-6 h-6 bg-gray-300 rounded"></div> 
                <div className="ml-2 h-12 bg-gray-300 rounded w-9/10"></div> 
              </div>
            <div  className="flex items-center text-white">
                <div className="w-6 h-6 bg-gray-300 rounded"></div> 
                <div className="ml-2 h-6 bg-gray-300 rounded w-2/3"></div> 
              </div>    
          </div>
        </div>
        <div className="flex space-x-4">
          <div className="w-6 h-6 bg-gray-300 rounded"></div> 
          <div className="w-10 h-6 bg-gray-300 rounded"></div> 
        </div>
      </div>

      {/* Event Image Section */}
      <div className="mt-6 flex items-center space-x-6">
        <div className="bg-gray-300 rounded-lg w-32 h-32"></div> {/* Image Placeholder */}
        <div className="w-8 h-8 bg-gray-300 rounded"></div> {/* Upload Icon Placeholder */}
      </div>
    </div>
            }
        </div>
       
    </main>
    
   
<Footer/>
</div>


 
    </>

)


}