//artist profilepic
//name
//location
//rating with starts
//biography
//upcoming events
//event box, with link to event
//previous events too 
// gallery section ?
//footer
import React,{useEffect,useState} from 'react';
import {UserNav,Footer} from '../Components';
import {useLocation,Link} from 'react-router';
import {toast} from 'react-toastify';
import axios from 'axios';



export default function(){
        const location = useLocation();
        const { state } = location;
        // console.log(state);
        const [events,setEvents] = useState([]);
        const[loading,setLoading] = useState(true);
        const[gallery,setGallery] = useState([]);
        const [imageIndex,setImageIndex] = useState(0);
        const[isFollowing,setIsFollowing] = useState(false);
        const[loadingFollowing,setLoadingFollowing] = useState(true);

        useEffect(()=>{


            //add check for following or not following
            (async () => {
        try{
          const following = await axios.post(`/api/v1/dashboard/following/${state.ID}`,); 
          setIsFollowing(following.data.following);
        const resp = await axios.post(`/api/v1/dashboard/artistEvents`,{id:state.ID});
          setEvents(resp.data.events);
          const resp2 = await axios.post(`/api/v1/images/getGallery`,{artistId:state.ID}); 
          console.log(resp2.data);
          setGallery(resp2.data.gallery);
        }
        catch(error){
            console.log(error);
            toast.error('error fetching data, refresh')
        }
        finally{
            setLoading(false);
            setLoadingFollowing(false);
        }
        })();
        return () => {
        };      
        },[])

        const toggleFollow = async()=>{
            setLoadingFollowing(true);
                try{    
                    if(isFollowing)   {await axios.post(`/api/v1/dashboard/unfollow/${state.ID}`,);}
                    else{ await axios.post(`/api/v1/dashboard/follow/${state.ID}`,);}
                    setIsFollowing(prev=>!prev);
                    toast.success('updated');

                }
                catch(error){
                    toast.error(error.data.message);

                }
                finally{
                    setLoadingFollowing(false);
                }           
        }


    
    return(
        <>
        <div id="main-container" className="min-h-screen bg-gray-900 text-white mx-auto ">
            <UserNav/>
            <main id="artist-profile" className="container mx-auto px-4 py-8">
            <section id="artist-header" className="mb-12">
                <div className="flex items-center gap-8">
                    <img src={state.ProfilePicture} alt="Profile Picture" className="w-32 h-32 rounded-full"/>
                    <div>
                        <h1 className="text-4xl mb-2">{state?.Name}</h1>
                        <div className="flex items-center gap-2 text-[#a3b18a]">
                            <i className="fa-solid fa-location-dot"></i>
                            <span  className="flex items-center gap-2 text-[#a3b18a]">{state.City}{state?.City && state.State && ','}{state.State}</span>
                        </div>
                    </div>
                    <div>
                    <button
                    disabled={loadingFollowing ? true: false}
                     onClick={toggleFollow}
                    className={`  px-4 py-2 rounded-full text-sm font-semibold transition  ${
                        isFollowing
                        ? " text-white hover:brightness-125"
                        : "bg-white text-[#78290f] hover:brightness-125"
                    } :`}
                    >

                    {isFollowing ? "Following " : "Follow "}
                        {loadingFollowing && (
                        <svg className="mr-2 size-4 animate-spin inline" viewBox="0 0 24 24">
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                        ></circle>
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        ></path>
                        </svg>
                    )}
                    </button>
                    </div>
                </div>
            </section>

            <section id="artist-bio" className="mb-12">
                {/* <h2 className="text-2xl mb-4">Biography</h2> */}
                <p className="text-[#a3b18a] leading-relaxed">
                   {state.Biography}
                </p>
            </section>

            <section id="upcoming-events" className="mb-12">
                { loading? <>
                <div className="space-y-4">
                   
                    {[...Array(2)].map((_, i) => (
                       <div key={i}
                    className="border border-neutral-200 rounded-lg p-6 animate-pulse w-[50vw]">
                    <div className="flex items-start gap-4">
                        <div className="flex-1 space-y-2">
                        <div className="h-7 bg-neutral-300 rounded w-3/4"></div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-6 w-6 bg-neutral-300 rounded"></div>
                            <div className="h-6 bg-neutral-300 rounded w-1/4"></div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-6 w-6 bg-neutral-300 rounded"></div>
                            <div className="h-6 bg-neutral-300 rounded w-1/2"></div>
                        </div>
                        </div>
                        <div className="h-10 w-1/6 bg-neutral-300 rounded-lg"></div>
                    </div>
                    </div>
                    ))}  
                   
                    </div>                               
                </>:
                <>
                <h2 className="text-2xl mb-4">Events</h2>
                <div className="space-y-4">
                    {events && events.map((event,index)=>(
                        <div key={index} className="border bg-gray-800 border-neutral-200 rounded-lg p-6 max-w-[50vw]">
                        <div className="flex justify-between items-start">
                            <div>
                                <Link to = "/user/eventPage" state = {events[index]}>
                                <h3 className="text-xl mb-2 ">{event.Name}</h3>
                                </Link>
                                <div className="flex items-center gap-2 text-[#a3b18a] mb-2">
                                    <i className="fa-regular fa-calendar"></i>
                                    <span>{event.Date}</span>
                                </div>
                                <div className="flex items-center gap-2 text-[#a3b18a]">
                                    <i className="fa-solid fa-map-marker-alt"></i>
                                    <span>{event.vicinity}</span>
                                </div>
                            </div>
                             <Link to = "/user/eventPage" state = {events[index]}>
                            <button  className="  text-white px-6 py-2 rounded-lg hover:brightness-110">
                                Book Tickets
                            </button>
                            </Link>
                        </div>
                    </div>))}
                </div>
                </>}
            </section>

            <section id="artist-gallery" className="mb-12">
                <h2 className="text-2xl mb-4 mx-auto">Gallery</h2>
               { gallery && <div className="flex items-center justify-center  w-[80vh] mx-auto">
                                       
                    <button onClick={()=>setImageIndex((prev)=>prev-1)} disabled={imageIndex >0 ? false : true} className="bg-transparent">
                        <i className="fa-solid fa-chevron-left text-white hover:brightness-125 my-auto m-2 bg-transparent"></i>
                    </button>

                <div className="flex  snap-x snap-mandatory gap-4 pb-4">
                    <div className="flex-shrink-0 w-[80vh] h-[60vh]  snap-center bg-neutral-700 rounded-lg flex items-center justify-center text-white">
                        <img className = "w-full h-full object-fit rounded" src={gallery[imageIndex]?.imageLink}/>
                    </div>
                </div>

                    <button  onClick={()=>setImageIndex((prev)=>prev+1)}disabled={imageIndex < gallery.length-1  ? false : true} className="bg-transparent ">
                        <i className="fa-solid fa-chevron-right text-white hover:brightness-125 my-auto m-2"></i>
                    </button>
                </div>}
            </section>
            </main>

           <Footer/>
            </div>


        </>
    )

}