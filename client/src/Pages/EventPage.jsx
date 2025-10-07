import{UserNav,Footer,AddToCalendarButtons} from '../Components';
import {useLocation,Link} from 'react-router';
import axios from 'axios';
import {toast} from 'react-toastify';
import React,{useEffect,useState} from 'react';
import {useSelector} from 'react-redux';

export default function EventPage(){

    const location = useLocation();
    const { state } = location;
    console.log(state,"state");
    const [artist,setArtist] = useState(null);
    const[total,setTotal] = useState(state.Price);
    const[ticketCount,setTicketCount] = useState(1);
    const{user} = useSelector(state => state.user);
    console.log(state);
    // if (Array.isArray(state.Deleted)) {
    //     state.Deleted = state.Deleted[0] === 'true';
    // }


    
   
    const createStripeSession = async(req,res)=>{
        if (!state.Available) return;
        try{
        const resp = await axios.post('/api/v1/stripe/getSession',{priceId:state.PriceID,eventId:state.ID,count:ticketCount});
        console.log(resp);
        window.location.href = resp.data.url;
        }
        catch(error){
            console.log(error);
            toast.error('error getting checkoutSession, try again')
        }
    }
    useEffect(()=>{
         (async () => {
        try{
        const resp2 = await axios.get(`/api/v1/dashboard/artistEvent/${state.ID}`,{});
        setArtist(resp2.data.artist);
        console.log(resp2.data.artist,"artist");
        }
        catch(error){
            console.log(error);
            toast.error('error fetching data, refresh')
        }
    })();
    return () => {
    };       
    },[])
    return(

<div id="root" className="min-h-screen bg-gray-900">
   <UserNav />
   <main id="main" className="text-white mx-8 my-2 mt-8">
        <div id="event-header" className="mb-8">
            <div className="bg-neutral-700 h-[70vh] w-[60vw] rounded flex items-center justify-center text-white mb-6">
                <img src={state.Poster} className = "object-cover rounded  w-full h-full"/>
            </div>
            <div className="flex justify-between items-start">
                <div>
                    <div className ="flex items-center"> 
                    <h1 className="text-3xl mb-2 pr-4">{state.Name}</h1>                
                    <div className="flex flex-wrap gap-2  ">     
                    {state.genres && state.genres.map((genre,index)=>(
                        <span key={index} className="px-3 py-1 bg-[#31572c] rounded-full text-sm">#{genre}</span>
                    ))}
                    
                      
                    </div>
                     {!state.Deleted && <AddToCalendarButtons event={state}/>} 
                     {state.Deleted && <span className="text-red-500 ml-4 text-2xl">           CANCELLED</span>}
                    </div>
                    <div className="flex items-center space-x-4 text-[#a3b18a]">
                        <span><i className="fa-regular fa-calendar mr-2"></i>{state.Date}</span>
                        <span><i className="fa-regular fa-clock mr-2"></i>{state.Start} - {state.End} {state.TimeZone}</span>
                        <span> {state.TimeZone}</span>
                        <span><a href={state.url} target="_blank"><i className="fa-solid fa-location-dot mr-2 hover:cursor-pointer"></i>{state.vicinity}</a></span>
                        {state.Room && <span><i className="fa-solid fa-door-closed text-[#a3b18a] w-5"></i>{state.Room}</span>}
                    </div>
                </div>
                <div className="flex space-x-4">
                    {/* <button   onClick={createStripeSession} className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800">{state.Available? `Buy Tickets`:`Sold out`}</button> */}
                    {/* <button className="px-6 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50">Share</button> */}
                </div>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-8 ">
            <div className="col-span-2">
                <section id="event-details" className="bg-gray-800 rounded-xl p-6 mb-8 shadow-sm">
                    <h2 className="text-xl mb-4">Event Details</h2> 
                    <div className="space-y-4">
                        <p className="text-[#a3b18a] break-words overflow-hidden">{state.Description}</p>
                        
                        <div className="grid grid-cols-2 gap-4">             
                        </div>
                    </div>
                </section>
                <section id="performers" className="bg-gray-800 rounded-xl p-6 mb-8 shadow-sm">
                    <h2 className="text-xl mb-4">Organized by</h2>
                    { artist && <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-4 text-[#a3b18a] txt-sm">
                            {artist?.ProfilePicture && <img src={artist?.ProfilePicture} alt="Performer" className="w-12 h-12 rounded-full"/>}
                            {!artist?.ProfilePicture && <img src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=789" alt="Performer" className="w-12 h-12 rounded-full"/>}
                            <div>
                                <Link state = {artist} to = "/user/artist/${artist?.ID}">
                                <p> {artist?.Name}</p>
                                </Link>
                                {/* <p className="text-sm text-neutral-500">Jazz Ensemble</p> */}
                            </div>
                        </div> 
                        {/* <div className="flex items-center space-x-4">
                            <img src="https://api.dicebear.com/7.x/notionists/svg?scale=200&seed=789" alt="Performer" className="w-12 h-12 rounded-full"/>
                            <div>
                                <p>Sarah Davis</p>
                                <p className="text-sm text-neutral-500">Vocalist</p>
                            </div>
                        </div> */}
                    </div>}
                </section>

              
            </div>

            <div className="col-span-1 ">
                { state.Available > 0 && !state.Deleted && state.Price > 0 &&  <div id="ticket-purchase" className="bg-gray-800 rounded-xl p-6 shadow-sm sticky top-24">
                    <h2 className="text-xl mb-4">Purchase Tickets</h2>
                    <div className="space-y-4 bg-gray-800">            
                        <div className="flex items-center space-x-4">
                            <button disabled={ticketCount>1?'':true} onClick={()=>{setTotal(prev=>prev -state.Price); setTicketCount(count=> count - 1)}} className="p-2 rounded-lg"><i class="fa-solid fa-minus"></i></button>
                            <span className='text-bold'>{ticketCount}</span>
                            <button  disabled={ticketCount==state.Available?true:false} onClick={()=>{setTotal(prev=>prev +state.Price); setTicketCount(count=>count + 1)}} className="p-2 rounded-lg"><i class="fa-solid fa-plus"></i></button>
                        </div>
                        <hr className="border-neutral-200"/>
                        <div className="flex justify-between items-center">
                            <span>Total</span>
                            <span>${total}</span>
                        </div>
                        <button onClick={createStripeSession} className="w-full py-3  text-white rounded-lg">
                            Proceed to Checkout
                        </button>
                    
                    </div>
                </div>
                }
                {!state.Deleted && !state.Price &&
                <div id="ticket-purchase" className="bg-gray-800 rounded-xl p-6 shadow-sm sticky top-24">
                    <h2 className="text-xl mb-4">Free</h2>
                </div>}
                 {!state.Deleted && state.Price > 0 && state.Available == 0 &&
                <div id="ticket-purchase" className="bg-gray-800 rounded-xl p-6 shadow-sm sticky top-24">
                    <h2 className="text-xl mb-4">Sold Out</h2>
                </div>               
                }           
            {state.Deleted && <div className="bg-gray-800 rounded-xl p-6 shadow-sm sticky top-24">
                    <h2 className="text-xl mb-4 text-red">Event Cancelled</h2>
                    {/* <p className="text-[#a3b18a]">This event has been deleted by the artist</p> */}
                </div>}

                 {/* <div id="ticket-purchase" className="bg-gray-800 rounded-xl p-6 shadow-sm sticky top-24">
                {!state.Deleted && !state.Price &&
                 <div id="ticket-purchase" className="bg-gray-800 rounded-xl p-6 shadow-sm sticky top-24">
                </div>
                 }                 
                 </div> */}
            </div>
        </div>
    </main>
    <Footer/>
</div>
)}