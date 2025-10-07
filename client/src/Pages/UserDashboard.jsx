import React,{useEffect,useState,useMemo} from "react";
import {UserNav,GenreSelector,Footer} from '../Components';
import axios from 'axios';
import {toast} from 'react-toastify';
import {Link} from 'react-router-dom';
import {useSelector} from 'react-redux';

export default function UserDashboard(){

    const[events,setEvents] = useState([]);
    const[artists,setArtists] = useState([]);
    const[loading,setLoading] = useState(false);
    const[selectedGenres,setSelectedGenres] = useState([]);
    const[showGenres,setShowGenres] = useState(false);
    const[usingLocation,setUsingLocation] = useState(false);
    const[location,setLocation] = useState(null);
    const[fetching,setFetching] = useState(true);
    const[loadingMore,setLoadingMore] = useState(false);
    const[filtering,setFiltering] = useState(false);
    const[filter,setFilter] = useState({});
    const{user} = useSelector(state => state.user);
    const [showFreeOnly, setShowFreeOnly] = useState(false);


    const[minDate,setMinDate] = useState('');
    const[maxDate,setMaxDate] = useState('');
    const[page,setPage] = useState(0);
    const once = "";
    const[noMoreEvents,setNoMoreEvents] = useState(false);
    const [sortBy, setSortBy] = useState('nameAsc');

const loadMore = async()=>{
    setLoadingMore(true);   
    try{
        let resp={}
        console.log('loading more',filter.location);
        if(filtering)  { 
            console.log('filtering again');
            resp = await axios.post(`/api/v1/dashboard/filterEvents?page=${page}`,{filter});}
        else{ resp = await axios.get(`/api/v1/dashboard/getEvents?page=${page}`,{});}
        if(resp.data.events.length === 0){
            setNoMoreEvents(true);
            setLoadingMore(false);
            return;
        }
        console.log(events);
        console.log('other events')
        console.log(resp.data.events);
        
        setEvents(prevEvents => [...prevEvents, ...resp.data.events]);
        setPage(prevPage => prevPage + 1);
    }
    catch(error){
        toast.error(error.response.data.message)
    }
    finally {
        setLoadingMore(false);
    }
}

const sortedEvents = useMemo(() => {
  const arr = [...events];
  switch (sortBy) {
    case 'nameAsc':
      return arr.sort((a, b) => a.Name.localeCompare(b.Name));
    case 'nameDesc':
      return arr.sort((a, b) => b.Name.localeCompare(a.Name));
    case 'dateAsc':
      return arr.sort((a, b) => new Date(a.Date) - new Date(b.Date));
    case 'dateDesc':
      return arr.sort((a, b) => new Date(b.Date) - new Date(a.Date));
    default:
      return arr;
  }
}, [events, sortBy]);


        const createFilter=async(e)=>{
            if (e.type !== "submit") {return;}
            e.preventDefault();
                   
            const form = e.target;
            let filter = {};
            if(showFreeOnly){
                filter.free = 1;
            }
            filter.FromDate = form.from.value;
            filter.ToDate = form.to.value;
            filter.artistName = form.artistName.value;
            filter.eventName = form.eventName.value;
            filter.location = {'latitude':location?.coords.latitude,'longitude':location?.coords.longitude};
            filter.genres = selectedGenres;
            setFilter(filter);
            setFiltering(true);
           
            try{
                console.log('fetching now');
                setFetching(true);
                setPage(1);
                const resp = await axios.post(
                    `/api/v1/dashboard/filterEvents?page=1`,
                    { filter }
                );

                for(let i = 0; i < resp.data.events.length; i++){
                   resp.data.events[i].Deleted = resp.data.events[i].Deleted[0];  
                   }
                setPage(prevPage => prevPage + 1);
                setFetching(false);

                console.log('events',resp.data.events);
                setEvents(resp.data.events);
                }
            catch(error){
                toast.error(error.response.data.message)
            }
            finally{
                setLoadingMore(false);
                // setPage(0);
                setFetching(false);
            }
        }

    const getLocation=(event)=>{

    const successCallback = (position) => {
        setUsingLocation(true);
        setLocation(position);

        };
        const errorCallback = (error) => {
        console.log(error);
        toast.error('Unable to retrieve location. Please check your browser settings.');
        setUsingLocation(false);
        };
        if(usingLocation){
            setUsingLocation(false);
            setLocation(null);
            return;
        }
        navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
        // setFetching(false);
    }

    useEffect (()=>{
    (async () => {
        try{
        const resp = await axios.get(`/api/v1/dashboard/getEvents?page=${page}`,{});
        setEvents(resp.data.events);
        
        const resp2 = await axios.get('/api/v1/dashboard/getArtists',{});
        setArtists(resp2.data.artists);
        setPage(prevPage=> prevPage + 1);
        }
        catch(error){
            toast.error(error.response.data.message)
        }
        finally {
            setFetching(false);
            }
            })();
            return () => {
            };       
            },[])

           
    return(
        <>
    <div id="root" className="min-h[-75vh] bg-gray-900">
   <UserNav  profile={user?.image}/>

    <main id="main" className="pt-0">
        <div className="container mx-auto px-4 py-0">
            <form  id="filter-form" className="space-y-8 text-white bg-gray-800 rounded-lg shadow-sm p-6 mb-8" onSubmit = {createFilter} >
                <div className=" pt-2 flex flex-wrap">
                    <div className="space-y-2">
                        <label className="block text-sm text-white">Date Range</label>
                        <div className="flex space-x-2">
                            <input name="from" type="date" max ={maxDate} value={minDate} 
                            onChange={(e) => setMinDate(e.target.value)}
                             className="flex-1 rounded-md border border-neutral-300 px-3 py-2" placeholder="From"/>

                            <input name="to" type="date" min={minDate} value = {maxDate} 
                            onChange={(e) => setMaxDate(e.target.value)}
                            className="flex-1 rounded-md border border-neutral-300 px-3 py-2" placeholder="To"/>
                        </div>
                    </div>
                    <div className=" space-y-2 px-2">
                        <label className="block text-sm text-white opacity-0"> k</label>
                        <div className="flex space-x-2">
                            <input name = "eventName" type="text" className="flex-1 rounded-md border border-neutral-300 px-3 py-2 text-white placeholder-white" placeholder="Event name"/>
                            {/* <label className="block text-sm text-white">Search</label> */}
                            <input  name = "artistName"type="text" className="flex-1 rounded-md border border-neutral-300 px-3 py-2 text-white placeholder-white" placeholder="artist name"/>
                        </div>
                    </div>
                    <div className=" space-y-2 px-2">
                        <label className="block text-sm text-white opacity-0">k</label>
                        <div className="flex space-x-2">
                            <button 
                                type="button" 
                                className="px-3 py-2 rounded-full bg-[#502] text-sm"
                                onClick={ 
                                  ()=>{setShowGenres(prev=>!prev)}}
                            >{!showGenres?`select Genres`:`HideGenres`} </button>
                        </div>
                    </div>
                      <div className=" space-y-2 px-2">
                    {/* <div className="flex items-center space-x-4"> */}
                     <label className="block text-sm text-white opacity-0">k</label>

                     <label htmlFor="sort" className="text-white text-sm mr-2">Sort by :</label>
                        <select
                        id="sort"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                        className="rounded-md border border-neutral-300 bg-gray-800 text-white px-3 py-2 text-sm"
                        >
                        <option value="nameAsc">Name A → Z</option>
                        <option value="nameDesc">Name Z → A</option>
                        <option value="dateAsc">Date ↑</option>
                        <option value="dateDesc">Date ↓</option>
                        
                        </select>
                         {/* </div> */}
                      </div>
                </div>
                <div className="">
                { showGenres && < GenreSelector  selectedGenres={selectedGenres} setSelectedGenres={setSelectedGenres}/>}
                </div>

                <div className="mt-4 flex items-center space-x-2">
                    <button type="button" onClick={getLocation}className="flex items-center space-x-2 text-white hover:text-bold bg-transparent">
                        <i className="fa-solid fa-location-dot text-[#31572c]"></i>
                        <span className={`px-3 py-2 rounded ${usingLocation ? 'bg-[#78290f]':'bg-[#31572c]'} text-sm`}>{usingLocation ?`stop using Location`:`use my location`}</span>
                    </button>
                    <button
                    type="button"
                    onClick={() => setShowFreeOnly(prev => !prev)}
                    className={`px-3 py-2 rounded text-sm ${
                        showFreeOnly ? 'bg-[#1f7a1f]' : 'bg-gray-600'
                    } text-white`}
                    >
                    {showFreeOnly ? 'Showing Free Events' : 'Show Only Free Events'}
                    </button>
                    <button className="text-sm bg-[#502] text-white px-3 ml-auto py-2 rounded ">
                        Search Events
                         {fetching && (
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
            </form>            
               <div className="">
                { fetching ?
                <div className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {[...Array(3)].map((_, index) => (
                    < div key= {index}>                    
                    <div className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
                        <div className="bg-neutral-600 h-[35vh] ">                           
                        </div>
                        <div className="p-4 m-1">
                            {/* <div className="flex items-center justify-between mb-2">
                                <div className="w-24 h-4 bg-neutral-200 rounded"></div>
                                <div className="w-24 h-4 bg-neutral-200 rounded"></div>
                            </div> */}
                            <div className="w-3/4 h-7 bg-neutral-200 rounded my-2"></div>
                            <div className="w-3/4 h-7 bg-neutral-200 rounded my-2"></div>
                            <div className=" flex ">
                                <div className="w-7 h-7 bg-neutral-200 rounded-full"></div>
                                <div className="w-2/3 h-7 bg-neutral-200 rounded mx-4"></div>
                            </div>
                        </div>
                    </div>
                    </div>))}
                    </div>
                    :
                <section id="events" className="space-y-6">

                <h2 className="text-2xl text-white">Upcoming Events</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                { (usingLocation ? events : sortedEvents)?.map((event,index)=>( 
                    
                    <div key={index} className="bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                          <div className="bg-neutral-200 h-[35vh] rounded-lg mb-4 flex items-center justify-center min-w-3xs">
                            {!event.Poster ? <i className="fa-solid fa-music text-4xl text-neutral-600"></i>:
                            <img src={event.Poster} className ="object-cover h-full w-full" />}
                        </div>
                        <div className="p-4">
                            <Link to = "eventPage" state = {sortedEvents[index]}>
                            <div className="flex items-center justify-between mb-2">
                            <h3  className={`${!event.Deleted ? 'mb-1': 'line-through'} text-bold text-white`}>{event.Name}
                            </h3>
                            <h3 className="text-red-500">{event.Deleted ? ` CANCELLED`: ''}
                            </h3>
                            </div>
                            </Link>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-neutral-500">{event.Date}</span>
                                {/* {event.genres && event.genres.map((item,index)=>(
                                < span key={index} className="text-sm bg-neutral-100 px-2 py-1 rounded">{item}</span>
                                        ))} */}
                            </div>
                            
                            <p className="text-sm text-neutral-600 mb-3">{event.artistName}</p>
                            <div className="flex items-center text-sm text-[#a3b18a]">
                                <i className="fa-solid fa-location-dot mr-1 text-[#31572c]"></i>
                                <span>{event.vicinity}</span>
                            </div>
                        </div>
                    </div>))}
                    </div>

                <div className="flex justify-center ">
                    { !noMoreEvents && <button  onClick = {loadMore}className="bg-[#502]  text-whitte px-4 py-2 rounded hover:brightness-110">
                        Load More Events
                        {loadingMore && (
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
                    </button>}
                </div>
                <div className="text-gray-900">once</div>
                {events.length == 0 && <> 
                   <div className="text-gray-900">once</div>
                  <div className="text-gray-900">once</div>
                  <div className="text-gray-900">once</div>
                  <div className="text-gray-900">once</div></>
                  }
            </section>}
            </div>
        </div>
    </main>  
    </div>
     <Footer/>
    </>
)}